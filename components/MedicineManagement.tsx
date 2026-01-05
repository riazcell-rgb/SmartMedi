
import React, { useState } from 'react';
import { 
  Pill, 
  Plus, 
  Search, 
  ArrowLeft, 
  Trash2, 
  Edit2, 
  Info,
  Save,
  X
} from 'lucide-react';
import { MEDICINE_DATABASE, MedicineRecord } from '../constants';

interface MedicineManagementProps {
  onBack: () => void;
}

const MedicineManagement: React.FC<MedicineManagementProps> = ({ onBack }) => {
  const [medicines, setMedicines] = useState<MedicineRecord[]>(MEDICINE_DATABASE);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [newMed, setNewMed] = useState({
    name: '',
    class: '',
    indications: ''
  });

  const filteredMedicines = medicines.filter(med => 
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMed.name || !newMed.class) return;

    const medToAdd: MedicineRecord = {
      name: newMed.name,
      class: newMed.class,
      indications: newMed.indications.split(',').map(i => i.trim()).filter(i => i)
    };

    setMedicines([medToAdd, ...medicines]);
    setNewMed({ name: '', class: '', indications: '' });
    setIsAdding(false);
  };

  const deleteMedicine = (name: string) => {
    setMedicines(medicines.filter(m => m.name !== name));
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-dark-700 rounded-full text-gray-400 hover:text-white transition-all"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Medicine Database</h1>
            <p className="text-gray-400 text-sm">Manage global medicine inventory for auto-fill features.</p>
          </div>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 hover:bg-emerald-600 transition-all"
        >
          <Plus size={20} /> Add New Medicine
        </button>
      </div>

      {/* Adding Form */}
      {isAdding && (
        <div className="bg-dark-800 border border-primary/30 rounded-2xl p-6 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-gold font-bold text-lg flex items-center gap-2">
              <Pill className="text-primary" /> New Medicine Entry
            </h3>
            <button onClick={() => setIsAdding(false)} className="text-gray-500 hover:text-white"><X size={20} /></button>
          </div>
          <form onSubmit={handleAddMedicine} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Medicine Name</label>
              <input 
                placeholder="e.g. Napa Extend"
                className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                value={newMed.name}
                onChange={e => setNewMed({...newMed, name: e.target.value})}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Classification</label>
              <input 
                placeholder="e.g. Analgesic"
                className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                value={newMed.class}
                onChange={e => setNewMed({...newMed, class: e.target.value})}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Indications (Comma Separated)</label>
              <input 
                placeholder="e.g. Fever, Pain"
                className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                value={newMed.indications}
                onChange={e => setNewMed({...newMed, indications: e.target.value})}
              />
            </div>
            <div className="md:col-span-3 flex justify-end gap-3 mt-2">
               <button 
                 type="button"
                 onClick={() => setIsAdding(false)}
                 className="px-6 py-2 bg-dark-700 text-white rounded-lg hover:bg-dark-600"
               >
                 Cancel
               </button>
               <button 
                 type="submit"
                 className="px-8 py-2 bg-primary text-white font-bold rounded-lg flex items-center gap-2"
               >
                 <Save size={18} /> Save to Database
               </button>
            </div>
          </form>
        </div>
      )}

      {/* Search & Stats */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-dark-800 p-4 rounded-xl border border-dark-700">
        <div className="relative flex-1 w-full">
          <input 
            placeholder="Search by name, class or indication..."
            className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 pl-11 text-white focus:border-gold outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-4 top-3.5 text-gray-500" size={20} />
        </div>
        <div className="text-gray-400 text-sm whitespace-nowrap">
          Total Records: <span className="text-gold font-bold">{filteredMedicines.length}</span>
        </div>
      </div>

      {/* List View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
        {filteredMedicines.map((med, idx) => (
          <div key={idx} className="bg-dark-800 border border-dark-700 rounded-2xl p-6 hover:border-gold/30 transition-all group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary/30 group-hover:bg-primary transition-colors"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <Pill size={24} />
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 hover:bg-dark-700 text-gray-400 hover:text-white rounded-lg"><Edit2 size={16} /></button>
                <button 
                  onClick={() => deleteMedicine(med.name)}
                  className="p-2 hover:bg-red-900/20 text-gray-400 hover:text-red-400 rounded-lg"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <h4 className="text-xl font-bold text-white mb-1">{med.name}</h4>
            <span className="text-xs bg-dark-700 text-gold px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              {med.class}
            </span>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-2">
                <Info size={14} className="text-gray-500 mt-1 shrink-0" />
                <div className="flex flex-wrap gap-1">
                  {med.indications.map((ind, iIdx) => (
                    <span key={iIdx} className="text-[11px] text-gray-400 italic">
                      {ind}{iIdx < med.indications.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-dark-700 flex justify-between items-center">
               <span className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">Verified Pharma Record</span>
               <button className="text-[10px] text-primary font-bold hover:underline">Full Details</button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredMedicines.length === 0 && (
        <div className="text-center py-24 bg-dark-800 rounded-3xl border border-dashed border-dark-700">
           <Search size={48} className="mx-auto text-dark-600 mb-4" />
           <p className="text-gray-500">No medicines match your search criteria.</p>
           <button onClick={() => setSearchTerm('')} className="text-primary hover:underline mt-2">Clear search filters</button>
        </div>
      )}
    </div>
  );
};

export default MedicineManagement;
