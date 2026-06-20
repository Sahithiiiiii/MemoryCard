import { useEffect, useState } from 'react';
import './App.css'
import Card from "./components/Card"

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function App() {
  const initialIcons = ['🍎', '🍇', '🍉', '🍌','🍍','🍋','🍊','🍋‍🟩','🍈','🍑'];
  const [cards, setCards] = useState(() => shuffle([...initialIcons, ...initialIcons]));
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (selected.length === 2) {
      const [a, b] = selected;
      if (cards[a] === cards[b]) {
        setMatched(prev => [...prev, a, b]);
        setSelected([]);
      } else {
        setDisabled(true);
        const t = setTimeout(() => {
          setSelected([]);
          setDisabled(false);
        }, 700);
        return () => clearTimeout(t);
      }
    }
  }, [selected, cards]);

  function handleCardClick(index) {
    if (disabled) return;
    if (selected.includes(index) || matched.includes(index)) return;
    if (selected.length === 2) return;
    setSelected(prev => [...prev, index]);
  }

  function resetGame() {
    setCards(shuffle([...initialIcons, ...initialIcons]));
    setSelected([]);
    setMatched([]);
    setDisabled(false);
  }

  return (
    <div className="game-root">
      <h1>Memory Card Game</h1>
      <button onClick={resetGame}>Reset</button>
      <div className="grid">
        {cards.map((item, index) => (
          <Card key={index}
            item={item}
            index={index}
            onCardClick={handleCardClick}
            isFlipped={selected.includes(index) || matched.includes(index)}
            isMatched={matched.includes(index)} />
        ))}
      </div>
    </div>
  )
}

export default App