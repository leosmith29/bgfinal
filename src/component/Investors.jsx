import React from "react";
import Marquee from "react-fast-marquee";

import sponsor from "../assets/imgs/sponsor.jpg";
import sponsor2 from "../assets/imgs/sponsor2.jpg";
import sponsor3 from "../assets/imgs/sponsor3.jpg";
import sponsor4 from "../assets/imgs/sponsor4.jpg";

const Investors = () => {
    const sponsors = [sponsor, sponsor2, sponsor3, sponsor4];

    return (
        <div className="w-full bg-[#115625] py-6 mb-20 mt-20">
            <Marquee
                pauseOnHover
                gradient={false}
                speed={50}
                className="flex items-center"
            >
                {sponsors.map((img, i) => (
                    <div key={i} className="mx-6 flex items-center justify-center">
                        <img
                            src={img}
                            alt={`Sponsor ${i + 1}`}
                            className="h-12 md:h-16 lg:h-20 object-contain"
                        />
                    </div>
                ))}
            </Marquee>
        </div>
    );
};

export default Investors;
