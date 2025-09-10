import React from 'react'
import Navbar from './Navbar'

const HeroComponent = () => {
    return (
        <section className="w-full relative h-screen flex flex-col justify-center items-center bg-gradient-to-b hero-bg">
            <Navbar />

            <div className="px-4 md:px-8">
                <div className="py-6 bg-black/50 inline-flex flex-col justify-center items-center gap-4 rounded-lg">
                    {/* Title */}
                    <div className="max-w-[1646px] p-6 text-center">                        
                        <br />
                        <span className="text-green-400 text-3xl sm:text-4xl md:text-5xl font-black main-font leading-tight">
                           {"2025 "}
                        </span>

                        <span className="text-white text-2xl sm:text-3xl md:text-5xl font-black  main-font leading-tight">
                            BGF FCT Draughts Competition
                            <br className="hidden md:block" /> & EOY GALA
                        </span>
                    </div>
                    {/* Subtitle */}
                    <div className="text-center text-white text-base sm:text-lg md:text-xl font-['SF_Pro'] main-font  leading-snug">
                        Saturday, 6th December – Sunday, 7th December 2025
                    </div>
                    {/* Subtitle */}
                    <div className="text-center text-white text-base sm:text-lg md:text-xl font-bold font-['SF_Pro'] main-font  leading-snug">
                        Where Strategy Meets Family, We Crown Our Champions.
                    </div>
                </div>

            </div>
            <div className="bg">
                <p className='text-white bg-[#115625] text-[15px] text-center leading-[150%] py-[18px]  mt-5 px-[93px]'>Official Event catalogue</p>
            </div>
        </section>

    )
}

export default HeroComponent