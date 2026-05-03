import "swiper/css"; // أساسي
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react"; // مكوّنات React
import Syria from "../ff/Syria.jpg";
import syria_Turkiye from "../ff/syria_Turkiye.jpg";
import sy_eg from "../ff/sy_eg.jpg";
import sy_ksa from "../ff/sy_ksa.jpg";
import './E2_Tickets.css';


import { Autoplay, Navigation, Pagination } from "swiper/modules"; // modules التي سنستخدمها


const photos =[
  { image: Syria, title: "Syria", description: "Description for Syria slide" },
  { image: syria_Turkiye, title: "syria_Turkiye", description: "Description for syria_Turkiye slide" },
  { image: sy_eg, title: "sy_eg", description: "Description for sy_eg slide" },
  { image: sy_ksa, title: "sy_ksa", description: "Description for sy_ksa slide" }
];

function E2_Tickets() {
  return ( 
  <div className="w-full max-w-xl mx-auto py-10">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]} // فعلنا 3 ميزات
        spaceBetween={20}              // مسافة بين الشرائح
        slidesPerView={1}              // شريحة واحدة مرئية
        loop={true}                    // تكرار متواصل
        pagination={{ clickable: true }} // نقاط قابلة للنقر
        navigation                     // أزرار التنقل (prev/next)
        autoplay={{ delay: 3000, disableOnInteraction: false }} // تشغيل آل
      >
      {photos.map((img, index) => (  //map هي اعادة تشكيل مصفوفة بالشروط الجديدة وهنا  بناءا على متغيرين  العنصر و ترقيم  له
        <SwiperSlide key={index}>
           <div className="relative">
              <img
                src={img.image}
                alt={img.title}
                className="w-full h-72 object-cover rounded-xl"
              />
              {/* Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-40 p-4 rounded-b-xl">
                <h3 className="text-white text-xl font-bold">{img.title}</h3>
                <p className="text">{img.description}</p>
              </div>
            </div>
        </SwiperSlide>
      ))}
    
      </Swiper>
    </div>
  );



/*<SwiperSlide>
        <img 
          src="/images/slide1.jpg" 
          alt="" 
          className="w-full h-72 object-cover rounded-xl"
        />
      </SwiperSlide>

      <SwiperSlide>
        <img 
          src="/images/slide2.jpg" 
          alt="" 
          className="w-full h-72 object-cover rounded-xl"
        />
      </SwiperSlide>

      <SwiperSlide>
        <img 
          src="/images/slide3.jpg" 
          alt="" 
          className="w-full h-72 object-cover rounded-xl"
        />
      </SwiperSlide>*/



  
}
export default E2_Tickets;

