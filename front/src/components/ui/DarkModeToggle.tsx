import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import './DarkModeToggle.css';

export function DarkModeToggle() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type='button'
      className={`dark-mode-toggle ${theme}`}
      aria-label={t('navbar_darkmode')}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    />
  );
}
