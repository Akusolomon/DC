import  { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12; 
    const formattedHours = hours.toString().padStart(2, '0');

    return `${formattedHours}:${minutes}:${seconds} ${ampm}`;
  };

  // Inline styling for a clean digital look
  const clockStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#1a1a1a',
    color: '#00ffcc',
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: '3rem',
    fontWeight: 'bold',
    textShadow: '0 0 10px #00ffcc, 0 0 20px #00ffcc',
  };

  return (
    <div style={clockStyle}>
      {formatTime()}
    </div>
  );
};

export default DigitalClock;