export interface AuthUser {
  id: string;
  email: string;
  username: string;
  role: 'patient' | 'doctor';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  phone_number: string;
  email: string;
  role: 'patient' | 'doctor';
  created_at: string;
}

export interface Prediction {
  id: string;
  patient_id: string;
  original_image_url: string;
  heatmap_image_url: string | null;
  pre_validation_result: {
    is_skin_image: boolean;
    clarity_score: number;
    lighting_score: number;
    focus_score: number;
    overall_valid: boolean;
    message?: string;
  };
  disease_prediction: 'Benign' | 'Malignant' | 'Normal';
  confidence_score: number;
  doctor_verified: boolean;
  doctor_remarks: string | null;
  verified_by: string | null;
  verified_at: string | null;
  created_at: string;
  patient?: Patient;
}

export type Language = 'en' | 'ta';
