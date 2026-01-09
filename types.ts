
export interface Program {
  id: string;
  name: string;
  image: string;
}

export interface FormData {
  fullName: string;
  gender: 'male' | 'female';
  phone: string;
  email: string;
  height: string;
  weight: string;
}

export interface TrainingAdvice {
  summary: string;
  recommendations: string[];
}
