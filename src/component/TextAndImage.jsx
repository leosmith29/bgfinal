import thirdImg from '../assets/imgs/third-img.jpg'
import gallery1 from '../assets/imgs/gallery1.jpg'
import gallery2 from '../assets/imgs/gallery2.jpg'
import gallery3 from '../assets/imgs/gallery3.jpg'
import gallery4 from '../assets/imgs/gallery4.jpg'
import gallery5 from '../assets/imgs/gallery5.jpg'
import gallery6 from '../assets/imgs/gallery6.jpg'
import gallery7 from '../assets/imgs/gallery7.jpg'
import { FaLeaf, FaBolt, FaHandsHelping, FaGlobe } from "react-icons/fa";

// ----------------------
// TextAndImage Component
// ----------------------
export const TextAndImage = ({
    title = "title",
    body = "body",
    img1 = gallery1,
    img2 = gallery2,
    img3 = gallery3,
    imageLeft = false,
    titleSize = "large",
    imageUnder = false
}) => {
    return (
        <section className="container imgAndText m-auto my-16 md:my-32 px-4 md:px-8">
            <div
                className={`flex flex-col ${imageLeft ? "md:flex-row" : "md:flex-row-reverse"
                    } items-center justify-between w-full gap-10 md:gap-16`}
            >
                {/* Text Content */}

                <div className="flex gap-4 flex-col  max-w-[820px] w-full text-center md:text-left">
                    <h2
                        className={`font-bold text-[#037023] leading-[120%] ${titleSize === "large"
                            ? "text-[clamp(2rem,4vw,3.5rem)]"
                            : "text-[clamp(1.5rem,3vw,2rem)]"
                            }`}
                    >
                        {title}
                    </h2>
                    <p className="text-[clamp(1rem,1.5vw,1.25rem)] leading-[150%] text-gray-700">
                        {body}
                    </p>
                    {imageUnder ? <div className='flex justify-start'> <div className="flex md:justify-end gap-3 sm:gap-4 scale-50 md:gap-6 lg:gap-8 items-center">
                        <div className="overflow-hidden w-[30%] sm:w-[25%] aspect-[143/222] rounded-lg">
                            <img src={img1} alt="" className="object-cover w-full h-full" />
                        </div>
                        <div className="overflow-hidden w-[40%] sm:w-[35%] aspect-[190/300] rounded-lg">
                            <img src={img2} alt="" className="object-cover w-full h-full" />
                        </div>
                        <div className="overflow-hidden w-[30%] sm:w-[25%] aspect-[143/222] rounded-lg">
                            <img src={img3} alt="" className="object-cover w-full h-full" />
                        </div>
                    </div></div> : null}
                </div>

                {/* Images */}
                <div className="flex w-full justify-center md:justify-end gap-3 sm:gap-4 md:gap-6 lg:gap-8 items-center">
                    <div className="overflow-hidden w-[30%] sm:w-[25%] aspect-[143/222] rounded-lg">
                        <img src={img1} alt="" className="object-cover w-full h-full" />
                    </div>
                    <div className="overflow-hidden w-[40%] sm:w-[35%] aspect-[190/300] rounded-lg">
                        <img src={img2} alt="" className="object-cover w-full h-full" />
                    </div>
                    <div className="overflow-hidden w-[30%] sm:w-[25%] aspect-[143/222] rounded-lg">
                        <img src={img3} alt="" className="object-cover w-full h-full" />
                    </div>
                </div>
            </div>
        </section>
    )
}

// ----------------------
// TextAndIcons Component
// ----------------------
export const TextAndIcons = ({
    title = "Our Core Values",
    body = "We believe in sustainable practices that empower communities and protect nature.",
    features = [
        { icon: <FaLeaf />, title: "Sustainability", body: "Committed to eco-friendly solutions for a greener future." },
        { icon: <FaBolt />, title: "Innovation", body: "Driving progress through creativity and technology." },
        { icon: <FaHandsHelping />, title: "Community", body: "Supporting local communities with inclusive initiatives." },
        { icon: <FaGlobe />, title: "Global Impact", body: "Creating meaningful change worldwide." },
    ],
    imageLeft = false,
    titleSize = "large",
}) => {
    return (
        <section className="container imgAndIcons m-auto my-16 md:my-32 px-4 md:px-8">
            <div
                className={`flex flex-col ${imageLeft ? "md:flex-row" : "md:flex-row-reverse"
                    } items-center justify-between w-full gap-10 md:gap-16`}
            >
                {/* Text Content */}
                <div className="flex gap-4 flex-col max-w-[820px] w-full text-center md:text-left">
                    <h2
                        className={`font-bold text-[#115625] text-center md:text-right leading-[120%] ${titleSize === "large"
                            ? "text-[clamp(2rem,4vw,3.5rem)]"
                            : "text-[clamp(1rem,2vw,1.5rem)]"
                            }`}
                    >
                        {title}
                    </h2>
                    <p className="text-[clamp(1rem,1.5vw,1.25rem)] text-center md:text-right leading-[150%] text-[#115625]">
                        {body}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-[600px]">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3"
                        >
                            <div className="text-4xl text-[#115625]">{feature.icon}</div>
                            <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold text-[#115625] leading-snug">
                                {feature.title}
                            </h3>
                            <p className="text-[clamp(1rem,1.25vw,1rem)] text-[#115625] leading-relaxed">
                                {feature.body}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
