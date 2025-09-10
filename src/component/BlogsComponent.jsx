import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules'
import flag from '../assets/imgs/flag.jpg'

export const SwiperCard = ({
    image,
    title = "Default Title",
    description = "Default description text goes here...",
    readMoreText = "read more",
    onReadMore = () => { },
    className = "",
    imageClassName = "",
    titleClassName = "",
    descriptionClassName = "",
    readMoreClassName = "",
    showReadMore = true,
    aspectRatio = "aspect-[4/3]" // Default aspect ratio
}) => {
    return (
        <div className={`bg-white rounded-lg  duration-300 overflow-hidden ${className}`}>
            {/* Image Section */}
            <div className={`w-full ${aspectRatio} overflow-hidden ${imageClassName}`}>
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Content Section */}
            <div className="p-4 space-y-3">
                {/* Title */}
                <h3 className={`font-bold text-lg text-gray-900 line-clamp-2 ${titleClassName}`}>
                    {title}
                </h3>

                {/* Description */}
                <p className={`text-gray-600 text-sm leading-relaxed line-clamp-3 ${descriptionClassName}`}>
                    {description}
                </p>

                {/* Read More Link */}
                {showReadMore && (
                    <button
                        onClick={onReadMore}
                        className={`text-green-600 text-sm font-medium hover:text-green-700 hover:underline transition-colors duration-200 ${readMoreClassName}`}
                    >
                        {readMoreText}
                    </button>
                )}
            </div>
        </div>
    )
}



// Usage example with the Swiper component:

const NewsSwiper = () => {
    const newsData = [
        {
            id: 1,
            image: flag,
            title: "Nigeria Celebrates a milestone",
            description: "The slim & simple Maple Gaming Keyboard from Dev Byte comes with a sleek body and 7- Color RGB LED Back-lighting for smart functionality",
            link: "/news/nigeria-milestone"
        },
        {
            id: 2,
            image: flag,
            title: "New Technology Breakthrough",
            description: "Revolutionary advancement in gaming technology promises to change the industry forever with innovative features.",
            link: "/news/tech-breakthrough"
        },
        {
            id: 3,
            image: flag,
            title: "Gaming Industry Updates",
            description: "Latest trends and developments in the gaming world, featuring cutting-edge hardware and software innovations.",
            link: "/news/gaming-updates"
        }
    ];

    return (
        <div className="w-full py-8">
            <Swiper
                modules={[Navigation, Pagination, A11y, Autoplay]}
                spaceBetween={20}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000 }}
                breakpoints={{
                    320: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 }
                }}
                className="w-full"
            >
                {newsData.map((item) => (
                    <SwiperSlide key={item.id}>
                        <SwiperCard
                            image={item.image}
                            title={item.title}
                            description={item.description}
                            onReadMore={() => window.location.href = item.link}
                            className="h-full"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
export default NewsSwiper
// // Alternative usage with different styling
// <SwiperCard
//     image="/news-image.jpg"
//     title="Custom News Article"
//     description="This is a custom description for the news article..."
//     readMoreText="Learn More"
//     className="max-w-sm mx-auto"
//     titleClassName="text-xl text-blue-900"
//     descriptionClassName="text-gray-700"
//     readMoreClassName="text-blue-600 font-semibold"
//     aspectRatio="aspect-video"
//     onReadMore={() => console.log('Navigate to article')}
// />
