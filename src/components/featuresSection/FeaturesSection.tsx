'use client';
import './FeaturesSection.css';
import Image from 'next/image';

import Container from '../ui/Container';
import HeadTitle from '../headTitle/HeadTitle';

import folder_ from '../../../public/images/folder_.png';
import people_1 from '../../../public/images/people_1.png';
import brain_ from '../../../public/images/brain_.png';
import legal_document_ from '../../../public/images/legal-document_.png';
import shield_ from '../../../public/images/shield_.png';
import barometer_ from '../../../public/images/barometer_.png';


// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import required modules
import { Pagination } from 'swiper/modules';


const FeaturesSection = () => {
    const features = [
        { title: "إدارة القضايا", desc: "نظم جميع قضاياك بطريقة ذكية ومتقدمة", icon: folder_ },
        { title: "إدارة الموكلين", desc: "احفظ سجلات شاملة لجميع عملائك", icon: people_1 },
        { title: "مساعد ذكي", desc: "استشارات قانونية فورية بالذكاء الاصطناعي", icon: brain_ },
        { title: "صيغ قانونية", desc: "توليد المستندات القانونية تلقائيًا", icon: legal_document_ },
        { title: "حماية البيانات", desc: "تشفير عالي المستوى لجميع معلوماتك", icon: shield_ },
        { title: "سرعة عالية", desc: "أداء فائق وسريع في الاستجابة", icon: barometer_ },
    ];
    return (
        <section id='features-section' className='features-section py-40'>
            <Container>
                <HeadTitle
                    title='مميزات'
                    span='المحاكي الذكي'
                    desc='كل ما تحتاجه لإدارة مكتبك القانوني بكفاءة عالية'
                    position='center'
                />
                <div className="w-full mt-32">
                    <div className="hidden lg:flex flex-wrap">
                        {features.map((feature) => (
                            <div key={feature.title} className="w-4/12 px-2 mb-8 flex justify-center ">
                                <div className="feature-card">
                                    <div className="img">
                                        <Image src={feature.icon} alt='image icon' />
                                    </div>
                                    <h4>{feature.title}</h4>
                                    <p>{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex lg:hidden">
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={30}
                            pagination={{
                                clickable: true,
                            }}
                            breakpoints={{
                                0: {
                                    slidesPerView: 1, // موبايل صغير جدا
                                },
                                768: {
                                    slidesPerView: 2, // موبايل كبير / تابلت صغير
                                },
                                1024: {
                                    slidesPerView: 3, // شاشات كبيرة (ديسكتوب)
                                },
                            }}
                            modules={[Pagination]}
                            className="mySwiper"
                        >
                            {features.map((feature) => (
                                <SwiperSlide key={feature.title}>
                                    <div className="feature-card">
                                        <div className="img">
                                            <Image src={feature.icon} alt='image icon' />
                                        </div>
                                        <h4>{feature.title}</h4>
                                        <p>{feature.desc}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default FeaturesSection;