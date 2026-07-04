
export type CropType = 'pomegranate' | 'tomato' | 'grapes' | 'chilli' | 'cotton' | 'rice' | 'wheat' | 'potato';

export interface DiseaseInfo {
  name: string;
  symptoms: string;
  treatment: string;
}

export type PesticideCategory = 'Organic' | 'Chemical' | 'Bio-pesticide' | 'Fungicide' | 'Insecticide' | 'Bactericide';

export interface Pesticide {
  id: string;
  name: string;
  target: string;
  dosage: string;
  description: string;
  safety: string;
  timing: string;      
  purpose: string;     
  method: string;      
  compatibleCrops: string[]; 
  category: PesticideCategory;
  company: string;
}

export interface GrowthStage {
  stage: string;
  description: string;
  care: string;
  duration: string;
  insects: string[];     
  pesticides: string[];  
}

export interface Message {
  id: string;
  user: string;
  text?: string;
  image?: string;
  timestamp: Date;
  crop: CropType;
  userAvatar?: string;
}

export type UserStatus = 'Active' | 'Busy' | 'Farming' | 'Away';
