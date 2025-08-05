import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect } from 'react';

interface MUIDurationPickerProps {
    value: string; // format: 'HH:mm'
    onChange: (value: string) => void; // returns 'HH:mm'
    required?: boolean;
}

const DurationPickerWithMUI: React.FC<MUIDurationPickerProps> = ({ value, onChange, required = false }) => {
    const [time, setTime] = React.useState<Dayjs | null>(value ? dayjs(`1970-01-01T${value}`) : dayjs().hour(0).minute(0));

    const handleChange = (newValue: Dayjs | null) => {
        if (newValue) {
            setTime(newValue);
            onChange(newValue.format('HH:mm'));
        }
    };

    useEffect(() => {
        if (value && !dayjs(time).isSame(dayjs(`1970-01-01T${value}`))) {
            setTime(dayjs(`1970-01-01T${value}`));
        }
    }, [value]);

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
         <TimePicker
  value={time}
  onChange={handleChange}
  views={['hours', 'minutes']}
  ampm={false}
  minutesStep={1}
  slotProps={{
    textField: {
      required,
      fullWidth: true,
      variant: 'outlined',
      InputProps: {
        sx: {
          borderRadius: '32px',
          '& .MuiOutlinedInput-notchedOutline': {
            borderRadius: '32px',
            borderColor: '#9197A1', // default border color
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'black', // ✅ black border on focus
            borderWidth: '1px',   // optional: thicker on focus
          },
        },
      },
    },
  }}
/>


        </LocalizationProvider>
    );
};

export default DurationPickerWithMUI;
