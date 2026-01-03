"use client";

import { useState } from 'react';
import LZString from 'lz-string';
import { 
  HeartPulse, TestTube, User, Activity, AlertCircle, 
  Copy, Mail, Link as LinkIcon, Pill, CheckCircle2
} from 'lucide-react';

import { CONDITIONS_LIST, MEDS_LIST, LAB_PANELS } from '@/lib/constants';
import SearchableList from '@/components/SearchableList';

// Define the shape to match the Student View exactly
type Sex = "M" | "F";

type CaseData = {
  age: number;
  sex: Sex;
  bpSys: string;
  bpDia: string;
  hr: string;
  status: string; // New field
  labs: Record<string, string>;
  conditions: string[];
  meds: string[];
};

export default function DoctorView() {
  const [data, setData] = useState<CaseData>({
    age: 50,
    sex: 'M',
    bpSys: '120',
    bpDia: '80',
    hr: '80',
    status: 'Stable',
    labs: {},
    conditions: [],
    meds: []
  });

  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  // Helper: Tailwind Class Fixer
  const getPanelStyles = (panelName: string) => {
    const name = panelName.toLowerCase();
    if (name.includes('bmp')) return { bg: 'bg-blue-100', text: 'text-blue-800' };
    if (name.includes('cbc')) return { bg: 'bg-red-100', text: 'text-red-800' };
    return { bg: 'bg-purple-100', text: 'text-purple-800' };
  };

  const updateLab = (key: string, value: string) => {
    setData(prev => ({
      ...prev,
      labs: { ...prev.labs, [key]: value }
    }));
  };

  const toggleItem = (field: 'conditions' | 'meds', item: string) => {
    setData(prev => {
      const list = prev[field];
      return list.includes(item) 
        ? { ...prev, [field]: list.filter(i => i !== item) }
        : { ...prev, [field]: [...list, item] };
    });
  };

  const generate = () => {
    const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(data));
    setGeneratedLink(`${window.location.origin}/view?c=${compressed}`);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 font-sans pb-40">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 flex justify-center gap-2 items-center">
            <Activity className="text-blue-600" /> Easy Case Handoff
          </h1>
          <p className="text-slate-500 text-sm mt-2"></p>
        </div>

        {/* 1. Demographics */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
            <User size={18}/> Demographics
          </h2>
          <div className="flex gap-4 items-center flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <label className="text-xs font-bold text-slate-500 uppercase">Age: {data.age}</label>
              <input 
                type="range" min="1" max="100" value={data.age} 
                onChange={e => setData({...data, age: parseInt(e.target.value)})} 
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" 
              />
            </div>
            <div className="flex gap-2">
              {(['M', 'F'] as Sex[]).map(sex => (
                <button 
                  key={sex} 
                  onClick={() => setData({...data, sex})}
                  className={`w-12 h-10 rounded-lg font-bold border transition-colors ${
                    data.sex === sex ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {sex}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Vitals & Status */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
             <HeartPulse size={18}/> Vitals & Status
           </h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div>
               <label className="text-xs text-slate-500 font-bold">HR</label>
               <input 
                 type="number" value={data.hr} 
                 onChange={e=>setData({...data, hr: e.target.value})} 
                 className="w-full p-2 border rounded font-mono"
                />
             </div>
             <div>
               <label className="text-xs text-slate-500 font-bold">SBP</label>
               <input 
                 type="number" value={data.bpSys} 
                 onChange={e=>setData({...data, bpSys: e.target.value})} 
                 className="w-full p-2 border rounded font-mono"
                />
             </div>
             <div>
               <label className="text-xs text-slate-500 font-bold">DBP</label>
               <input 
                 type="number" value={data.bpDia} 
                 onChange={e=>setData({...data, bpDia: e.target.value})} 
                 className="w-full p-2 border rounded font-mono"
                />
             </div>
             <div>
               <label className="text-xs text-slate-500 font-bold">Status</label>
               <select 
                 value={data.status}
                 onChange={e => setData({...data, status: e.target.value})}
                 className="w-full p-2 border rounded bg-white"
               >
                 <option>Stable</option>
                 <option>Watch</option>
                 <option>Critical</option>
                 <option>Comfort</option>
               </select>
             </div>
           </div>
        </div>

        {/* 3. Labs */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <TestTube size={18}/> Labs
          </h2>

          {Object.entries(LAB_PANELS).map(([panelName, labs]) => {
            const styles = getPanelStyles(panelName);
            return (
              <div key={panelName}>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${styles.bg} ${styles.text}`}>
                  {panelName.replace(/_/g, ' ')}
                </span>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-2">
                  {labs.map(lab => (
                    <div key={lab.key}>
                      <input 
                        placeholder={lab.label}
                        value={data.labs[lab.key] || ''}
                        onChange={e => updateLab(lab.key, e.target.value)}
                        className="w-full p-2 border rounded text-center font-mono text-sm placeholder:text-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Conditions */}
        <SearchableList 
          title="Conditions" icon={AlertCircle} colorClass="blue"
          items={CONDITIONS_LIST} selected={data.conditions}
          onToggle={(i) => toggleItem('conditions', i)} onRemove={(i) => toggleItem('conditions', i)}
        />

        {/* 5. Medications */}
        <SearchableList 
          title="Medications" icon={Pill} colorClass="emerald"
          items={MEDS_LIST} selected={data.meds}
          onToggle={(i) => toggleItem('meds', i)} onRemove={(i) => toggleItem('meds', i)}
        />

        {/* Generate Button */}
        <div className="sticky bottom-4 z-10">
          <button 
            onClick={generate} 
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-2xl flex justify-center gap-2 transition-all active:scale-95"
          >
            <LinkIcon /> Generate Link
          </button>
        </div>

        {/* Output Modal */}
        {generatedLink && (
          <div className="bg-white p-6 rounded-xl border-2 border-green-500 shadow-xl animate-in slide-in-from-bottom-4">
             <div className="flex items-center gap-2 mb-2 text-green-700 font-bold">
               <CheckCircle2 size={20} /> Case Ready
             </div>
             <div className="flex gap-2 mb-4">
                <input 
                  readOnly 
                  value={generatedLink} 
                  className="w-full bg-slate-50 p-3 rounded border text-sm text-slate-600 truncate font-mono"
                />
                <button 
                  onClick={copyToClipboard} 
                  className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 rounded font-bold transition-colors"
                >
                  {copied ? "Copied" : <Copy size={18}/>}
                </button>
             </div>
             <a 
               href={`mailto:?subject=Medical Case Handoff&body=Case Link: ${generatedLink}`} 
               className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 py-3 rounded-lg font-bold flex justify-center gap-2 transition-colors"
             >
                <Mail size={18} /> Email Link
             </a>
          </div>
        )}
      </div>
    </div>
  );
}