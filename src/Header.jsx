import { IoLocationSharp, IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaUser, FaSearch, FaShoppingCart, FaAngleDown } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="header-main">
      <div className="container">
        <div className="header-top">
          <div className="header-top-start">
            <div className="item">
              <div className="icon-blog">
                <IoLocationSharp />
              </div>
              <div className="text-blog">
                <span>location</span>
              </div>
            </div>
            <div className="item">
              <div className="icon-blog">
                <MdEmail />
              </div>
              <div className="text-blog">
                <span>emain</span>
              </div>
            </div>
            <div className="item">
              <div className="icon-blog">
                <IoCall />
              </div>
              <div className="text-blog">
                <span>contact</span>
              </div>
            </div>
          </div>
          <div className="header-top-middle">
            <div className="logo">
              <Link to="#">
                <img src="assets/image/logo.png" alt="" />
              </Link>
            </div>
          </div>
          <div className="header-top-end">
            <div className="item">
              <div className="icon-blog">
                <FaUser />
              </div>
              <div className="text-blog">
                <span>My Account</span>
              </div>
            </div>
            <div className="item">
              <div className="icon-blog">
                <FaSearch />
              </div>
              <div className="text-blog">
                <span>search</span>
              </div>
            </div>
            <div className="item">
              <div className="icon-blog">
                <FaShoppingCart />
              </div>
              <div className="text-blog">
                <span>cart</span>
              </div>
            </div>
          </div>
        </div>
        <div className="header-bottom">
          <div className="header-content-main-menu">
            <ul className="main-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/shop">
                  Shop <FaAngleDown className="rotate-icon" />
                </Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="#">
                      Fashion <FaAngleDown className="angle-icon" />
                    </Link>
                    <ul className="peta-menu">
                      <li>
                        <Link to="#">Men</Link>
                      </li>
                      <li>
                        <Link to="#">Women</Link>
                      </li>
                      <li>
                        <Link to="#">Kids</Link>
                      </li>
                      <li>
                        <Link to="#">Accessories</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="#">
                      Jewellery <FaAngleDown className="angle-icon" />
                    </Link>
                    <ul className="peta-menu">
                      <li>
                        <Link to="#">Ring</Link>
                      </li>
                      <li>
                        <Link to="#">Bracelets</Link>
                      </li>
                      <li>
                        <Link to="#">Necklaces</Link>
                      </li>
                      <li>
                        <Link to="#">Wedding Bands</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="#">
                      Furniture <FaAngleDown className="angle-icon" />
                    </Link>
                    <ul className="peta-menu">
                      <li>
                        <Link to="#">Living Room</Link>
                      </li>
                      <li>
                        <Link to="#">Kitchen</Link>
                      </li>
                      <li>
                        <Link to="#">Office</Link>
                      </li>
                      <li>
                        <Link to="#">Home Decor</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="#">
                      AutoParts <FaAngleDown className="angle-icon" />
                    </Link>
                    <ul className="peta-menu">
                      <li>
                        <Link to="#">Engine Parts</Link>
                      </li>
                      <li>
                        <Link to="#">Exhaust Parts</Link>
                      </li>
                      <li>
                        <Link to="#">Brake Parts</Link>
                      </li>
                      <li>
                        <Link to="#">Body Parts</Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">
                  Furniture <FaAngleDown className="rotate-icon" />
                </Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="#">Living Room</Link>
                  </li>
                  <li>
                    <Link to="#">kitchen</Link>
                  </li>
                  <li>
                    <Link to="#">office</Link>
                  </li>
                  <li>
                    <Link to="#">Home decor</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">
                  Electronics <FaAngleDown className="rotate-icon" />
                </Link>
                <ul className="sub-menu">
                  <li>
                    <Link to="#">
                      Mobiles <FaAngleDown className="angle-icon" />
                    </Link>
                    <ul className="peta-menu">
                      <li>
                        <Link to="#">Apple</Link>
                      </li>
                      <li>
                        <Link to="#">BlackBerry</Link>
                      </li>
                      <li>
                        <Link to="#">OnePlus</Link>
                      </li>
                      <li>
                        <Link to="#">Sony</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="#">
                      Camera <FaAngleDown className="angle-icon" />
                    </Link>
                    <ul className="peta-menu">
                      <li>
                        <Link to="#">Lenses</Link>
                      </li>
                      <li>
                        <Link to="#">DSLR</Link>
                      </li>
                      <li>
                        <Link to="#">Tripods</Link>
                      </li>
                      <li>
                        <Link to="#">Accessories</Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="#">Sale</Link>
              </li>
              <li>
                <Link to="/contact_us">Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
};
export default Header;
