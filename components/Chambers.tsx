
import React, { useState } from 'react';
import { 
  Stethoscope, 
  MapPin, 
  Clock, 
  Plus, 
  Edit2, 
  Trash2, 
  QrCode, 
  X, 
  Save, 
  Printer,
  ChevronRight,
  ExternalLink,
  Map
} from 'lucide-react';
import { MOCK_CHAMBERS } from '../constants';
import { Chamber } from '../types';

const Chambers: React.FC = () => {
  const [chambers, setChambers] = useState<Chamber[]>(MOCK_CHAMBERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChamber, setEditingChamber] = useState<Chamber | null>(null);
  const [qrModal, setQrModal] = useState<{ isOpen: boolean, chamber: Chamber | null }>({
    isOpen: false,
    chamber: null
  });

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    schedule: ''
  });

  const handleOpenAdd = () => {
    setEditingChamber(null);
    setFormData({ name: '', address: '', schedule: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (chamber: Chamber) => {
    setEditingChamber(chamber);
    setFormData({ 
      name: chamber.name, 
      address: chamber.address, 
      schedule: chamber.schedule 
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingChamber) {
      setChambers(chambers.map(c => 
        c.id === editingChamber.id ? { ...c, ...formData } : c
      ));
    } else {
      const newChamber: Chamber = {
        id: Date.now().toString(),
        ...formData
      };
      setChambers([...chambers, newChamber]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this chamber?')) {
      setChambers(chambers.filter(c => c.id !== id));
    }
  };

  const openQrModal = (chamber: Chamber) => {
    setQrModal({ isOpen: true, chamber });
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Stethoscope className="text-primary" />
            Manage Chambers
          </h1>
          <p className="text-gray-400 mt-1">Configure your practice locations and patient booking QR codes.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 hover:bg-emerald-600 transition-all"
        >
          <Plus size={20} /> Add New Location
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {chambers.map((chamber) => (
          <div 
            key={chamber.id} 
            className="bg-dark-800 border border-dark-700 rounded-3xl p-6 hover:border-gold/30 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div className="p-4 bg-dark-900 rounded-2xl border border-dark-700 text-gold group-hover:scale-105 transition-transform">
                <Map size={32} />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleOpenEdit(chamber)}
                  className="p-2 hover:bg-dark-700 text-gray-400 hover:text-white rounded-xl border border-transparent hover:border-dark-600 transition-all"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(chamber.id)}
                  className="p-2 hover:bg-red-900/20 text-gray-400 hover:text-red-400 rounded-xl border border-transparent hover:border-red-900/30 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{chamber.name}</h3>
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                  <span>{chamber.address}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gold text-sm font-medium bg-gold/5 p-3 rounded-xl border border-gold/10">
                <Clock size={16} />
                <span>{chamber.schedule}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-dark-700 flex justify-between items-center">
              <button 
                onClick={() => openQrModal(chamber)}
                className="flex items-center gap-2 text-xs font-bold text-primary bg-primary/10 px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition-all"
              >
                <QrCode size={16} /> Patient Booking QR
              </button>
              <button className="text-gray-500 hover:text-white text-xs font-bold flex items-center gap-1 group">
                View Patients <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
        
        {chambers.length === 0 && (
          <div className="col-span-full py-20 text-center bg-dark-800 rounded-3xl border-2 border-dashed border-dark-700">
             <MapPin size={64} className="mx-auto text-dark-600 mb-4 opacity-20" />
             <p className="text-gray-500 text-lg">You haven't added any chambers yet.</p>
             <button onClick={handleOpenAdd} className="text-primary font-bold hover:underline mt-2">
               Click here to add your first practice location
             </button>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-dark-800 border border-gold/30 rounded-3xl p-8 w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-gold flex items-center gap-3">
                <Map className="text-primary" />
                {editingChamber ? 'Edit Chamber' : 'Add New Chamber'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Chamber / Clinic Name</label>
                <input 
                  required
                  placeholder="e.g. City Hospital Annex"
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Full Address</label>
                <textarea 
                  required
                  placeholder="Street, Area, City..."
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none h-24 resize-none"
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Visiting Schedule</label>
                <input 
                  required
                  placeholder="e.g. Sat-Thu: 4PM - 9PM"
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                  value={formData.schedule}
                  onChange={e => setFormData({...formData, schedule: e.target.value})}
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-dark-700 hover:bg-dark-600 text-white font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-primary hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2"
                >
                  <Save size={18} /> Save Chamber
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {qrModal.isOpen && qrModal.chamber && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-10 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300 text-center">
             <div className="flex justify-between items-center mb-6 no-print">
               <h3 className="text-dark-900 font-bold text-xl">Chamber Booking QR</h3>
               <button onClick={() => setQrModal({ isOpen: false, chamber: null })} className="text-gray-400 hover:text-dark-900">
                 <X size={24} />
               </button>
             </div>

             <div className="bg-emerald-50 p-6 rounded-2xl mb-8 border border-emerald-100">
                <h4 className="text-emerald-800 font-bold text-2xl mb-1 uppercase tracking-tight">{qrModal.chamber.name}</h4>
                <p className="text-emerald-600 text-sm font-medium">{qrModal.chamber.address}</p>
             </div>

             <div className="bg-white p-6 border-4 border-emerald-600 rounded-3xl inline-block shadow-xl mb-8">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(`https://smartmedi.pro/book/${qrModal.chamber.id}`)}&margin=10`} 
                  alt="Chamber Booking QR"
                  className="w-64 h-64"
                />
             </div>

             <div className="space-y-2 mb-8">
                <p className="text-dark-900 font-bold text-lg">Scan to Book Appointment</p>
                <p className="text-gray-500 text-sm italic">Patients can scan this to see your availability and register instantly.</p>
             </div>

             <div className="flex gap-4 no-print">
                <button 
                  onClick={() => window.print()}
                  className="flex-1 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-200"
                >
                  <Printer size={20} /> Print for Chamber
                </button>
                <button className="flex-1 py-3 bg-dark-800 text-white font-bold rounded-xl hover:bg-dark-900 transition-all flex items-center justify-center gap-2">
                  <ExternalLink size={20} /> Share Link
                </button>
             </div>
             
             <p className="mt-8 text-[10px] text-gray-300 uppercase font-bold tracking-widest border-t pt-4">Powered by Smart Medi Paperless Systems</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chambers;