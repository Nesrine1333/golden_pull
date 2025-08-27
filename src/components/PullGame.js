import React, { useState, useEffect } from 'react';
import GoldenCard from './GoldenCard';
import Question from './Question';
import './pullGame.css';

const CardGame = () => {
  const [result, setResult] = useState(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [dialogText, setDialogText] = useState('');
  const [fullText, setFullText] = useState('');
  const [cards, setCards] = useState([]); // store randomized card order

const questions = [
  { question: "What does IEEE stand for?", answer: "Institute of Electrical and Electronics Engineers" },
  { question: "In which year was IEEE founded?", answer: "1963" },
  { question: "What is the main goal of IEEE?", answer: "Advancing technology for humanity" },
  { question: "Which IEEE society focuses on computer technology?", answer: "IEEE Computer Society" },
  { question: "What is the name of our IEEE student branch?", answer: "IEEE Student Branch [Your University Name]" },
  { question: "Who is the current chair of our IEEE Student Branch?", answer: "Arije Ben Abdel Hamid" },
  { question: "Which annual event does our student branch organize?", answer: "Robots League" },
  { question: "What is the official IEEE membership grade for students?", answer: "Student Member" },
  { question: "Where is IEEE headquarters located?", answer: "Piscataway, New Jersey" },
  { question: "What digital library does IEEE provide for research papers?", answer: "IEEE Xplore" },

  { question: "How many technical societies does IEEE have?", answer: "39" },
  { question: "What is IEEE’s official magazine?", answer: "IEEE Spectrum" },

  { question: "Which IEEE region is our student branch part of?", answer: "R8" },
  { question: "What is the IEEE logo symbol inspired by?", answer: "Benjamin Franklin’s kite experiment" },
  { question: "What networking platform does IEEE offer to its members?", answer: "IEEE Collabratec" },
  { question: "What is the IEEE motto?", answer: "Advancing Technology for Humanity" },
  { question: "What professional skill events is currently our branch orgnizing?", answer: "AI BootCamp" },
  { question: "How many members does IEEE have worldwide?", answer: "Over 400,000" },
];

  // shuffle array helper
  const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);

  useEffect(() => {
    setCards(shuffle([0, 1, 2, 3, 4])); // 5 cards shuffled
  }, []);

  const handleCardClick = (cardIndex) => {
    if (selectedCard !== null) return; // prevent multiple clicks

    setSelectedCard(cardIndex);

    const isWinner = Math.random() < 0.4; // 40% chance to win
    setResult(isWinner ? 'win' : 'lose');
    setShowQuestion(!isWinner);
  };

  const resetGame = () => {
    setResult(null);
    setShowQuestion(false);
    setSelectedCard(null);
    setCards(shuffle([0, 1, 2, 3, 4])); // reshuffle cards
  };

  useEffect(() => {
    let dialog = '';

    if (result === null) {
      dialog = `Pick a card and test your luck!`;
    } else if (result === 'win') {
      dialog = "Congratulations! You've won the golden card!";
    } else if (result === 'lose') {
      dialog = 'Better luck next time! Answer this question to try again.';
    }

    setFullText(dialog);
    setDialogText('');
    let index = 0;
    const interval = setInterval(() => {
      if (index < dialog.length) {
        setDialogText((prev) => prev + dialog[index-1]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [result]);

  return (
    <div className="gameContainer">
      {/* Game Section */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        {result === null && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
            {cards.map((cardId, index) => (
              <div
                key={index}
                onClick={() => handleCardClick(cardId)}
                className="card"
              >
                {selectedCard === cardId ? `Card ${cardId + 1}` : ''}
              </div>
            ))}
          </div>
        )}
        {result === 'win' && <GoldenCard onReset={resetGame}/>}
        {result === 'lose' && showQuestion && (
          <Question questions={questions} onReset={resetGame} />
        )}
      </div>

      {/* Character Section */}
      <div className="dialogSection">
        <img src="mosmos.png" alt="Character" className="characterImage" />
        <div className="dialogBox">
          <div className="dialogText">{dialogText}</div>
        </div>
      </div>
    </div>
  );
};

export default CardGame;
