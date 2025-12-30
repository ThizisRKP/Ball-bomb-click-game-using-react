import React from "react";

import VisuallyHidden from "./VisuallyHidden";

function ClickBallGame() {
  function handleClick(type) {
    if (type === 'win') {
      window.alert('you won 🤩');
    } else {
      window.alert('Ohh you lost');
    }
  }
  return (
    <div className="wrapper">
      <button
        className="ball"
        onClick={() => handleClick('win')}
      >
        <VisuallyHidden>Ball</VisuallyHidden>
        {/* <VisuallyHidden  children="Ball"/> */}
      </button>
      <button
        className="bomb"
        onClick={() => handleClick('lost')}
      >
        <span role="img" aria-label="bomb">
          💣
        </span>
      </button>
    </div>
  );
}

export default ClickBallGame;