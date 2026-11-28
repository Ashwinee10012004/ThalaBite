
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./PageNotFound.css";

const PageNotFound = () => {

  const foods = ["🍕", "🍔", "🍟", "🍩", "🍦", "🍜"];

  const [score, setScore] = useState(0);
  const [target, setTarget] = useState("🍕");
  const [message, setMessage] = useState("Find the correct food!");

  const handleFoodClick = (food) => {
    if (food === target) {
      setScore(score + 1);
      setMessage("Correct! Delicious choice 🎉");

      const nextTarget = foods[Math.floor(Math.random() * foods.length)];
      setTarget(nextTarget);
    } else {
      setMessage("Oops! Try another food 😋");
    }
  };

  const resetGame = () => {
    setScore(0);
    setTarget("🍕");
    setMessage("Find the correct food!");
  };

  return (
    <div className="notfound-page">

      {/* Error Section */}
      <div className="notfound-content">

        <div className="error-illustration">
          <span>🍔</span>
          <h1>404</h1>
          <span>🍕</span>
        </div>

        <h2>Oops! Page Not Found</h2>

        <p>
          Looks like this page is not on our menu!
          Don't worry, let's get you back to something delicious.
        </p>

        <NavLink to="/" className="home-btn">
          🏠 Back to Home
        </NavLink>

      </div>

      {/* Mini Game */}
      <div className="food-game">

        <h3>🍟 Catch the Right Food!</h3>

        <p>Click the food item shown below and earn points.</p>

        <div className="game-target">
          <span>Find This Food</span>
          <h2>{target}</h2>
        </div>

        <div className="game-options">
          {foods.map((food, index) => (
            <button
              key={index}
              onClick={() => handleFoodClick(food)}
            >
              {food}
            </button>
          ))}
        </div>

        <h4 className="game-message">{message}</h4>

        <div className="game-footer">
          <span>🏆 Score: {score}</span>

          <button onClick={resetGame}>
            Play Again
          </button>
        </div>

      </div>

    </div>
  );
};

export default PageNotFound;
