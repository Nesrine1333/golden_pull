import React, { useEffect } from 'react';

const GoldenCard = ({  onReset }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.reload();
    }, 10000); // 10 seconds

    return () => clearTimeout(timer); // Cleanup the timer when the component unmounts
  }, []);

  return (
    <div className="golden-card">
      🎉 Congratulations! You won a Golden Card! Redeem your free cookie 🍪.
      <br></br>
        <button  className="reset-button"  onClick={onReset}>🔄 Reset Game</button>
    </div>
  );
};

export default GoldenCard;
