import React from 'react'

const Sponsorship = () => {
    return (
        <section className="px-4 md:px-8 lg:px-12">
            {/* Title */}
            <div>
                <h1 className="text-[clamp(2rem,6vw,4rem)] font-black text-[#137931] text-center">
                    Sponsorship
                </h1>
            </div>

            {/* Patron Box */}
            <div className=" sponsor w-full rounded-[20px] md:rounded-[30px] min-h-[280px] md:min-h-[382px] bg-[#18943C] my-10 md:my-16 flex flex-col items-center py-8 md:py-11 px-4 gap-5">
                <h2 className="text-[clamp(1.75rem,5vw,3rem)] font-bold text-white text-center">
                    Become a Patron
                </h2>
                <p className="  text-center max-w-[807px] text-white text-[clamp(1rem,2vw,1.25rem)] leading-relaxed tracking-tight">
                    Join our family as a patron and align your brand with intelligence, community,
                    and Nigerian culture. This is a premier opportunity to achieve significant brand
                    visibility and demonstrate your commitment to community development.
                </p>
                <button className="border border-white shadow shadow-black text-white text-[clamp(0.9rem,1.5vw,1rem)] px-6 py-3 md:w-[254px] md:h-[50px] rounded-lg hover:bg-white hover:text-[#18943C] transition cursor-pointer">
                    Join Now
                </button>
            </div>
            <SponsorshipTable />
        </section>
    )
}

export default Sponsorship



export const SponsorshipTable = () => {
    return (
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 my-10">
            {/* Table Section */}
            <div className="overflow-x-auto w-full lg:w-1/2">
                <table className="table-fixed w-full border border-[#5B5B5B] rounded-lg overflow-hidden">
                    {/* Table Header */}
                    <thead>
                        <tr>
                            <th className="w-1/3 border border-[#5B5B5B] p-4 text-center font-bold text-lg bg-[#115625] text-white">
                                Tier
                            </th>
                            <th className="w-1/3 border border-[#5B5B5B] p-4 text-center font-bold text-lg bg-[#115625] text-white">
                                Investment
                            </th>
                            <th className="w-1/3 border border-[#5B5B5B] p-4 text-center font-bold text-lg bg-[#115625] text-white">
                                Key Benefits
                            </th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="text-white text-[15px] leading-relaxed">
                        <tr className="bg-[#137931] hover:bg-[#0f6528] transition">
                            <td className="border border-[#5B5B5B] p-4 font-semibold">TITLE PATRON</td>
                            <td className="border border-[#5B5B5B] p-4">₦2,500,000</td>
                            <td className="border border-[#5B5B5B] p-4">
                                • Event Naming Rights: "[Your Brand] BGF Draughts Championship"<br />
                                • Lead branding on all marketing, media, and stage design<br />
                                • Keynote address at the Gala<br />
                                • 10 VIP all-access passes<br />
                                • Acknowledged as "Official Patron of BGF for 2026"
                            </td>
                        </tr>

                        <tr className="bg-[#18943C] hover:bg-[#137931] transition">
                            <td className="border border-[#5B5B5B] p-4 font-semibold">GOLD PATRON</td>
                            <td className="border border-[#5B5B5B] p-4">₦1,200,000</td>
                            <td className="border border-[#5B5B5B] p-4">
                                • Co-sponsorship branding<br />
                                • Premium logo placement on banners & website<br />
                                • Verbal recognition at ceremonies<br />
                                • 6 VIP all-access passes<br />
                                • Co-branding of the "Crown Crown" match
                            </td>
                        </tr>

                        <tr className="bg-[#137931] hover:bg-[#0f6528] transition">
                            <td className="border border-[#5B5B5B] p-4 font-semibold">SILVER PATRON</td>
                            <td className="border border-[#5B5B5B] p-4">₦600,000</td>
                            <td className="border border-[#5B5B5B] p-4">
                                • Logo placement on event banners & digital materials<br />
                                • 4 VIP all-access passes<br />
                                • Social media campaign feature
                            </td>
                        </tr>

                        <tr className="bg-[#18943C] hover:bg-[#137931] transition">
                            <td className="border border-[#5B5B5B] p-4 font-semibold">FAMILY SUPPORTER</td>
                            <td className="border border-[#5B5B5B] p-4">₦250,000 or In-Kind</td>
                            <td className="border border-[#5B5B5B] p-4">
                                • Logo on "Our Supporters" banner<br />
                                • 2 VIP Gala tickets<br />
                                • Ideal for providing services (drinks, printing) or for SMEs
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Why Partner Section */}
            <div className="w-full lg:w-1/2 h-full p-3 lg:sticky lg:top-20 self-start">
                <h2 className="text-[clamp(2rem,5vw,3rem)] text-[#137931] leading-[130%] mb-5">
                    Why Partner with BGF?
                </h2>

                <ul className="list-disc pl-5 space-y-3 text-[clamp(1rem,2vw,1.125rem)] leading-relaxed">
                    <li>
                        <strong>Connect with Community:</strong> Engage directly with a passionate, loyal, and diverse audience.
                    </li>
                    <li>
                        <strong>Showcase Your Brand:</strong> Benefit from extensive media coverage and on-site branding.
                    </li>
                    <li>
                        <strong>Champion Local Talent:</strong> Your support directly funds prize money and event quality, empowering local talent.
                    </li>
                </ul>
            </div>
        </div>
    )
}
