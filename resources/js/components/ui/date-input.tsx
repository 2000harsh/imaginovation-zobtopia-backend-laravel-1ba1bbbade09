import React, { useMemo } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, parseISO, isValid } from 'date-fns';
import dayjs from 'dayjs';

interface DateInputProps {
  value: string; // expected format: 'YYYY-MM-DD'
  onChange: (value: string) => void; // return format: 'YYYY-MM-DD'
  placeholder?: string;
  id?: string;
  name?: string;
  required?: boolean;
  icon?: React.ReactNode;
  disablePast?: boolean; // 🔹 NEW: optional prop
}

const DateInput: React.FC<DateInputProps> = ({
  value,
  onChange,
  placeholder = 'Select date',
  id,
  name,
  required = false,
  icon,
  disablePast = false, // 🔹 default is false
}) => {
  const today = new Date();

  const minDate = disablePast ? today : undefined;
  const maxDate = undefined;

  const selectedDate = useMemo(() => {
    if (!value) return null;
    //const parsed = parseISO(value);
    //return isValid(parsed) ? parsed : null;
    const parsed = dayjs(value, 'MM-DD-YYYY', true);
    return parsed.isValid() ? parsed.toDate() : null;
  }, [value]);

  return (
    <div className="flex flex-col gap-1 relative">
      <DatePicker
        id={id}
        name={name}
        selected={selectedDate}
        onChange={(date: Date | null) =>
          onChange(date ? format(date, 'MM-dd-yyyy') : '')
        }
        placeholderText={placeholder}
        dateFormat="MM-dd-yyyy"
        minDate={minDate}
        maxDate={maxDate}
        className="w-full text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl px-5 focus:border-primary focus:outline-none"
        required={required}
        autoComplete="off"
      />

      {icon && (
        <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
          {icon}
        </span>
      )}
    </div>
  );
};

export default DateInput;
