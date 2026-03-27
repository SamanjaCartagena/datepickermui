import logo from './logo.svg';
import './App.css';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import DateTime from './DateTime';
function App({children}) {
  return (
    <div className="App">
      <DateTime/>
    
    </div>
  );
}

export default App;
