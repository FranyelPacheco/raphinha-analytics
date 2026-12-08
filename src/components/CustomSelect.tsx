import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface CustomSelectProps<T extends string> {
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}

export function CustomSelect<T extends string>({ label, value, options, onChange, className = '' }: CustomSelectProps<T>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };

    const menu = root.current?.querySelector<HTMLElement>('[role=listbox]');
    (menu?.querySelector<HTMLElement>('[aria-selected=true]') ?? menu?.querySelector<HTMLElement>('[role=option]'))?.focus();
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [open]);

  function handleMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
      return;
    }

    const entries = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=option]')];
    const current = entries.findIndex((entry) => entry === document.activeElement);
    const next = {
      ArrowDown: Math.min(entries.length - 1, current + 1),
      ArrowUp: Math.max(0, current - 1),
      Home: 0,
      End: entries.length - 1,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      entries[next]?.focus();
    }
  }

  return (
    <div ref={root} className={`custom-select ${className}`} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <span id={`${id}-label`} className="field-label">{label}</span>
      <button ref={trigger} type="button" className="select-trigger"
        aria-expanded={open} aria-haspopup="listbox" aria-controls={open ? `${id}-options` : undefined}
        aria-labelledby={`${id}-label ${id}-value`} onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
          }
        }}>
        <span id={`${id}-value`}>{selected?.label}</span>
        <ChevronDown size={17} aria-hidden="true" />
      </button>
      {open && (
        <div id={`${id}-options`} className="select-menu" role="listbox" aria-labelledby={`${id}-label`} onKeyDown={handleMenuKey}>
          {options.map((option) => (
            <button key={option.value} type="button" tabIndex={-1} role="option" aria-selected={option.value === value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
                trigger.current?.focus();
              }}>
              {option.label}
              {option.value === value && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
