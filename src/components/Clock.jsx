import { useEffect, useState } from "react";

const formatTime = (date) =>
  date.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });

const Clock = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <time className="sunken taskbar-item" dateTime={now.toISOString()}>
      {formatTime(now)}
    </time>
  );
};

export default Clock;