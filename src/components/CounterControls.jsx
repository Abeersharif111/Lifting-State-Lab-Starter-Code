import "./counter.css";

function CounterControls({decreas,increase}) {
    

  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={decreas}
      >
        −
      </button>

      <button
        className="btn primary"
        onClick={increase}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
