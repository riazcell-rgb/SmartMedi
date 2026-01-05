
import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  User, 
  Search, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Phone, 
  Bell, 
  Filter,
  MoreVertical,
  X,
  Stethoscope,
  ChevronRight
} from 'lucide-react';
import { MOCK_APPOINTMENTS, MOCK_CHAMBERS } from '../constants';
import { Appointment } from '../types';

interface AppointmentsProps {
  onNavigate: (tab: string) => void;
}

const Appointments: React.FC<AppointmentsProps> = ({ onNavigate }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [filterType, setFilterType] = useState<'All' | 'Telemedicine' | 'In-person'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChamber, setSelectedChamber] = useState('All');

  // Form State for new appointment
  const [newAppointment, setNewAppointment] = useState({
    patientName: '',
    time: '',
    type: 'In-person' as 'In-person' | 'Telemedicine',
    chamberId: MOCK_CHAMBERS[0].id
  });

  const handleStatusChange = (id: string, newStatus: Appointment['status']) => {
    setAppointments(appointments.map(app => 
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `A00${appointments.length + 1}`;
    const appointment: Appointment = {
      id,
      ...newAppointment,
      status: 'Pending'
    };
    setAppointments([appointment, ...appointments]);
    setIsModalOpen(false);
    setNewAppointment({
      patientName: '',
      time: '',
      type: 'In-person',
      chamberId: MOCK_CHAMBERS[0].id
    });
  };

  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'All' || app.type === filterType;
    const matchesChamber = selectedChamber === 'All' || app.chamberId === selectedChamber;
    return matchesSearch && matchesType && matchesChamber;
  });

  const StatusBadge = ({ status }: { status: Appointment['status'] }) => {
    const styles = {
      Confirmed: 'bg-primary/10 text-primary border-primary/20',
      Pending: 'bg-gold/10 text-gold border-gold/20',
      Completed: 'bg-gray-500/10 text-gray-400 border-gray-500/20'
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Daily Schedule</h1>
          <p className="text-gray-400 text-sm">Manage your patient appointments and clinic flow.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 hover:bg-emerald-600 transition-all"
        >
          <Plus size={20} /> New Appointment
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-4 bg-dark-800 p-4 rounded-2xl border border-dark-700">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
          <input 
            placeholder="Search patient name..."
            className="w-full bg-dark-900 border border-dark-600 rounded-xl p-2.5 pl-10 text-sm text-white focus:border-gold outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex bg-dark-900 rounded-xl p-1 border border-dark-600">
          {(['All', 'In-person', 'Telemedicine'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === type ? 'bg-primary text-white shadow-lg' : 'text-gray-500 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <select 
          className="bg-dark-900 border border-dark-600 rounded-xl p-2 text-xs text-white focus:border-gold outline-none"
          value={selectedChamber}
          onChange={(e) => setSelectedChamber(e.target.value)}
        >
          <option value="All">All Chambers</option>
          {MOCK_CHAMBERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Appointment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((app) => (
            <div 
              key={app.id} 
              className="bg-dark-800 border border-dark-700 rounded-2xl p-5 hover:border-gold/30 transition-all group relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-1.5 h-full ${app.type === 'Telemedicine' ? 'bg-purple-500' : 'bg-primary'}`}></div>
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-dark-900 flex items-center justify-center border border-dark-700 group-hover:border-gold/30 transition-colors">
                    {app.type === 'Telemedicine' ? (
                      <Video size={24} className="text-purple-400" />
                    ) : (
                      <User size={24} className="text-primary" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg leading-tight">{app.patientName}</h4>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1 font-bold text-gold">
                        <Clock size={12} /> {app.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Stethoscope size={12} /> 
                        {MOCK_CHAMBERS.find(c => c.id === app.chamberId)?.name}
                      </span>
                    </div>
                  </div>
                </div>
                <StatusBadge status={app.status} />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-dark-700">
                <div className="flex gap-2">
                  {app.status !== 'Completed' && (
                    <button 
                      onClick={() => handleStatusChange(app.id, 'Completed')}
                      className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"
                      title="Mark as Completed"
                    >
                      <CheckCircle2 size={18} />
                    </button>
                  )}
                  {app.type === 'Telemedicine' && (
                    <button 
                      onClick={() => onNavigate('telemedicine')}
                      className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 text-purple-400 rounded-lg hover:bg-purple-500 hover:text-white transition-all font-bold text-xs"
                    >
                      <Phone size={14} /> Start Call
                    </button>
                  )}
                  <button className="p-2 bg-dark-900 text-gray-500 rounded-lg hover:text-white transition-all">
                    <Bell size={18} />
                  </button>
                </div>
                <button 
                  onClick={() => onNavigate('prescription')}
                  className="flex items-center gap-1 text-xs font-bold text-primary hover:text-white transition-colors group/btn"
                >
                  Create Rx <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-dark-800 rounded-3xl border border-dashed border-dark-700">
             <Calendar size={64} className="mx-auto text-dark-600 mb-4 opacity-20" />
             <p className="text-gray-500 text-lg">No appointments match your filters.</p>
             <button onClick={() => {setSearchQuery(''); setFilterType('All'); setSelectedChamber('All');}} className="text-primary font-bold hover:underline mt-2">
               Reset all filters
             </button>
          </div>
        )}
      </div>

      {/* New Appointment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-dark-800 border border-gold/30 rounded-2xl p-8 w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gold flex items-center gap-2">
                <Calendar className="text-primary" />
                Book Appointment
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddAppointment} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Patient Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-3 text-gray-500" />
                  <input 
                    required
                    placeholder="Search or enter name"
                    className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 pl-11 text-white focus:border-gold outline-none"
                    value={newAppointment.patientName}
                    onChange={e => setNewAppointment({...newAppointment, patientName: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Time Slot</label>
                  <div className="relative">
                    <Clock size={18} className="absolute left-3 top-3 text-gray-500" />
                    <input 
                      required
                      type="time"
                      className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 pl-11 text-white focus:border-gold outline-none [color-scheme:dark]"
                      value={newAppointment.time}
                      onChange={e => setNewAppointment({...newAppointment, time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Appointment Type</label>
                  <select 
                    className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                    value={newAppointment.type}
                    onChange={e => setNewAppointment({...newAppointment, type: e.target.value as any})}
                  >
                    <option value="In-person">In-person</option>
                    <option value="Telemedicine">Telemedicine</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider">Chamber / Location</label>
                <select 
                  className="w-full bg-dark-900 border border-dark-600 rounded-xl p-3 text-white focus:border-gold outline-none"
                  value={newAppointment.chamberId}
                  onChange={e => setNewAppointment({...newAppointment, chamberId: e.target.value})}
                >
                  {MOCK_CHAMBERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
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
                  className="flex-1 py-3 bg-primary hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/20"
                >
                  Confirm Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
