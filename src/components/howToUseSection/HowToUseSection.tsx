import './HowToUseSection.css';
import HeadTitle from '../headTitle/HeadTitle';
import Container from '../ui/Container';

import Image from 'next/image';
import vector from '../../../public/images/Vector.png';
import lawyer_1 from '../../../public/images/Lawyer_1.png';
import lawyer_2 from '../../../public/images/Lawyer_2.png';

const HowToUseSection = () => {
    return (
        <section id='how-to-use-section' className='how-to-use-section py-40'>
            <Container>
                <HeadTitle
                    title='كيف تستخدم'
                    span='المحامي الذكي'
                    position='center'
                />
                <div className="flex flex-wrap mt-32">

                    <div className="w-full md:w-5/12 ">
                        <ul>
                            <li>
                                <h5>سجّل حسابك</h5>
                                <p>ابدأ بالتسجيل السريع باستخدام بريدك الإلكتروني أو رقم هاتفك.</p>
                            </li>
                            <li>
                                <h5>سجّل حسابك</h5>
                                <p>حمّل العقد أو المستند القانوني بصيغة PDF أو Word.</p>
                            </li>
                            <li>
                                <h5>دع الذكاء الاصطناعي يحلل</h5>
                                <p>يتم تحليل المستند خلال ثوانٍ، واستخراج البنود المهمة والملاحظات.</p>
                            </li>
                            <li>
                                <h5>استعرض النتائج واحتفظ بها</h5>
                                <p>احصل على ملخص ذكي، واحفظه أو اطبعه مباشرة.</p>
                            </li>
                        </ul>
                    </div>

                    <div className="hidden md:block md:w-7/12 ">
                        <div className="images">
                            <Image className='vector' src={vector} alt='vector image' />
                            <div className="image">
                                <Image src={lawyer_1} alt='lawyer image' />
                            </div>
                            <div className="image">
                                <Image src={lawyer_2} alt='lawyer image' />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default HowToUseSection;