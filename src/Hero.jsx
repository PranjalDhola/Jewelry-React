import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <>
            <div className="main-banner">
                <div className="img-block">
                    <Link to="#"><img src="./assets/image/1.jpg" alt="main banner" /></Link>
                    <div className="text-content">
                        <div className="container">
                            <Link to="#"><strong className="condition">family jewelry</strong></Link>
                            <p>collection</p>
                            <Link to="#"><span className="desc-text">designer jewelry bracelets</span></Link>
                            <Link to="#" className="action-btn">Shop now</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Hero;