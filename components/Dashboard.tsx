
import React from 'react';
import { Users, Calendar, Video, ArrowUpRight, CheckCircle2, Clock, QrCode } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'S', patients: 12 },
  { name: 'S', patients: 19 },
  { name: 'M', patients: 15 },
  { name: 'T', patients: 22 },
  { name: 'W', patients: 18 },
  { name: 'T', patients: 25 },
  { name: 'F', patients: 5 },
];

const StatCard: React.FC<{ title: string, value: string, icon: any, color: string, trend: string }> = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-dark-800 p-4 lg:p-6 rounded-xl border border-dark-700 shadow-lg group hover:border-gold/30 transition-all duration-300">
    <div className="flex justify-between items-start mb-2 lg:mb-4">
      <div className={`p-2 lg:p-3 rounded-lg ${color} bg-opacity-10 text-${color.split('-')[1]}-500 group-hover:scale-110 transition-transform`}>
        <Icon size={20} />
      </div>
      <span className="text-[10px] font-bold text-primary flex items-center gap-0.5">
        {trend} <ArrowUpRight size={10} />
      </span>
    </div>
    <h4 className="text-gray-500 text-[10px] lg:text-xs font-bold uppercase tracking-wider">{title}</h4>
    <p className="text-lg lg:text-2xl font-bold text-white mt-0.5">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 lg:space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1">Dr. Abdullah</h1>
          <p className="text-gray-400 text-sm">Practice metrics for today.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-dark-700 text-gold border border-gold/30 rounded-xl hover:bg-dark-600 transition-all text-sm font-bold">
          <QrCode size={18} /> Chamber QR
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard title="Patients" value="1,284" icon={Users} color="bg-primary" trend="+12%" />
        <StatCard title="Appts" value="24" icon={Calendar} color="bg-blue-500" trend="+5%" />
        <StatCard title="Tele" value="8" icon={Video} color="bg-purple-500" trend="+18%" />
        <StatCard title="Revenue" value="৳ 85k" icon={CheckCircle2} color="bg-gold" trend="+10%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-dark-800 p-4 lg:p-6 rounded-xl border border-dark-700 shadow-xl">
          <h3 className="text-white font-bold mb-6 text-sm lg:text-base">Patient Flow</h3>
          <div className="h-[250px] lg:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis dataKey="name" stroke="#525252" fontSize={10} />
                <YAxis stroke="#525252" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#171717', border: '1px solid #404040', borderRadius: '8px' }}
                  itemStyle={{ color: '#D4AF37', fontSize: '10px' }}
                />
                <Bar dataKey="patients" fill="#10B981" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-dark-800 p-4 lg:p-6 rounded-xl border border-dark-700 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-bold text-sm lg:text-base">Schedule</h3>
            <button className="text-primary text-xs font-bold hover:underline">Full List</button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Arif Chowdhury', time: '10:30 AM', type: 'Clinic' },
              { name: 'Nusrat Jahan', time: '11:15 AM', type: 'Video' },
              { name: 'Tanvir Hossain', time: '12:00 PM', type: 'Clinic' },
              { name: 'Fatema Begum', time: '04:30 PM', type: 'Clinic' },
            ].map((app, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-dark-900 border border-dark-700 group hover:border-primary/30 transition-all">
                <div className="p-1.5 rounded-full bg-dark-700 text-gray-500 group-hover:text-primary">
                  <Clock size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white truncate">{app.name}</p>
                  <p className="text-[10px] text-gray-500">{app.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gold">{app.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
