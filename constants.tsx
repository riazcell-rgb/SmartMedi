
import { Chamber, Patient, Medicine, Appointment } from './types';

export const MOCK_CHAMBERS: Chamber[] = [
  { id: '1', name: 'City Hospital Annex', address: 'Dhanmondi, Dhaka', schedule: 'Sat-Thu: 4PM - 9PM' },
  { id: '2', name: 'Private Clinic - Uttara', address: 'Sector 4, Uttara', schedule: 'Fri: 10AM - 1PM' },
];

export const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', name: 'Rahim Ahmed', age: 45, gender: 'Male', phone: '01711223344', email: 'rahim@example.com', history: ['Hypertension', 'Diabetes Type 2'] },
  { id: 'P002', name: 'Sumaiya Akter', age: 29, gender: 'Female', phone: '01855667788', email: 'sumaiya@example.com', history: ['Migraine'] },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'A001', patientName: 'Arif Chowdhury', time: '10:30 AM', type: 'In-person', status: 'Confirmed', chamberId: '1' },
  { id: 'A002', patientName: 'Nusrat Jahan', time: '11:15 AM', type: 'Telemedicine', status: 'Confirmed', chamberId: '1' },
  { id: 'A003', patientName: 'Tanvir Hossain', time: '12:00 PM', type: 'In-person', status: 'Pending', chamberId: '2' },
  { id: 'A004', patientName: 'Fatema Begum', time: '04:30 PM', type: 'In-person', status: 'Confirmed', chamberId: '1' },
  { id: 'A005', patientName: 'Zubayer Al-Mamun', time: '05:00 PM', type: 'Telemedicine', status: 'Pending', chamberId: '2' },
];

export type MedicineRecord = {
  name: string;
  class: string;
  indications: string[];
};

export const MEDICINE_DATABASE: MedicineRecord[] = [
  { name: 'Napa Extend 665mg', class: 'Analgesic/Antipyretic', indications: ['Fever', 'Pain', 'Headache'] },
  { name: 'Fexo 120mg', class: 'Antihistamine', indications: ['Allergy', 'Sneezing', 'Runny Nose'] },
  { name: 'Esomeprazole 20mg', class: 'Proton Pump Inhibitor (PPI)', indications: ['Gastritis', 'Acidity', 'Ulcer'] },
  { name: 'Amlodipine 5mg', class: 'Calcium Channel Blocker', indications: ['Hypertension', 'High BP'] },
  { name: 'Metformin 500mg', class: 'Antidiabetic', indications: ['Diabetes', 'High Blood Sugar'] },
  { name: 'Azithromycin 500mg', class: 'Antibiotic (Macrolide)', indications: ['Infection', 'Pneumonia', 'Sore Throat'] },
  { name: 'Ciprofloxacin 500mg', class: 'Antibiotic (Fluoroquinolone)', indications: ['UTI', 'Infection', 'Typhoid'] },
  { name: 'Pantoprazole 40mg', class: 'Proton Pump Inhibitor (PPI)', indications: ['Gastritis', 'Acidity', 'Reflux'] },
  { name: 'Paracetamol 500mg', class: 'Analgesic', indications: ['Fever', 'Pain'] },
  { name: 'Monas 10mg', class: 'Leukotriene Receptor Antagonist', indications: ['Asthma', 'Allergy', 'Cough'] },
  { name: 'Gliclazide 80mg', class: 'Sulfonylurea', indications: ['Diabetes'] },
  { name: 'Atorvastatin 10mg', class: 'Statin', indications: ['Cholesterol', 'Heart Health'] },
];

export const DOSAGES = ['1+0+1', '1+1+1', '0+0+1', '1+0+0', 'As needed'];
export const DURATIONS = ['3 Days', '5 Days', '7 Days', '14 Days', '1 Month', 'Ongoing'];
