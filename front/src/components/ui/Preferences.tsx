import { DarkModeToggle } from './DarkModeToggle';
import LanguageSelector from './LanguageSelector';
import './Preferences.css';

function Preferences() {
  return (
    <div className='preferences'>
      <LanguageSelector />
      <DarkModeToggle />
    </div>
  );
}

export default Preferences;
