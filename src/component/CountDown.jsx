import React, { useState, useEffect } from "react";

const CountDown = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const targetDate = new Date("December 6, 2025 00:00:00").getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference <= 0) {
                clearInterval(interval);
                setTimeLeft({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0,
                });
                return;
            }

            setTimeLeft({
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / (1000 * 60)) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="w-full mt-10 flex justify-center items-center mb-20 px-4">
            <div className="countdown m-auto text-center max-w-4xl w-full">
                <h1 className="text-lg sm:text-xl md:text-3xl font-bold text-white tracking-wide">
                    EVENT COUNTDOWN
                </h1>

                <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 mt-6">
                    {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Minutes", value: timeLeft.minutes },
                        { label: "Seconds", value: timeLeft.seconds },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col justify-center items-center gap-2 p-3 sm:p-4 rounded-xl bg-[#2F8748] text-white min-w-[80px] sm:min-w-[100px]"
                        >
                            <span className="text-xs sm:text-sm md:text-base uppercase">
                                {item.label}
                            </span>
                            <h2 className="text-[clamp(1.75rem,5vw,3.75rem)] font-black leading-none">
                                {item.value}
                            </h2>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CountDown;
