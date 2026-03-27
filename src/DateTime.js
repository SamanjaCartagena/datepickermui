import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';

export default function DateTime() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
        <br/>
        <br/>
                <DatePicker label="Retreat from" />

     <DateRangePicker />
    </LocalizationProvider>
  );
}
