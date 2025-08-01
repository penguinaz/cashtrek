import "./Form.css";

export default function Form({
  time,
  target,
  handleTimeChange,
  handleTargetChange,
  handleReset,
  handleStartPause,
  intervalId,
}) {
  return (
    <form noValidate className="form">
      <label className="form__label" htmlFor="time">
        Time (in seconds):
        <input
          className="form__input"
          id="time"
          value={time}
          onChange={handleTimeChange}
        ></input>
      </label>
      <label className="form__label" htmlFor="target">
        Count (in dollars):
        <input
          className="form__input"
          id="target"
          value={target}
          onChange={handleTargetChange}
        ></input>
      </label>
      <button type="button" className="form__btn" onClick={handleStartPause}>
        {intervalId ? "Pause" : "Start"}
      </button>
      <button type="button" className="form__btn" onClick={handleReset}>
        Reset
      </button>
    </form>
  );
}
