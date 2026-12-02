import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
}

export function CustomSelect({ label, value, options, onChange, className = '' }: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && (
        <span className="block text-[11px] font-mono-tech uppercase tracking-widest text-[#94A3B8] mb-1.5">
          {label}
        </span>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#0D1224] border border-[#1E294A] hover:border-[#A50044] text-sm text-[#F4F6FB] rounded-xs transition-colors duration-200 cursor-pointer"
      >
        <span className="font-medium truncate">{selected?.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#EDBB00] shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 z-40 bg-[#131B33] border border-[#1E294A] shadow-2xl shadow-black/60 rounded-xs py-1 max-h-60 overflow-y-auto"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#A50044]/20 text-[#EDBB00] font-medium'
                    : 'text-[#F4F6FB] hover:bg-[#1E294A]/60'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && <Check className="w-3.5 h-3.5 text-[#EDBB00] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
