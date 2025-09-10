import logo from '../assets/imgs/BFG-logo.png';
import grid1 from '../assets/imgs/grid1.jpg';
import grid2 from '../assets/imgs/gallery4.jpg';
import grid3 from '../assets/imgs/grid4.png';

const KingClash = () => {
    return (
        <section className="w-full">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row w-full gap-3 min-h-[573px]">
                    {/* Left grid */}
                    <div className="grid grid-cols-2 flex-1 gap-3 auto-rows-fr">
                        <div className="overflow-hidden bg-green-200">
                            <img src={grid1} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="overflow-hidden bg-blue-200">
                            <img src={grid2} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="overflow-hidden flex justify-center items-center bg-[#115625] p-4">
                            <span className="text-white text-center text-xl md:text-3xl lg:text-4xl leading-snug">
                                Saturday, 6th December – Sunday, 7th December 2025
                            </span>
                        </div>
                        <div className="overflow-hidden bg-yellow-200">
                            <img src={grid3} alt="" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex flex-1 justify-center flex-col items-center gap-6 lg:gap-4 py-10 lg:py-20 px-6 bg-[#115625] text-center">
                        <img src={logo} alt="" className="w-24 md:w-32" />
                        <h1 className="text-white text-2xl md:text-4xl font-bold max-w-[280px] leading-tight">
                            Crown Crown King's Clash
                        </h1>
                        <p className="text-white text-base md:text-lg max-w-[500px] leading-relaxed">
                            The only way to win is to successfully crown one of your pieces on
                            the opponent's back rank. All other rules of capture apply, but the
                            game ends the instant a "king" is made. This format demands daring,
                            aggressive, and often sacrificial play, making it a thrilling
                            spectacle.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default KingClash;
