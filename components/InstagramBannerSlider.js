
"use client";

import { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";

const InstagramBannerSlider = () => {
  const swiperRef = useRef(null);

  const images = [
    "03.webp",
    "24.webp",
    "02.webp",
    "vibe-5.webp",
    "01.webp",
    "04.webp",
     "34.webp",
    "15.webp",
    "18.webp",
    "13.webp",
    "vibe-12.webp",
    "03.webp",
    "04.webp",
    "vibe-13.webp",
    "05.webp",
    "07.webp",
    "vibe-16.webp",
    "33.webp",
    "10.webp",
    "09.webp",
    "vibe-21.webp",
    "12.webp",
    "25.webp",
    "vibe-22.webp",
    "26.webp",
    "27.webp",
    "28.webp",
    "30.webp",
    "31.webp",
    "32.webp",
  ];

  return (
    <div className="instagram-banner fix">
      <div className="instagram-slider-wrapper">

        {/* Previous Button */}
        <button
          className="instagram-prev"
          type="button"
          aria-label="Previous"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <i className="far fa-long-arrow-left" />
        </button>

        <Swiper
          className="instagram-banner-slider"
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={3}
          spaceBetween={25}
          loop={true}
          speed={800}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 15,
            },
            576: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            992: {
              slidesPerView: 3,
              spaceBetween: 25,
            },
          }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="instagram-banner-items">
                <div className="banner-image">
                  <img
                    src={`/assets/img/gallery/${image}`}
                    alt={`Food ${index + 1}`}
                  />

                  <Link
                    href={`/assets/img/gallery/${image}`}
                    className="icon img-popup"
                  >
                    <i className="far fa-search" />
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Next Button */}
        <button
          className="instagram-next"
          type="button"
          aria-label="Next"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <i className="far fa-long-arrow-right" />
        </button>

      </div>
    </div>
  );
};

export default InstagramBannerSlider;
