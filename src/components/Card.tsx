import React from "react";

interface CardProps {
  emoji: string;
  flipped: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = ({ emoji, flipped, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <div className={`card-inner ${flipped ? "flipped" : ""}`}>
        <div className="card-front">?</div>
        <div className="card-back">{emoji}</div>
      </div>
    </div>
  );
};

export default Card;