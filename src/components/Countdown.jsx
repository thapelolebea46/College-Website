import { useEffect, useState } from "react";
import "./Countdown.scss";

const Countdown = ({ targetDate, label }) => {
  const calculateTimeLeft = () => {
    const difference = new Date(targetDate) - new Date();

    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return <div className="countdown expired">⛔ {label} Closed</div>;
  }

  return (
    <div className="countdown">
      <h4>{label}</h4>

      <div className="time-boxes">
        <div>
          <span>{timeLeft.days}</span>
          <small>Days</small>
        </div>
        <div>
          <span>{timeLeft.hours}</span>
          <small>Hours</small>
        </div>
        <div>
          <span>{timeLeft.minutes}</span>
          <small>Minutes</small>
        </div>
        <div>
          <span>{timeLeft.seconds}</span>
          <small>Seconds</small>
        </div>
      </div>
    </div>
  );
};

export default Countdown;
