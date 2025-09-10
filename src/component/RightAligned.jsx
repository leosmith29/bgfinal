import React from 'react'
// import thirdImg from '../assets/imgs/third-img.jpg'
const RightAligned = ({
    title = "Recalling Our Roots",
    body = "his game has been the centerpiece of social gatherings across Nigeria, and it is our honour to provide it with a grand stage. This year, we have designed a spectacular two-day event.",
    subTitle = "The 2024 Community Cup,",
    imageLeft = false,
    titleSize = "small",

}) => {
    return (
        <div>
            <div className="container">
                <div
                    className={`flex flex-col ${imageLeft ? "md:flex-row" : "md:flex-row-reverse"
                        } items-center  w-full gap-10 md:gap-16 `}
                >
                    {/* Text Content */}

                    <div className="flex gap-4 flex-col  max-w-[820px] w-full text-center md:text-right">
                        <h2
                            className={`font-bold text-[#037023] leading-[120%] ${titleSize === "large"
                                ? "text-[clamp(2rem,4vw,3.5rem)]"
                                : "text-[clamp(1.5rem,3vw,2rem)]"
                                }`}
                        >
                            {title}
                        </h2>
                        <h3
                            className={`font-bold text-[#037023] leading-[120%] ${titleSize === "large"
                                ? "text-[clamp(2rem,2vw,3rem)]"
                                : "text-[clamp(1.5rem,1vw,1.5rem)]"
                                }`}
                        >
                            {subTitle}
                        </h3>
                        <p className="text-[clamp(1rem,20px,1.25rem)] leading-[150%] text-gray-700">
                            {body}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightAligned