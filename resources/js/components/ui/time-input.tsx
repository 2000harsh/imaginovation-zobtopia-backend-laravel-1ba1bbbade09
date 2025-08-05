import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, isValid, parseISO } from 'date-fns';

interface TimeInputProps {
  value: string; // expected format: 'HH:mm'
  onChange: (value: string) => void; // return format: 'HH:mm'
  placeholder?: string;
  id?: string;
  name?: string;
  required?: boolean;
  icon?: React.ReactNode;
}

const TimeInput: React.FC<TimeInputProps> = ({
  value,
  onChange,
  placeholder = 'Select time',
  id,
  name,
  required = false,
  icon,
}) => {
  // Safe time conversion
  const selectedTime =
    value && isValid(parseISO(`1970-01-01T${value}:00`))
      ? parseISO(`1970-01-01T${value}:00`)
      : null;

  return (
    <div className="flex flex-col gap-1 relative">
      <DatePicker
        id={id}
        name={name}
        selected={selectedTime}
        onChange={(date: Date | null) =>
          onChange(date ? format(date, 'HH:mm:ss') : '')
        }
        placeholderText={placeholder}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={1}
        timeCaption="Time"
        dateFormat="HH:mm:ss"
        className="w-full text-[#767D89] text-base font-medium border border-[#9197A1] h-14 rounded-4xl pr-12 pl-5 focus:border-primary focus:outline-none"
        required={required}
        autoComplete="on"
      />

      {icon && (
        <span className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center h-5 w-5">
          {icon}
        </span>
      )}
    </div>
  );
};

export default TimeInput;
