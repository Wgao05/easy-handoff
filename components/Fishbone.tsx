import React from 'react';

export default function Fishbone({ labs }: { labs: any }) {
  // If no BMP data, don't render anything
  const hasBMP = ['na', 'k', 'cl', 'co2', 'bun', 'cr', 'glu'].some(k => labs[k]);
  if (!hasBMP) return null;

  return (
    <div className="mb-6">
      <h3 className="text-xs font-sans font-bold text-blue-600 uppercase mb-3">BMP</h3>
      <div className="w-64 font-mono text-lg text-center mx-auto">
        <div className="grid grid-cols-3 grid-rows-2">
          <div className="border-b border-black flex items-end justify-center pb-1 pr-2">{labs.na || '-'}</div>
          <div className="border-b border-l border-r border-black flex items-end justify-center pb-1 px-2">{labs.cl || '-'}</div>
          <div className="border-b border-black flex items-end justify-center pb-1 pl-2">{labs.bun || '-'}</div>
          <div className="flex items-start justify-center pt-1 pr-2">{labs.k || '-'}</div>
          <div className="border-l border-r border-black flex items-start justify-center pt-1 px-2">{labs.co2 || '-'}</div>
          <div className="flex items-start justify-center pt-1 pl-2">{labs.cr || '-'}</div>
        </div>
        <div className="flex justify-end -mt-8 mr-[-40px]">
          <div className="border-l-2 border-black pl-2 text-sm flex items-center h-8">
            {labs.glu || 'Glu'}
          </div>
        </div>
      </div>
    </div>
  );
}