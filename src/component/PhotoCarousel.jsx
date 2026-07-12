import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { CAROUSEL_SLIDES } from "../data/ticketData";

const PhotoCarousel = ({
  slides = CAROUSEL_SLIDES,
  imgClassName = "w-full object-cover rounded-xl",
}) => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={20}
      slidesPerView={1}
      loop={true}
      pagination={{ clickable: true }}
      navigation
      autoplay={{ delay: 3000, disableOnInteraction: false }}
    >
      {slides.map((photo, index) => (
        <SwiperSlide key={index}>
          <div className="relative">
            <img src={photo.image} alt={photo.title} className={imgClassName} />
            <div className="overlay absolute bottom-0 left-0 right-0 rounded-b-xl">
              <h3 className="overlay-title">{photo.title}</h3>
              <p className="overlay-desc">{photo.description}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default PhotoCarousel;
