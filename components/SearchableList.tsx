"use client";
import { useState, useMemo } from 'react';
import { Search, X, Plus } from 'lucide-react';

interface Props {
  title: string;
  icon: any;
  items: string[];      // The big list
  selected: string[];   // What the user picked
  onToggle: (item: string) => void;
  onRemove: (item: string) => void;
  colorClass: string;   // 'blue' or 'emerald'
}

export default function SearchableList({ title, icon: Icon, items, selected, onToggle, onRemove, colorClass }: Props) {
  const [search, setSearch] = useState('');

  // Determine colors based on prop
  const colors = colorClass === 'blue' 
    ? { bg: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-800', pill: 'bg-blue-600' }
    : { bg: 'bg-emerald-50', border: 'border-emerald-100', text: 'text-emerald-800', pill: 'bg-emerald-600' };

  const filtered = useMemo(() => {
    if (!search) return items;
    return items.filter(i => i.toLowerCase().includes(search.toLowerCase()));
  }, [items, search]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
      <h2 className="font-semibold text-slate-800 flex items-center gap-2">
        <Icon size={18} /> {title}
      </h2>

      {/* Selected Pills */}
      {selected.length > 0 && (
        <div className={`flex flex-wrap gap-2 mb-4 p-3 rounded border ${colors.bg} ${colors.border}`}>
          {selected.map(item => (
            <button key={item} onClick={() => onRemove(item)}
              className={`${colors.pill} text-white px-3 py-1 rounded-full text-sm flex items-center gap-1 hover:opacity-90`}>
              {item} <X size={14} />
            </button>
          ))}
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-slate-400" size={18} />
        <input 
          placeholder={`Search ${title}...`} 
          className="w-full pl-10 p-3 border rounded-lg bg-slate-50 focus:bg-white focus:ring-2 outline-none transition-all"
          value={search} onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      <div className="h-48 overflow-y-auto border rounded bg-slate-50 p-2 grid grid-cols-1 md:grid-cols-2 gap-1">
        {filtered.map(item => (
          <button key={item} onClick={() => onToggle(item)}
            className={`text-left px-3 py-2 rounded text-sm transition-colors flex justify-between group ${
              selected.includes(item) ? `${colors.bg} ${colors.text} font-bold` : 'hover:bg-white text-slate-600'
            }`}>
            {item}
            {selected.includes(item) && <span className="text-xs">Added</span>}
          </button>
        ))}
        {filtered.length === 0 && <p className="text-slate-400 p-4 text-center col-span-2">No results.</p>}
      </div>
    </div>
  );
}