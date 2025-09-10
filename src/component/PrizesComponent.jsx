// import thirdImg from '../assets/imgs/third-img.jpg'

const PrizesComponent = () => {
    return (
        <section className="w-full flex justify-center items-center my-20 px-4">
            {/* Scale wrapper for responsiveness */}
            <div className="flex w-full justify-center items-end gap-3 sm:gap-4 md:gap-6 lg:gap-8 
                      transform scale-90 sm:scale-100">

                {/* Left Runner-up */}
                <div className="champion runnerup overflow-hidden w-[30%] sm:w-[25%] aspect-[143/222] rounded-lg scale-75">
                    <div className="flex flex-col gap-6 sm:gap-10 items-center text-white h-full justify-between py-6">
                        <div>
                            <h1>Runner Up</h1>
                            <p>Place</p>
                        </div>
                        <h3>₦150,000</h3>
                    </div>
                </div>

                {/* Champion */}
                <div className="champion overflow-hidden w-[40%] sm:w-[35%] aspect-[190/300] rounded-lg">
                    <div className="flex flex-col gap-6 sm:gap-10 items-center text-white h-full justify-between py-6">
                        <div>
                            <h1>Champion</h1>
                            <p>Place</p>
                        </div>
                        <h3 className="text-[#FFBB00]">₦350,000</h3>
                    </div>
                </div>

                {/* Right Runner-up */}
                <div className="champion runnerup overflow-hidden w-[30%] sm:w-[25%] aspect-[143/222] rounded-lg scale-75">
                    <div className="flex flex-col gap-6 sm:gap-10 items-center text-white h-full justify-between py-6">
                        <div>
                            <h1>Runner Up</h1>
                            <p>Place</p>
                        </div>
                        <h3>₦150,000</h3>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default PrizesComponent
