import { useState } from 'react';
import { format, startOfWeek, endOfWeek, subWeeks, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Images from '@/themes';

const ranges = [
  'Current Week',
  'Past Week',
  'Current Month',
  'This Year',
  'Custom Range',
];

export default function DateRangeDropdown({ onChange }: {
  onChange: (range: { label: string; start: string; end: string }) => void;
}) {
  const [selectedLabel, setSelectedLabel] = useState('Current Week');
  const [isOpen, setIsOpen] = useState(false);
  const [customRange, setCustomRange] = useState<[Date | null, Date | null]>([null, null]);

  const handleSelect = (label: string) => {
    setSelectedLabel(label);
    setIsOpen(false);

    let start: Date, end: Date;

    switch (label) {
      case 'Current Week':
        start = startOfWeek(new Date(), { weekStartsOn: 1 });
        end = endOfWeek(new Date(), { weekStartsOn: 1 });
        break;
      case 'Past Week':
        start = startOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 });
        end = endOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 });
        break;
      case 'Current Month':
        start = startOfMonth(new Date());
        end = endOfMonth(new Date());
        break;
      case 'This Year':
        start = startOfYear(new Date());
        end = endOfYear(new Date());
        break;
      default:
        return; // Custom Range doesn't emit here
    }

    onChange({
      label,
      start: format(start, 'yyyy-MM-dd'),
      end: format(end, 'yyyy-MM-dd'),
    });
  };

  const handleCustomChange = (range: [Date | null, Date | null]) => {
    setCustomRange(range);
    if (range[0] && range[1]) {
      onChange({
        label: 'Custom Range',
        start: format(range[0], 'yyyy-MM-dd'),
        end: format(range[1], 'yyyy-MM-dd'),
      });
    }
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full bg-[#f9f9f9] border border-[#b7bbc1] px-6 py-4 text-sm text-[#737373] font-medium shadow-sm"
      >
        <div className='flex gap-4'>
        {selectedLabel} <img src={Images.ArrowDownFilled} className='w-3 grayscale brightness-120' />
        </div>
      </button>
      {isOpen && (
        <div className="absolute max-h-[110px] overflow-y-scroll z-10 mt-2 w-52 rounded-xl border bg-white shadow-lg">
  {ranges.map((label) => (
    <button
      key={label}
      onClick={() => handleSelect(label)}
      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:rounded-full hover:text-[#F17B00]"
    >
      {label}
    </button>
  ))}
</div>
      )}

      {selectedLabel === 'Custom Range' && (
        <div className="mt-3">
          <DatePicker
            selectsRange
            startDate={customRange[0]}
            endDate={customRange[1]}
            onChange={handleCustomChange}
            isClearable
            placeholderText="Select date range"
            className="w-full rounded-xl border px-4 py-2 text-sm"
          />
        </div>
      )}
    </div>
  );
}
