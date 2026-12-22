import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import ConsentBanner from './components/layout/ConsentBanner';
import HomePage from './pages/HomePage';

// Chargées seulement quand on les ouvre : l'accueil n'a pas à en payer le poids.
const HiddenGames = lazy(() => import('./pages/HiddenGames/HiddenGames'));
const GamePage = lazy(() => import('./pages/HiddenGames/GamePage'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <BrowserRouter>
      <ConsentBanner />
      <Suspense>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/hidden-games' element={<HiddenGames />} />
          <Route path='/hidden-games/:gameId' element={<GamePage />} />
          <Route path='/privacy' element={<Privacy />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
