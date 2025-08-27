import React, { useState, useEffect } from "react";
import "./question.css"


const Question = ({ questions, onReset }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [feedback, setFeedback] = useState("");

  const generateQuestion = () => {
    const randomQuestion =
      questions[Math.floor(Math.random() * questions.length)];

    const wrongAnswers = questions
      .filter((q) => q.answer !== randomQuestion.answer)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map((q) => q.answer);

    const shuffledOptions = [...wrongAnswers, randomQuestion.answer].sort(
      () => 0.5 - Math.random()
    );

    setCurrentQuestion(randomQuestion);
    setOptions(shuffledOptions);
    setFeedback("");
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswer = (selected) => {
    if (selected === currentQuestion.answer) {
      setFeedback("✅ Correct! 🎉");
    } else {
      setFeedback("❌ Wrong! Try again.");
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="question-card">
      <h2>{currentQuestion.question}</h2>
      <div className="options">
        {options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>
      {feedback && <p>{feedback}</p>}
      {feedback && (
        <button  className="reset-button"  onClick={onReset}>🔄 Reset Game</button>
      )}
    </div>
  );
};

export default Question;
