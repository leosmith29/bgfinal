import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
const AdvertComponent = () => {
    return (
        <section>
            <div className='container'>
                <div className='bg-[#18943C] text-white flex items-center justify-center min-h-[382px] mb-8'>
                    <h1 className='underline text-4xl'>
                        <a href="https://wa.me/2348123456789">  Click Link to Place Advert Here</a>
                    </h1>
                </div>
                <EnhancedSwiper />
            </div>

        </section>
    )
}

export default AdvertComponent



const EnhancedSwiper = ({
    slides = [],
    spaceBetween = 30,
    autoplay = true,
    autoplayDelay = 3000,
    navigation = true,
    pagination = true,
    scrollbar = false,
    loop = true,
    className = "",
    slideClassName = "",
    breakpoints = {
        320: {
            slidesPerView: 1,
            spaceBetween: 20
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30
        }
    }
}) => {
    // Default slides if none provided
    const defaultSlides = [
        {
            id: 1,
            content: "Advertisement Slot 1",
            backgroundColor: "#18943C",
            textColor: "white"
        },
        {
            id: 2,
            content: "Advertisement Slot 2",
            backgroundColor: "#137931",
            textColor: "white"
        },
        {
            id: 3,
            content: "Advertisement Slot 3",
            backgroundColor: "#0F5E24",
            textColor: "white"
        },
        {
            id: 4,
            content: "Advertisement Slot 4",
            backgroundColor: "#18943C",
            textColor: "white"
        },
        {
            id: 5,
            content: "Advertisement Slot 5",
            backgroundColor: "#137931",
            textColor: "white"
        }
    ];

    const slidesToRender = slides.length > 0 ? slides : defaultSlides;

    return (
        <div className={`w-full ${className}`}>
            <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                spaceBetween={spaceBetween}
                navigation={navigation}
                pagination={pagination ? { clickable: true } : false}
                scrollbar={scrollbar ? { draggable: true } : false}
                loop={loop}
                autoplay={autoplay ? {
                    delay: autoplayDelay,
                    disableOnInteraction: false,
                } : false}
                breakpoints={breakpoints}
                onSwiper={(swiper) => console.log(swiper)}
                onSlideChange={() => console.log('slide change')}
                className="w-full h-full"
            >
                {slidesToRender.map((slide, index) => (
                    <SwiperSlide key={slide.id || index}>
                        <div
                            className={`w-full h-[300px] md:h-[350px] lg:h-[382px] flex justify-center items-center ${slideClassName}`}
                            style={{
                                backgroundColor: slide.backgroundColor || '#18943C',
                                color: slide.textColor || 'white'
                            }}
                        >
                            {slide.image ? (
                                <div className="w-full h-full relative">
                                    <img
                                        src={slide.image}
                                        alt={slide.alt || slide.content}
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                    {slide.content && (
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg">
                                            <h2 className="text-white text-xl md:text-2xl font-bold text-center px-4">
                                                {slide.content}
                                            </h2>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center px-4">
                                    <h2 className="text-lg md:text-xl lg:text-2xl font-bold">
                                        {slide.content || "Place Advert Here"}
                                    </h2>
                                    {slide.description && (
                                        <p className="mt-2 text-sm md:text-base opacity-90">
                                            {slide.description}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
