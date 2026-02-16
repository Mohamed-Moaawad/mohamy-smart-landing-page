'use client';
import './TestimonialsSection.css';
import Container from '../ui/Container';
import HeadTitle from '../headTitle/HeadTitle';

import { IoIosStar } from "react-icons/io";

import { User } from '@heroui/react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

const TestimonialsSection = () => {

    const testimonials = [
        {
            id: 1,
            name: "م. محمود حسن",
            role: "مدير مكتب قانوني",
            rating: 5,
            text: "بصفتي محامي ممارس منذ أكثر من عشر سنوات، تعاملت مع العديد من الأنظمة والمنصات القانونية، لكن تجربة المحامي الذكي كانت مختلفة تمامًا. المنصة سهلة الاستخدام بشكل مدهش."
        },
        {
            id: 2,
            name: "أ. سارة محمد",
            role: "محامية متدربة",
            rating: 3,
            text: "التطبيق ساعدني أوفر وقت كتير في البحث عن النصوص القانونية. بجد بيخلي الشغل أسرع وأسهل."
        },
        {
            id: 3,
            name: "د. أحمد عبد الله",
            role: "أستاذ قانون",
            rating: 4,
            text: "واجهة المستخدم بسيطة وعملية. محتاجين بس بعض الإضافات الصغيرة، لكن بشكل عام ممتاز."
        },
        {
            id: 4,
            name: "أ. ليلى محمود",
            role: "محامية شركات",
            rating: 5,
            text: "قدرت أتعامل مع قضايا معقدة بشكل أسرع بفضل الذكاء الاصطناعي في المنصة. بصراحة طفرة في المجال."
        },
        {
            id: 5,
            name: "م. كريم فؤاد",
            role: "مستشار قانوني",
            rating: 5,
            text: "الدعم الفني سريع جدًا ومتجاوب. حسيت إني مش لوحدي وأنا بستخدم النظام."
        },
        {
            id: 6,
            name: "أ. ندى يوسف",
            role: "محامية جنائية",
            rating: 4,
            text: "الخدمة قوية وساعدتني في تنظيم شغلي، خصوصًا مع ضغط القضايا. أتمنى بس تحسين السرعة أكتر."
        },
        {
            id: 7,
            name: "أ. محمد سعيد",
            role: "محامي عقود",
            rating: 5,
            text: "فكرة ذكية جدًا، خلتني أقدر أركز في شغلي بدل ما أضيع وقت في الأوراق والتفاصيل المتكررة."
        },
        {
            id: 8,
            name: "أ. ياسمين علي",
            role: "محامية أحوال شخصية",
            rating: 5,
            text: "منصة سهلة وبسيطة حتى للعملاء اللي معندهمش خلفية تقنية. فعلاً بتفرق في التعامل."
        }
    ];

    return (
        <section id='testimonials-section' className='testimonials-section py-40'>
            <Container>
                <HeadTitle
                    title='آراء عملائنا'
                    desc='تعرف على تجارب المحامين الذين يستخدمون منصتنا'
                    position='center'
                />

                <div className="flex mt-32">
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        pagination={{
                            clickable: true,
                        }}
                        loop={true}
                        speed={5000}
                        autoplay={{
                            delay: 0, // يخليه يمشي على طول من غير توقف
                            disableOnInteraction: false, // لو اليوزر لمس يفضل شغال بعدها
                            reverseDirection: true, // ✅ عكس الاتجاه
                        }}
                        breakpoints={{
                            320: {
                                slidesPerView: 1,
                                spaceBetween: 10,
                            },
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1000: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            1700: {
                                slidesPerView: 4,
                                spaceBetween: 30,
                            },
                        }}
                        modules={[Pagination, Autoplay]}
                        className="mySwiper"
                    >
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id} className='p-4'>
                                <div className="testimonial-card">

                                    <div className="flex flex-wrap justify-between">
                                        <User
                                            description={testimonial.role}
                                            name={testimonial.name}
                                            className='mb-4'
                                        />
                                        <div className="rating mb-4">
                                            <div className="stars">
                                                {Array.from({ length: testimonial.rating }, (_, idx) => (
                                                    <IoIosStar key={idx} />
                                                ))}
                                            </div>
                                            <span>{testimonial.rating}</span>
                                        </div>
                                    </div>

                                    <p>{testimonial.text}</p>

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className="flex">
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        pagination={{
                            clickable: true,
                        }}
                        loop={true}
                        speed={5000}
                        autoplay={{
                            delay: 0, // يخليه يمشي على طول من غير توقف
                            disableOnInteraction: false, // لو اليوزر لمس يفضل شغال بعدها
                            reverseDirection: false, // ✅ عكس الاتجاه
                        }}
                        breakpoints={{
                            320: {
                                slidesPerView: 1,
                                spaceBetween: 10,
                            },
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1000: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            1700: {
                                slidesPerView: 4,
                                spaceBetween: 30,
                            },
                        }}
                        modules={[Pagination, Autoplay]}
                        className="mySwiper"
                    >
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id} className='p-4'>
                                <div className="testimonial-card">

                                    <div className="flex flex-wrap justify-between">
                                        <User
                                            description={testimonial.role}
                                            name={testimonial.name}
                                            className='mb-4'
                                        />
                                        <div className="rating mb-4">
                                            <div className="stars">
                                                {Array.from({ length: testimonial.rating }, (_, idx) => (
                                                    <IoIosStar key={idx} />
                                                ))}
                                            </div>
                                            <span>{testimonial.rating}</span>
                                        </div>
                                    </div>

                                    <p>{testimonial.text}</p>

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </Container>
        </section>
    );
};

export default TestimonialsSection;