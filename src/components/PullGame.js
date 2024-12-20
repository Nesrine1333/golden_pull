import React, { useState, useEffect } from 'react';
import GoldenCard from './GoldenCard';
import Question from './Question';
import './pullGame.css';

const CardGame = () => {
  const [result, setResult] = useState(null); // 'win', 'lose', or null
  const [showQuestion, setShowQuestion] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null); // Track selected card
  const [dialogText, setDialogText] = useState(''); // Track the dialog text
  const [fullText, setFullText] = useState(''); // Full dialog text for typing effect

  const questions = [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "What color is the sky?", answer: "Blue" },
  ];

  const randomQuestion = () => questions[Math.floor(Math.random() * questions.length)];

  const handleCardClick = (cardIndex) => {
    if (selectedCard !== null) return; // Prevent multiple clicks

    setSelectedCard(cardIndex);

    const isWinner = Math.random() < 0.5; // 50% chance to win
    setResult(isWinner ? 'win' : 'lose');
    setShowQuestion(!isWinner); // Show question only if the user loses
  };

  useEffect(() => {
    let dialog = '';

    if (result === null) {
      dialog = `Pick a card and test your luck!`;
    } else if (result === 'win') {
      dialog ="Congratulations! You've won the golden card!";
    } else if (result === 'lose') {
      dialog = 'Better luck next time! Answer this question to try again.';
    }

    setFullText(dialog); // Set the full dialog text for typing effect
    setDialogText(''); // Clear previous dialog text

    let index = 0;
    const interval = setInterval(() => {
      if (index < dialog.length) {
        setDialogText((prev) => prev + dialog[index-1]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50); // Typing effect speed

    return () => clearInterval(interval);
  }, [result]);

  return (
    <div className="gameContainer">
      {/* Game Section */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        {result === null && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          {[...Array(5)].map((_, index) => (
  <div
    key={index}
    onClick={() => handleCardClick(index)}
className='card'
  >
    {selectedCard === index ? `Card ${index + 1}` : ''}
  </div>
))}

          </div>
        )}
        {result === 'win' && <GoldenCard />}
        {result === 'lose' && showQuestion && <Question question={randomQuestion()} />}
      </div>

      {/* Character Section */}
      <div className="dialogSection">
        <img
          src="mosmos.png"
          alt="Character"
          className="characterImage"
        />
        <div className="dialogBox">
          <div className="dialogText">{dialogText}</div>
        </div>
      </div>
    </div>
  );
};

export default CardGame;
