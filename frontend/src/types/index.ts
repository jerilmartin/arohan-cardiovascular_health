export interface PatientInfo {
  id: string;
  name?: string;
  age?: number;
  sex?: string;
  smokingStatus?: boolean;
}

export interface CardiovascularParameters {
  // Physiological
  heartRate?: number;
  systolicBp?: number;
  diastolicBp?: number;
  hrv?: number;
  spo2?: number;
  qtc?: number;
  stSegment?: number;
  pulseTransitTime?: number;
  // Laboratory
  totalCholesterol?: number;
  ldl?: number;
  hdl?: number;
  triglycerides?: number;
  apoB?: number;
  // Imaging-derived
  fai?: number;
  cacScore?: number;
}

export interface PredictionResult {
  patientId: string;
  overallRiskScore: number;
  riskCategory: "low" | "moderate" | "high" | "critical";
  diseaseRisks: Record<string, number>;
  featureImportance: Record<string, number>;
  modelVersion: string;
}
