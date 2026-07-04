from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text, ForeignKey, Table
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

# 1. Database Setup (using SQLite for easy start, switch to PostgreSQL for production)
DATABASE_URL = "sqlite:///./agribuddy.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# 2. SQL Models
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    unique_id = Column(String, unique=True, index=True)
    name = Column(String)
    password = Column(String)
    avatar = Column(Text, nullable=True)

class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer, primary_key=True, index=True)
    sender_id = Column(Integer, ForeignKey("users.id"))
    sender_name = Column(String)
    sender_avatar = Column(Text, nullable=True)
    crop_type = Column(String)
    text = Column(Text, nullable=True)
    image = Column(Text, nullable=True) # Base64 string
    timestamp = Column(DateTime, default=datetime.utcnow)

class ClearedMessage(Base):
    """Tracks which users have 'hidden' which messages from their feed"""
    __tablename__ = "cleared_messages"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    message_id = Column(Integer, ForeignKey("messages.id"))

Base.metadata.create_all(bind=engine)

# 3. FastAPI App
app = FastAPI()

# Enable CORS so your React app can talk to this Python server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 4. API Schemas (Pydantic)
class UserAuth(BaseModel):
    unique_id: str
    name: str
    password: str
    avatar: Optional[str] = None

class MessageCreate(BaseModel):
    user_id_string: str # The unique_id
    crop_type: str
    text: Optional[str] = None
    image: Optional[str] = None

# 5. Endpoints
def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()

@app.post("/login")
def login(user_data: UserAuth, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.unique_id == user_data.unique_id).first()

    # CASE 1: User already exists
    if user:
        # Name mismatch → block impersonation
        if user.name != user_data.name:
            raise HTTPException(
                status_code=403,
                detail="This ID already belongs to another user"
            )

        # Password mismatch
        if user.password != user_data.password:
            raise HTTPException(
                status_code=401,
                detail="Invalid password"
            )

        # ✅ Correct user
        return {
            "id": user.id,
            "name": user.name,
            "unique_id": user.unique_id,
            "avatar": user.avatar
        }

    # CASE 2: New user registration
    new_user = User(
        unique_id=user_data.unique_id,
        name=user_data.name,
        password=user_data.password,
        avatar=user_data.avatar
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "id": new_user.id,
        "name": new_user.name,
        "unique_id": new_user.unique_id,
        "avatar": new_user.avatar
    }


@app.get("/messages/{crop_type}")
def get_messages(crop_type: str, user_id: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.unique_id == user_id).first()
    if not user: return []
    
    # Get messages for this crop that haven't been cleared by this user
    cleared_ids = db.query(ClearedMessage.message_id).filter(ClearedMessage.user_id == user.id).all()
    cleared_ids = [c[0] for c in cleared_ids]
    
    msgs = db.query(Message).filter(
        Message.crop_type == crop_type,
        ~Message.id.in_(cleared_ids)
    ).order_by(Message.timestamp.asc()).all()
    return msgs

@app.post("/messages")
def send_message(msg: MessageCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.unique_id == msg.user_id_string).first()
    new_msg = Message(
        sender_id=user.id,
        sender_name=user.name,
        sender_avatar=user.avatar,
        crop_type=msg.crop_type,
        text=msg.text,
        image=msg.image
    )
    db.add(new_msg)
    db.commit()
    return {"status": "sent"}

@app.post("/messages/clear")
def clear_feed(user_id_string: str, crop_type: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.unique_id == user_id_string).first()
    messages = db.query(Message).filter(Message.crop_type == crop_type).all()
    for m in messages:
        # Check if already cleared
        exists = db.query(ClearedMessage).filter(ClearedMessage.user_id == user.id, ClearedMessage.message_id == m.id).first()
        if not exists:
            db.add(ClearedMessage(user_id=user.id, message_id=m.id))
    db.commit()
    return {"status": "cleared locally"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)