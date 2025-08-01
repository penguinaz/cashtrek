import "./Timer.css";

export default function Timer(props) {
  return (
    <div className="timer__container">
      <h2 className="timer__current">
        {!isNaN(props.current) ? props.current : props.target}
      </h2>
    </div>
  );
}
