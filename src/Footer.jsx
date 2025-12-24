import { FaCcVisa, FaCcPaypal, FaCcDiscover, FaCcMastercard, FaCcAmex, FaChevronUp, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (

        <div className="footer-main">
            <hr />
            <div className="container">
                {/* Footer inner-top start */}

                <div className="footer-inner-top">
                    <div className="footer-child">
                        <div className="footer-heading"><h3>contact us</h3></div>
                        <div className="add-item">
                            <div className="text">
                                <span>ADDRESS:</span>
                                <p>
                                    Etrend jewelry
                                    <br />
                                    196 street, arizona
                                    <br />
                                    85002
                                    <br />
                                    United kingdom
                                </p>
                            </div>
                        </div>
                        <div className="add-item">
                            <div className="text">
                                <span>EMAIL:</span>
                                <p>admin@domain.com</p>
                            </div>
                        </div>
                        <div className="add-item">
                            <div className="text">
                                <span>PHONE:</span>
                                <p>(123) 456 7890</p>
                            </div>
                        </div>
                    </div>
                    <div className="footer-child">
                        <div className="footer-heading"><h3>quick links</h3></div>
                        <ul>
                            <li><Link to="#">price drop</Link></li>
                            <li><Link to="#">new products</Link></li>
                            <li><Link to="#">best sales</Link></li>
                            <li><Link to="#">sitemap</Link></li>
                            <li><Link to="#">store</Link></li>
                        </ul>
                    </div>

                    <div className="footer-child">
                        <div className="footer-heading"><h3>My Account</h3></div>
                        <ul>
                            <li><Link to="#">delivery</Link></li>
                            <li><Link to="#">legal notice</Link></li>
                            <li><Link to="#">terms and conditions of use</Link></li>
                            <li><Link to="#">about us</Link></li>
                            <li><Link to="#">secure payment</Link></li>
                            <li><Link to="#">contact us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-child">
                        <div className="footer-heading"><h3>Newsletters</h3></div>
                        <p className="sub-info">Enter your email address for our
                            <br />
                            mailing list to keep yourself updated.
                        </p>
                        <div className="subscribe">
                            <input type="text" placeholder="Enter your email..." />
                        </div>
                        <input className="subscribe-submit" type="submit" value="Subscribe" />
                    </div>

                    <Link to="#" className="scrollTop" title="Scroll To Top">
                        <span><FaChevronUp /></span>
                    </Link>
                    <div className="whatsapp-chat">
                        <Link to="#" className="chat-btn">
                            <FaWhatsapp />
                        </Link>
                    </div>
                </div>
                {/* Footer inner-top end */}

                {/* Footer bottom start */}
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-bottom-inner">
                            <p className="copyright">
                                <Link to="#">
                                    © 2025 - Ecommerce software by PrestaShop™
                                </Link>
                            </p>
                            <div className="payment-social-block">
                                <ul className="payment-list">
                                    <li>
                                        <Link to="#">
                                            <FaCcVisa />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <FaCcPaypal />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <FaCcDiscover />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <FaCcAmex />

                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <FaCcMastercard />
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Footer;