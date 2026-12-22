import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import SimplePage from '../../components/layout/SimplePage';
import { games } from '../../games/games';
import './HiddenGames.css';

function HiddenGames() {
  const { t } = useTranslation();

  return (
    <SimplePage
      backTo='/'
      backLabel={t('back_home')}
      title={t('games_hub_title')}
      subtitle={t('games_hub_subtitle')}
    >
      <ul className='games-list'>
        {games.map((game) => (
          <li key={game.id} className='games-card'>
            <Link to={`/hidden-games/${game.id}`} className='games-card__link'>
              <h2 className='games-card__title'>{t(game.titleKey)}</h2>
              <p className='games-card__desc'>{t(game.descriptionKey)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </SimplePage>
  );
}

export default HiddenGames;
