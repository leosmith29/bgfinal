import React from 'react'

const TotalPrize = () => {
    return (
        <section className='mt-20 w-full flex-wrap flex justify-center items-center px-4 md:px-8 '>

            <div className='max-w-[1204px] w-full flex items-center m-auto justify-between flex-col md:flex-row gap-10 md:gap-0 '>
                <div className='max-w-[377px] w-full px-2 md:px-10 flex flex-col justify-center items-center '>
                    <h3 className='text-[clamp(1.25rem,2.5vw,2.25rem)]   leading-[90%]'> Saturday, 6th December – Sunday, 7th December 2025</h3>


                </div>
                <div className='w-full flex  flex-col justify-center items-center gap-10 md:gap-20 '>
                    <div className="flex justify-center items-center flex-col ">
                        <h5 className='text-[20px] text-center leading-[150%]'>Total Prize Pool</h5>
                        <h3 className='text-[40px] text-center leading-[150%] tracking-[-0.144] font-black text-[#FB0]'>₦625,000</h3>
                    </div>
                    <div className="champion flex flex-col justify-between min-h-[400px]">
                        <div className="flex flex-col gap-10 items-center text-[] text-white">
                            <h1>Champion</h1>
                            <p className=''>Place</p>
                        </div>
                        <div>
                            <h3>
                                ₦350,000
                            </h3>
                        </div>
                    </div>
                </div>
                <div className='max-w-[377px] w-full flex flex-col justify-center items-center '>
                    <h3 className='text-[clamp(1.25rem,3vw,2.25rem)]  text-end  leading-[90%]'>Ladi Kwali Conference Centre, Sheraton Hotel, Abuja, FCT, Nigeria</h3>


                </div>
            </div>
        </section >
    )
}

export default TotalPrize