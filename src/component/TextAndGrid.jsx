import React from 'react'
import RightAligned from './RightAligned'
import cup from "../assets/imgs/cupgrid.jpg"
import img1 from "../assets/imgs/gallery3.jpg"
import img2 from "../assets/imgs/gallery6.jpg"
import img4 from "../assets/imgs/gallery5.jpg"
const TextAndGrid = () => {
    return (
        <div>
            <div>
                <RightAligned />
                <div className='mt-10 md:mt-20'>
                    {/* Grid Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 grid-rows-2 gap-6 md:gap-2 px-4 md:px-8 py-10 md:py-16 container m-auto md:max-h-[515px]">
                        <div className='col-span-2 row-span-2'>
                            <img src={cup} alt="" className='w-full object-cover h-full' />
                        </div>
                        <div className='col-span-1 row-span-2'>
                            <img src={img1} alt="" className='w-full object-cover h-full' />
                        </div>
                        <div className='col-span-2 flex flex-col row-span-2 gap-2'>
                            <div className='h-1/2 overflow-hidden'>

                                <img src={img2} alt="" className='w-full object-cover ' />
                            </div>
                            <div className='h-1/2 overflow-hidden'>

                                <img src={img4} alt="" className='w-full object-cover ' />
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TextAndGrid