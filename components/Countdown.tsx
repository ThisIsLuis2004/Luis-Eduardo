import React, { useState, useEffect } from 'react';
import { TimeLeft } from '../types';

interface CountdownProps {
  targetDate: string;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <span className="text-2xl md:text-4xl font-serif text-wedding-600 font-semibold">
        {value < 10 ? `0${value}` : value}
      </span>
      <span className="text-xs md:text-sm uppercase tracking-widest text-wedding-400 mt-1">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center items-center py-8 md:py-12 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-wedding-100 max-w-2xl mx-auto my-8">
      <TimeUnit value={timeLeft.days} label="Días" />
      <div className="text-2xl font-serif text-wedding-300 pb-4">:</div>
      <TimeUnit value={timeLeft.hours} label="Horas" />
      <div className="text-2xl font-serif text-wedding-300 pb-4">:</div>
      <TimeUnit value={timeLeft.minutes} label="Min" />
      <div className="text-2xl font-serif text-wedding-300 pb-4">:</div>
      <TimeUnit value={timeLeft.seconds} label="Seg" />
    </div>
  );
};

export default Countdown;