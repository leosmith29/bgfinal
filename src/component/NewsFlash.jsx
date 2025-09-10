import React from "react";

const NewsFlash = () => {
    const newsItems = [
        "FCT Draughts Competition kicks off this December!",
        "Register now to secure your spot in the tournament.",
        "Don’t miss the End of Year Gala — limited seats available!",
        "Board Game Family 2025: Where Strategy Meets Family.",
    ];

    return (
        <div className="h-16 w-full bg-[#115625] flex items-center overflow-hidden">
            {/* Left Label */}
            <div className="px-4 py-5 flex w-[150px] items-center justify-center bg-[#31F46B] font-bold text-white">
                FCT NEWS
            </div>

            {/* Marquee Container */}
            <div className="relative w-full overflow-hidden">
                <div
                    className="flex whitespace-nowrap text-white font-medium px-4
                     [animation:marquee_20s_linear_infinite]"
                >
                    {newsItems.map((item, index) => (
                        <span key={index} className="mx-8">
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewsFlash;
