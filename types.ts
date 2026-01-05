
export type Chamber = {
  id: string;
  name: string;
  address: string;
  schedule: string;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  history: string[];
};

export type Medicine = {
  name: string;
  class?: string;
  dosage: string;
  duration: string;
  instruction: string;
};

export type Prescription = {
  id: string;
  patientId: string;
  chamberId: string;
  date: string;
  diagnosis: string;
  symptoms: string[];
  medicines: Medicine[];
  followUpDate?: string;
  notes?: string;
};

export type Appointment = {
  id: string;
  patientName: string;
  time: string;
  type: 'In-person' | 'Telemedicine';
  status: 'Confirmed' | 'Pending' | 'Completed';
  chamberId: string;
};
