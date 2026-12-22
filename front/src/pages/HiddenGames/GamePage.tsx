import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import SimplePage from '../../components/layout/SimplePage';
import GameFrame from '../../games/GameFrame';
import { findGame } from '../../games/games';

function GamePage() {
  const { t } = useTranslation();
  const { gameId } = useParams();
  const game = findGame(gameId);
  const title = game ? t(game.titleKey) : t('games_not_found');

  return (
    <SimplePage backTo='/hidden-games' backLabel={t('games_back_hub')} title={title}>
      {game && <GameFrame key={game.id} url={game.url} title={title} />}
    </SimplePage>
  );
}

export default GamePage;
