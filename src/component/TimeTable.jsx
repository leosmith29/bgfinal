import React from 'react';

const TimeTable = () => {
    return (
        <section className="mt-20 mb-20">
            {/* Title */}
            <div>
                <h1 className="text-[clamp(2rem,6vw,4rem)] font-black text-[#137931] text-center">
                    Time Table
                </h1>
            </div>

            {/* Layout */}
            <div className="container">
                <div className="flex flex-col lg:flex-row w-full min-h-[573px] bg-[#115625] text-white  overflow-hidden mt-8">

                    {/* Left: Schedule */}
                    <div className="flex-1 p-6 md:p-10">
                        <div className="space-y-8">
                            {/* Day 1: The Gauntlet */}
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold mb-4 border-b border-white/40 pb-2">
                                    DAY 1: THE GAUNTLET
                                </h2>
                                <p className="text-lg md:text-xl mb-4 opacity-90">
                                    (Saturday, 6th December 2025)
                                </p>
                                <ul className="space-y-3 text-sm md:text-base leading-relaxed">
                                    <li><span className="font-semibold">08:00 AM - 09:30 AM:</span> Player Arrival, Check-in & Welcome Coffee</li>
                                    <li><span className="font-semibold">09:30 AM - 10:00 AM:</span> Opening Ceremony, Tournament Briefing & Bracket Draw</li>
                                    <li><span className="font-semibold">10:00 AM - 11:30 AM:</span> Round of 64</li>
                                    <li><span className="font-semibold">11:45 AM - 01:15 PM:</span> Round of 32</li>
                                    <li><span className="font-semibold">01:15 PM - 02:15 PM:</span> Lunch Break & Networking</li>
                                    <li><span className="font-semibold">02:15 PM - 03:45 PM:</span> Round of 16 (Sweet Sixteen)</li>
                                    <li><span className="font-semibold">04:00 PM - 05:30 PM:</span> The Quarter-Finals</li>
                                    <li><span className="font-semibold">05:30 PM:</span> Close of Day 1 & Announcement of Semi-Finalists</li>
                                </ul>
                            </div>


                        </div>
                    </div>

                    {/* Divider for desktop */}
                    <div className="hidden lg:block w-[1px] bg-white/30"></div>

                    {/* Right: Info */}
                    <div className="flex flex-1 justify-start flex-col  gap-6 lg:gap-8 py-10 px-6 ">
                        {/* Day 2: Champion's Day & Gala */}
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold mb-4 border-b border-white/40 pb-2">
                                DAY 2: CHAMPION'S DAY & GALA
                            </h2>
                            <p className="text-lg md:text-xl mb-4 opacity-90">
                                (Sunday, 7th December 2025)
                            </p>
                            <ul className="space-y-3 text-sm md:text-base leading-relaxed">
                                <li><span className="font-semibold">12:00 PM - 01:00 PM:</span> Guest & Player Arrival, Red Carpet</li>
                                <li><span className="font-semibold">01:00 PM - 02:30 PM:</span> The Semi-Finals (Played on main stage)</li>
                                <li><span className="font-semibold">02:30 PM - 03:00 PM:</span> Intermission & 3rd Place Match</li>
                                <li><span className="font-semibold">03:00 PM - 04:00 PM:</span> Exhibition Special: The "Crown Crown" King's Clash</li>
                                <li><span className="font-semibold">04:00 PM - 04:30 PM:</span> Pre-Final Analysis & Player Interviews</li>
                                <li><span className="font-semibold">04:30 PM - 06:30 PM:</span> THE GRAND FINAL</li>
                                <li><span className="font-semibold">06:30 PM - 07:30 PM:</span> Transition to Gala: Cocktails, Canapés & Live Music</li>
                                <li><span className="font-semibold">07:30 PM - 10:00 PM:</span> EOY Gala Dinner, Awards Ceremony & Celebration Party</li>
                                <li><span className="font-semibold">10:00 PM:</span> Closing Remarks & Toast to 2026</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TimeTable;