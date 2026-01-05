
import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, Trash2, Send, Save, Brain, Share2, Printer, 
  FileText, Calendar as CalendarIcon, Search, Pill, X, Check,
  History, User, AlertCircle, QrCode, Hash, SearchIcon,
  TrendingUp, UserPlus, ArrowRight, ExternalLink, Settings,
  AlertTriangle, Copy, Smartphone
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ChartTooltip, 
  ResponsiveContainer 
} from 'recharts';
import { MEDICINE_DATABASE, DOSAGES, DURATIONS, MOCK_CHAMBERS, MOCK_PATIENTS, MedicineRecord } from '../constants';
import { Medicine, Patient } from '../types';
import { getAIAssistance } from '../services/geminiService';

interface PrescriptionBuilderProps {
  onNavigate: (tab: string) => void;
}

type ValidationError = {
  [key: string]: string;
};

const PrescriptionBuilder: React.FC<PrescriptionBuilderProps> = ({ onNavigate }) => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [prescriptionId, setPrescriptionId] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [patientInfo, setPatientInfo] = useState({ 
    name: '', 
    age: '', 
    gender: 'Male', 
    symptoms: '', 
    diagnosis: '',
    followUpDate: '' 
  });
  const [selectedChamber, setSelectedChamber] = useState(MOCK_CHAMBERS[0].id);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationError>({});
  
  // Search state
  const [activeSearchIndex, setActiveSearchIndex] = useState<number | null>(null);
  const [searchResults, setSearchResults] = useState<MedicineRecord[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Sharing Modal state
  const [shareModal, setShareModal] = useState<{ isOpen: boolean, type: 'email' | 'whatsapp' }>({
    isOpen: false,
    type: 'whatsapp'
  });
  const [contactValue, setContactValue] = useState('');

  // Patient History & Lookup state
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isLookupModalOpen, setIsLookupModalOpen] = useState(false);
  const [foundPatient, setFoundPatient] = useState<Patient | null>(null);

  // Print Confirmation Modal state
  const [isPrintConfirmModalOpen, setIsPrintConfirmModalOpen] = useState(false);

  // Mock Trend Data for History Modal
  const progressData = [
    { date: 'Jan', bp: 130, sugar: 6.2 },
    { date: 'Feb', bp: 125, sugar: 6.0 },
    { date: 'Mar', bp: 128, sugar: 5.8 },
    { date: 'Apr', bp: 120, sugar: 5.7 },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setActiveSearchIndex(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync found patient when name changes
  useEffect(() => {
    const match = MOCK_PATIENTS.find(p => p.name.toLowerCase() === patientInfo.name.toLowerCase());
    setFoundPatient(match || null);
    if (patientInfo.name && validationErrors.name) {
      const newErrors = { ...validationErrors };
      delete newErrors.name;
      setValidationErrors(newErrors);
    }
  }, [patientInfo.name]);

  const validateForm = () => {
    const errors: ValidationError = {};
    if (!patientInfo.name.trim()) errors.name = 'Name required';
    if (!patientInfo.age.trim()) errors.age = 'Age required';
    if (!patientInfo.symptoms.trim()) errors.symptoms = 'Symptoms required';
    if (!patientInfo.diagnosis.trim()) errors.diagnosis = 'Diagnosis required';
    if (medicines.length === 0) errors.medicines = 'Add medicines';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const generatePrescriptionId = () => {
    const id = `RX-${Date.now().toString().slice(-6)}`;
    setPrescriptionId(id);
    setShareUrl(`https://smartmedi.pro/rx/${id}`);
    return id;
  };

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', class: '', dosage: '1+0+1', duration: '7 Days', instruction: 'After Meal' }]);
  };

  const updateMedicine = (index: number, field: keyof Medicine, value: string) => {
    const updated = [...medicines];
    updated[index] = { ...updated[index], [field]: value };
    setMedicines(updated);
    if (field === 'name') {
      const query = value.toLowerCase();
      if (query.length > 0) {
        const filtered = MEDICINE_DATABASE.filter(med => 
          med.name.toLowerCase().includes(query) || 
          med.class.toLowerCase().includes(query)
        );
        setSearchResults(filtered);
        setActiveSearchIndex(index);
      } else {
        setSearchResults([]);
        setActiveSearchIndex(null);
      }
    }
  };

  const removeMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const ErrorMessage = ({ message }: { message?: string }) => {
    if (!message) return null;
    return <div className="text-red-500 text-[10px] font-bold mt-1">*{message}</div>;
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12" ref={searchRef}>
      {/* Page Header - Responsive */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gold">Lightning Rx Builder 🚀</h2>
          {prescriptionId && (
            <div className="text-emerald-500 text-[10px] font-bold mt-1 uppercase">ID: {prescriptionId}</div>
          )}
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button 
            onClick={() => validateForm() && generatePrescriptionId()}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-dark-700 hover:bg-dark-600 text-white rounded-lg text-sm border border-dark-600"
          >
            <Save size={16} /> Save
          </button>
          <button 
            onClick={() => validateForm() && setIsPrintConfirmModalOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-emerald-600 text-white rounded-lg text-sm font-bold shadow-lg"
          >
            <Printer size={16} /> Print
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel: Patient & Symptoms */}
        <div className="space-y-6 order-2 lg:order-1">
          <div className="bg-dark-800 p-5 lg:p-6 rounded-xl border border-dark-700 shadow-xl">
            <div className="flex justify-between items-center mb-4 border-b border-dark-700 pb-2">
              <h3 className="text-primary font-semibold text-sm">Patient Profile</h3>
              <button 
                onClick={() => setIsLookupModalOpen(true)}
                className="text-[10px] px-2 py-1 rounded bg-dark-700 text-gold border border-dark-600 font-bold"
              >
                LOOKUP
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Chamber</label>
                <select className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2.5 text-sm">
                  {MOCK_CHAMBERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Name</label>
                <input 
                  placeholder="Patient Full Name" 
                  className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2.5 text-sm focus:border-gold"
                  value={patientInfo.name}
                  onChange={(e) => setPatientInfo({...patientInfo, name: e.target.value})}
                />
                <ErrorMessage message={validationErrors.name} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 font-bold uppercase">Age</label>
                  <input placeholder="Age" className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2.5 text-sm" value={patientInfo.age} onChange={e => setPatientInfo({...patientInfo, age: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 font-bold uppercase">Gender</label>
                  <select className="w-full bg-dark-900 border border-dark-600 rounded-lg p-2.5 text-sm" value={patientInfo.gender} onChange={e => setPatientInfo({...patientInfo, gender: e.target.value as any})}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark-800 p-5 lg:p-6 rounded-xl border border-dark-700 shadow-xl">
            <h3 className="text-primary font-semibold mb-4 text-sm">Clinical Notes</h3>
            <div className="space-y-4">
              <div>
                <textarea 
                  placeholder="Symptoms..."
                  className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-sm h-24 resize-none"
                  value={patientInfo.symptoms}
                  onChange={(e) => setPatientInfo({...patientInfo, symptoms: e.target.value})}
                />
                <ErrorMessage message={validationErrors.symptoms} />
              </div>
              <div>
                <textarea 
                  placeholder="Findings / Diagnosis..."
                  className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-sm h-24 resize-none"
                  value={patientInfo.diagnosis}
                  onChange={(e) => setPatientInfo({...patientInfo, diagnosis: e.target.value})}
                />
                <ErrorMessage message={validationErrors.diagnosis} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Medicines List */}
        <div className="lg:col-span-2 space-y-6 order-1 lg:order-2">
          <div className="bg-dark-800 p-5 lg:p-6 rounded-xl border border-dark-700 shadow-xl min-h-[400px]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-gold font-semibold text-lg">Rx - Medication</h3>
              <button 
                onClick={addMedicine}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-primary/20 text-primary border border-primary/30 rounded-lg hover:bg-primary/30 font-bold"
              >
                <Plus size={18} /> Add Item
              </button>
            </div>

            {medicines.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-dark-700 rounded-xl bg-dark-900/50">
                <Pill size={48} className="mb-2 opacity-20" />
                <p className="text-sm">No items added to prescription.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {medicines.map((med, index) => (
                  <div key={index} className="p-4 bg-dark-900 border border-dark-700 rounded-xl relative group animate-in slide-in-from-bottom-2 duration-300">
                    <button 
                      onClick={() => removeMedicine(index)}
                      className="absolute top-2 right-2 text-gray-600 hover:text-red-400 p-1"
                    >
                      <X size={16} />
                    </button>
                    
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {/* Medicine Name & Search */}
                      <div className="md:col-span-5 relative">
                        <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Medicine</label>
                        <input
                          placeholder="Search or name..."
                          className="w-full bg-dark-800 border border-dark-600 rounded-lg p-2 text-sm"
                          value={med.name}
                          onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                        />
                        {activeSearchIndex === index && searchResults.length > 0 && (
                          <div className="absolute z-[100] left-0 right-0 mt-1 bg-dark-700 border border-dark-600 rounded-lg shadow-2xl max-h-48 overflow-y-auto">
                            {searchResults.map((res, rIdx) => (
                              <button 
                                key={rIdx}
                                onClick={() => {
                                  updateMedicine(index, 'name', res.name);
                                  updateMedicine(index, 'class', res.class);
                                  setActiveSearchIndex(null);
                                }}
                                className="w-full text-left p-3 text-xs hover:bg-dark-600 border-b border-dark-600 last:border-0"
                              >
                                <div className="font-bold text-gold">{res.name}</div>
                                <div className="text-[10px] text-gray-400">{res.class}</div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-3">
                        <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Dosage</label>
                        <select className="w-full bg-dark-800 border border-dark-600 rounded-lg p-2 text-sm" value={med.dosage} onChange={e => updateMedicine(index, 'dosage', e.target.value)}>
                          {DOSAGES.map(d => <option key={d}>{d}</option>)}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Duration</label>
                        <select className="w-full bg-dark-800 border border-dark-600 rounded-lg p-2 text-sm" value={med.duration} onChange={e => updateMedicine(index, 'duration', e.target.value)}>
                          {DURATIONS.map(d => <option key={d}>{d}</option>)}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Instruction</label>
                        <input
                          placeholder="Timing..."
                          className="w-full bg-dark-800 border border-dark-600 rounded-lg p-2 text-sm"
                          value={med.instruction}
                          onChange={(e) => updateMedicine(index, 'instruction', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-8 pt-6 border-t border-dark-700 flex flex-col sm:flex-row justify-end gap-3">
               <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-green-500/10 text-green-500 border border-green-500/30 rounded-xl hover:bg-green-500 hover:text-white transition-all font-bold text-sm">
                 <Share2 size={18} /> WhatsApp
               </button>
               <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-500/10 text-blue-500 border border-blue-500/30 rounded-xl hover:bg-blue-500 hover:text-white transition-all font-bold text-sm">
                 <Send size={18} /> Email Rx
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionBuilder;