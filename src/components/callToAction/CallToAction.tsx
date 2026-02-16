import './CallToAction.css';
import Container from '../ui/Container';
import { IoArrowBack } from "react-icons/io5";


const CallToAction = () => {
    return (
        <section className='call-to-action py-40'>
            <Container>
                <div className="call-to-action-frame">
                    <h3>لا حدود لتحليلك وفهمك القانوني ابدأ رحلتك الذكية مع سمارت محامي.</h3>
                    <a href="#">
                        ابدا تجربتك المجانيه الان
                        <IoArrowBack />
                    </a>
                </div>
            </Container>
        </section>
    )
}

export default CallToAction