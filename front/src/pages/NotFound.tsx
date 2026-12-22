import { useTranslation } from 'react-i18next';
import SimplePage from '../components/layout/SimplePage';

function NotFound() {
  const { t } = useTranslation();
  return (
    <SimplePage
      backTo='/'
      backLabel={t('back_home')}
      title={t('not_found_title')}
      subtitle={t('not_found_text')}
    />
  );
}

export default NotFound;
