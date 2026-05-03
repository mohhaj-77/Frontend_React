import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./E2_Tickets.css";

import Syria from "../ff/Syria.webp";
import syria_Turkiye from "../ff/syria_Turkiye.jpg";
import sy_eg from "../ff/sy_eg.jpg";
import sy_ksa from "../ff/sy_ksa.jpg";

const photos =[
  { image: Syria, title: "Syria", description: "Description for Syria slide" },
  { image: syria_Turkiye, title: "syria_Turkiye", description: "Description for syria_Turkiye slide" },
  { image: sy_eg, title: "sy_eg", description: "Description for sy_eg slide" },
  { image: sy_ksa, title: "sy_ksa", description: "Description for sy_ksa slide" }
];

export default function E2_Tickets() {
  return (
    <div className="All">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 3000, disableOnInteraction: false }}
      >
        {photos.map((photo, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full object-cover rounded-xl"
              />
              <div className="overlay absolute bottom-0 left-0 right-0 rounded-b-xl">
                <h3 className="overlay-title">{photo.title}</h3>
                <p className="overlay-desc">{photo.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

 <div className="Sub_pl">
      <img src="https://media.istockphoto.com/id/2195720515/photo/burj-islam-beach-latakia.jpg?s=612x612&w=0&k=20&c=D5d6pooYcT26wV3UX-E2SIe4rBxpEGLRLpf2nrENUsc=" className="cover_img" alt="cover"/>   

   <div className="blur">
      <h2>Subscription part</h2>
       <h3>About me</h3>
   <p>I am a Software Engineer specialized in Artificial Intelligence (AI) with strong expertise in Java and a passion for ethical technology and human-centered innovation.

Throughout my journey, I have focused on creating solutions that combine technical excellence with meaningful impact, helping organizations grow while staying true to human values.

My interests in economics, psychology, and philosophy enrich my understanding of complex systems and human behavior, guiding thoughtful decisions and innovative approaches.

I actively contribute in collaborative, innovative environments, always seeking to learn, grow, and create meaningful impact. I welcome opportunities to partner with forward-thinking teams to deliver tangible results and drive positive change.</p>
</div>
    </div>


    </div>


   
















  );












}
