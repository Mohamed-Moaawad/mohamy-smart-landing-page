'use client'
import Image from 'next/image';
import './Header.css';
import { useState } from 'react';
import MenuButton from '../ui/menuButton/MenuButton';
import { IoArrowBackOutline } from "react-icons/io5";
import logo from '../../../public/images/logo.png'


const Header = () => {
    const [openNav, setOpenNav] = useState<boolean>(false);
    return (
        <header className={`px-14 md:px-32  ${openNav && 'show-arrow'}`}>
            <div className="logo">
                <Image src={logo} alt='logo' />
            </div>

            <nav className={`${openNav && 'open-nav'}`}>
                <ul>
                    <li>
                        <a href="#hero-section">الصفحة الرئيسية</a>
                    </li>
                    <li>
                        <a href="#features-section">المميزات</a>
                    </li>
                    <li>
                        <a href="#who-we-are-section">من نحن</a>
                    </li>
                    <li>
                        <a href="#how-to-use-section">طريقة الاستخدام</a>
                    </li>
                    <li>
                        <a href="#pricing-plans">الباقات</a>
                    </li>
                    <li>
                        <a href="#testimonials-section">اراء العملاء</a>
                    </li>
                    <li>
                        <a href="#contact-section">تواصل معانا</a>
                    </li>
                </ul>
            </nav>

            <div className='flex items-center gap-8'>
                <div className="menu-button-box">
                    <MenuButton openNav={openNav} setOpenNav={setOpenNav} />
                </div>

                <button className='main-btn'>
                    سجل الان
                    <IoArrowBackOutline />
                </button>
            </div>
        </header>
    );
};

export default Header;