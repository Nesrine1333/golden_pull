import React, { useState } from 'react';

const Question = ({ question }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    if (userAnswer.toLowerCase() === question.answer.toLowerCase()) {
      setFeedback('Correct! 🎉');
    } else {
      setFeedback('Try again! ❌');
    }
  };

  return (
    <div className="question">
      <h2>{question.question}</h2>
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Your Answer"
      />
      <button onClick={handleSubmit}>Submit</button>
      {feedback && <p>{feedback}</p>}
    </div>
  );
};

export default Question;
