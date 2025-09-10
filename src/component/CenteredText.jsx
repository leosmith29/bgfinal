import React from 'react'

const CenteredText = () => {
    return (
        <section className="w-full  flex justify-center items-center my-20 px-4">
            <div className='max-w-[461px] flex flex-col gap-4 text-center'>

                <h1 className='md:text-4xl text-[#115625] leading-[90%] tracking-tight font-light'>
                    -Board Game Family Motto-
                </h1>
                <p className='text-[24px] leading-[128%]'>
                    The Enduring Legacy of Draughts More Than a Game
                </p>
            </div>
        </section>
    )
}

export default CenteredText