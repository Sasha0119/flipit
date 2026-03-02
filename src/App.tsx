import React, { useState } from "react";
import Card from "./components/Card";
import "./App.css";

interface CardType {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

const EMOJIS = [
  "🍎","🍌","🍇","🍓","🍍",
  "🥝","🍒","🥥","🍉","🍑"
];

const App: React.FC = () => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [difficulty, setDifficulty] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const startGame = (pairs: number) => {
    const chosen = EMOJIS.slice(0, pairs);
    const deck = [...chosen, ...chosen].map((emoji) => ({
      id: Math.random(),
      emoji,
      flipped: false,
      matched: false,
    }));

    setCards(deck.sort(() => Math.random() - 0.5));
    setMoves(0);
    setScore(0);
    setSelected([]);
    setDifficulty(pairs);
  };

  const resetToChooseDifficulty = () => {
    setCards([]);
    setSelected([]);
    setMoves(0);
    setScore(0);
    setDifficulty(null);
  };

  const handleClick = (index: number) => {
    if (
      cards[index].flipped ||
      cards[index].matched ||
      selected.length === 2
    ) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = newSelected;

      if (newCards[a].emoji === newCards[b].emoji) {
        newCards[a].matched = true;
        newCards[b].matched = true;
        setScore(s => s + 100); // ✅ gain
        setSelected([]);
      } else {
        setScore(s => Math.max(0, s - 20)); // ❌ lose
        setTimeout(() => {
          newCards[a].flipped = false;
          newCards[b].flipped = false;
          setCards([...newCards]);
          setSelected([]);
        }, 800);
      }
    }
  };

  const hasWon = cards.length > 0 && cards.every(c => c.matched);

  return (
    <div className="app">
      <h1>Memory Game</h1>

      {difficulty === null && (
        <div className="buttons">
          <button onClick={() => startGame(3)}>Easy</button>
          <button onClick={() => startGame(6)}>Medium</button>
          <button onClick={() => startGame(9)}>Hard</button>
        </div>
      )}

      {difficulty !== null && (
        <>
          <p>Moves: {moves} | Score: {score}</p>

          <div className="controls">
            <button onClick={() => startGame(difficulty)}>Restart</button>
            <button onClick={resetToChooseDifficulty}>Change Difficulty</button>
          </div>

          <div className="grid">
            {cards.map((card, i) => (
              <Card
                key={card.id}
                emoji={card.emoji}
                flipped={card.flipped || card.matched}
                onClick={() => handleClick(i)}
              />
            ))}
          </div>
        </>
      )}

      {hasWon && <h2>🎉 You Won!</h2>}
    </div>
  );
};

export default App;