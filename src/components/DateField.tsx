import { useRef } from 'react';
import { Calendar } from 'lucide-react';
import { formatDisplayDate } from '../utils/storage';

interface DateFieldProps {
  id: string;
  value: string;
  min?: string;
  className: string;
  invalid?: boolean;
  describedBy?: string;
  onChange: (isoDate: string) => void;
}

export function DateField({
  id,
  value,
  min,
  className,
  invalid,
  describedBy,
  onChange,
}: DateFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleContainerClick() {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
      } catch {
        // Fallback: native click on the overlaid input already opens the picker
      }
    }
  }

  return (
    <div
      className={`date-field ${className}`}
      data-invalid={invalid ? 'true' : undefined}
      onClick={handleContainerClick}
    >
      <span className="date-field__value tabular-nums">
        {value ? formatDisplayDate(value) : 'Select a date'}
      </span>
      <Calendar size={17} className="date-field__icon" aria-hidden="true" />
      <input
        ref={inputRef}
        id={id}
        type="date"
        lang="en-US"
        min={min}
        value={value}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className="date-field__native"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
