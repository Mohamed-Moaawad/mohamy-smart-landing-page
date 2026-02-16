import './PricingPlans.css';
import Container from '../ui/Container';
import HeadTitle from '../headTitle/HeadTitle';

import { GoCheckCircle } from "react-icons/go";

const PricingPlans = () => {
    return (
        <section id='pricing-plans' className='pricing-plans py-40'>
            <Container>
                <HeadTitle
                    title='خطط الأسعار'
                    desc='اختر الخطة التي تناسب احتياجاتك القانونية'
                    position='center'
                />
                <div className="flex flex-wrap mt-32">
                    <div className="w-full md:w-6/12 lg:w-4/12 plan">
                        <div className="plan-card">
                            <div className="head">
                                <h3>299 <sub> ج.م شهريا</sub></h3>
                                <span>الباقة الأساسية</span>
                            </div>
                            <a href="#">اختر الخطة</a>
                            <ul>
                                <li>
                                    <GoCheckCircle />
                                    إدارة حتى 50 قضية
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    مساعد ذكي أساسي
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    دعم فني عبر البريد
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    تقارير أساسية
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full md:w-6/12 lg:w-4/12 plan">
                        <div className="plan-card">
                            <div className="head">
                                <h3>599 <sub> ج.م شهريا</sub></h3>
                                <span>الباقة المتقدمة</span>
                            </div>
                            <a href="#">اختر الخطة</a>
                            <ul>
                                <li>
                                    <GoCheckCircle />
                                    إدارة قضايا غير محدودة
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    مساعد ذكي متقدم
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    دعم فني على مدار الساعة
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    تقارير أساسية وتقارير تحليلية متقدمة
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    تكامل مع المحاكم
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    صيغ قانونية متخصصة
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full md:w-6/12 lg:w-4/12 plan">
                        <div className="plan-card">
                            <div className="head">
                                <h3>1299 <sub> ج.م شهريا</sub></h3>
                                <span>الباقة الاحترافية</span>
                            </div>
                            <a href="#">اختر الخطة</a>
                            <ul>
                                <li>
                                    <GoCheckCircle />
                                    إدارة حتى 50 قضية
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    مساعد ذكي أساسي
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    دعم فني عبر البريد
                                </li>
                                <li>
                                    <GoCheckCircle />
                                    تقارير أساسية
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default PricingPlans