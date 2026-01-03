"use client";
import { useSearchParams } from 'next/navigation';
import LZString from 'lz-string';
import { Suspense } from 'react';

// Import the LAB_PANELS from constants
import { LAB_PANELS } from '@/lib/constants';

export default function ViewPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading case...</div>}>
      <CaseDisplay />
    </Suspense>
  );
}

function CaseDisplay() {
  const searchParams = useSearchParams();
  const code = searchParams.get('c');
  let data = null;

  try { if (code) data = JSON.parse(LZString.decompressFromEncodedURIComponent(code)); } catch (e) {
    console.error("Error parsing case data:", e);
  }

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400">
      Invalid Link or Case Data Not Found
    </div>
  );

  // Helper to check if a lab panel has any filled-in values
  const hasLabPanelData = (panelKey: keyof typeof LAB_PANELS) => {
    return LAB_PANELS[panelKey].some(lab => (data.labs as any)[lab.key]);
  };

  return (
    <div className="min-h-screen bg-white font-serif text-slate-900 pb-20 p-6 max-w-md mx-auto space-y-6">
      <div className="border-b-4 border-slate-900 pb-4">
        <h1 className="text-3xl font-black uppercase tracking-tight">
          {data.age}YO {data.sex === 'M' ? 'Male' : 'Female'}
        </h1>
        <p className="text-sm text-slate-500 font-sans mt-1">
          Student Handoff View
        </p>
      </div>

      {/* Vitals */}
      <section className="bg-slate-50 p-4 rounded-lg border border-slate-100">
        <h3 className="text-xs font-sans font-bold text-slate-500 uppercase mb-2 tracking-wider">Vitals</h3>
        <div className="grid grid-cols-3 gap-4 font-mono text-lg">
          <div>
            <span className="text-xs text-slate-400 block font-sans">BP</span> 
            {data.bpSys || '--'}/{data.bpDia || '--'}
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-sans">HR</span> 
            {data.hr || '--'}
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-sans">Status</span> 
            Stable
          </div>
        </div>
      </section>

      {/* Labs Section - Render panels dynamically */}
      {Object.entries(LAB_PANELS).map(([panelName, labs]) => 
        hasLabPanelData(panelName as keyof typeof LAB_PANELS) && (
        <section key={panelName}>
          <h3 className={`text-xs font-sans font-bold ${panelName.toLowerCase().includes('bmp') ? 'text-blue' : panelName.toLowerCase().includes('cbc') ? 'text-red' : 'text-purple'}-600 uppercase mb-2`}>
            {panelName.replace(/_/g, ' ')}
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {labs.map(lab => (
              (data.labs as any)[lab.key] ? (
                <li key={lab.key} className="flex justify-between border-b border-dashed border-slate-200 pb-1">
                  <span>{lab.label}</span> <b>{(data.labs as any)[lab.key]}</b>
                </li>
              ) : null
            ))}
          </ul>
        </section>
      ))}

      {/* Conditions */}
      <DisplayList title="Active Problems" items={data.conditions} color="yellow" />
      
      {/* Medications */}
      <DisplayList title="Current Medications" items={data.meds} color="emerald" />

    </div>
  );
}

// Small internal helper component for this page only
function DisplayList({title, items, color}: {title: string, items: string[], color: string}) {
  if (!items || items.length === 0) return null;
  const colors = color === 'yellow' 
    ? 'bg-yellow-50 border-yellow-200 text-yellow-800' 
    : 'bg-emerald-50 border-emerald-200 text-emerald-800';
    
  return (
    <section className={`${colors} p-4 rounded-lg border shadow-sm`}>
      <h3 className="text-xs font-sans font-bold uppercase mb-2 opacity-80">{title}</h3>
      <ul className="list-disc list-inside space-y-1 text-slate-800">
        {items.map((item, i) => <li key={i} className="font-medium">{item}</li>)}
      </ul>
    </section>
  );
}