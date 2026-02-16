'use client';
import './HeroSection.css';
import Image from 'next/image';
import Container from '../ui/Container';

import { Chip } from '@heroui/react';

import { IoArrowBackOutline } from 'react-icons/io5';

import dashboard from '../../../public/images/dashboard.png';

import { motion } from "framer-motion";

const HeroSection = () => {
    return (
        <section id='hero-section' className='hero-section py-40'>
            <span className='shadow'></span>
            <span className='shadow'></span>
            <Container>
                <div className="text-box">
                    <Chip className='py-4 px-8 bg-[#1B1B1B]' color="warning" variant="bordered">
                        سمارت محامي
                    </Chip>
                    <h1>
                        <span>المحاماة برؤية عصرية…</span>
                        والمستقبل تحت سيطرتك
                    </h1>
                    <p>منصة قانونية متكاملة تدعم المحامين والمكاتب القانونية بأحدث تقنيات الذكاء الاصطناعي، لإدارة القضايا والاستشارات بكفاءة واحترافية، كل ذلك في مكان واحد آمن وسهل الاستخدام</p>

                    <a>
                        <span>
                            سجل الان
                            <IoArrowBackOutline />
                        </span>
                    </a>
                </div>
            </Container>
            <div className="image-box">
                <motion.div className="frame"
                    initial={{ rotateX: -25, scale: 1 }}
                    whileHover={{ rotateX: 0, scale: 1.3 }}
                    transition={{ duration: .8 }}
                >
                    <Image src={dashboard} alt='dashboard' />
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;