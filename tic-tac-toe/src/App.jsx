import { useState } from 'react';
import Game from './components/Game';
import StarryApp from './StarryApp';

function App() {
  const [isStarryTheme, setIsStarryTheme] = useState(false);

  const switchTheme = () => setIsStarryTheme(!isStarryTheme);

  return (
    <>
      {isStarryTheme ? (
        <StarryApp onThemeSwitch={switchTheme} />
      ) : (
        <Game onThemeSwitch={switchTheme} />
      )}
    </>
  );
}

export default App;
