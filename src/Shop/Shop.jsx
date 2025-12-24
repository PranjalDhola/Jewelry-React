import Featured_Product from "../Featured_Product";
import { IoGrid, IoListSharp } from "react-icons/io5";

const Shop = () => {
  return (
    <>
      <div className="scroll-top">
        <a href="#" title="scroll-topwee" className="slider-top">
          <span>
            <i className="fa fa-chevron-up" aria-hidden="true"></i>
          </span>
        </a>
      </div>

      {/* start body section  */} 
      <div className="outer-section">
        <div className="container">
          <div className="inner-section">
            <div className="item1-section">
              <div className="first-select">
                <div className="home-shop-fashion">
                  <p className="fashioon">
                    <a href="/">Home</a> / <a href="/shop">Shop</a>
                  </p>
                  <ul className="sub-account">
                    <li className="fashion">Fashion</li>
                    <li>
                      <ul className="category-sub-menu">
                        <li>
                          <a href="#">Men</a>
                        </li>
                        <li>
                          <a href="#">Women</a>
                        </li>
                        <li>
                          <a href="#"> Kids</a>
                        </li>
                        <li>
                          <a href="#"> Accessiores</a>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
                <div className="second-select">
                  <ul className="category">
                    <li className="fashion">Filter By</li>
                    <ul>
                      <li>
                        <div className="cate">
                          <span>Categories</span>
                          <i className="fa-solid fa-chevron-down"></i>
                        </div>
                        <ul className="home">
                          <li>
                            <input type="checkbox" />
                            <a href="#">Home Decor(16)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Kitchen(16)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Living Room(16)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Office(16)</a>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <div className="corn">
                          <span>Brand</span>
                          <i className="fa-solid fa-chevron-down"></i>
                        </div>
                        <ul className="Corner">
                          <li>
                            <input type="checkbox" />
                            <a href="#">Graphic Corner(2)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Graphic Corner(3)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Studio Design(3)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Graphic Corner(3)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Graphic Corner(1)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Studio Design(1)</a>
                          </li>
                          <li>
                            <input type="checkbox" />
                            <a href="#">Studio Design(3)</a>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <div className="pri">
                          <span>price</span>
                          <i className="fa-solid fa-chevron-down"></i>
                        </div>
                        <ul className="range">
                          <li>
                            <input type="range" />
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </ul>
                </div>
                <div className=" image-left-slide">
                  <a href="">
                    <img src="/assets/image/33.jpg" alt="abcd" />
                  </a>
                </div>
              </div>
            </div>
            <div className="item2-section">
              <div className="image-right-slide">
                <div className="image-right-slide-outer">
                  <a href="">
                    <img src="/assets/image/34.png" alt="" />
                  </a>
                  <div className="image-right-slide-text">
                    <span>Shop</span>
                    <p>
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                  </div>
                </div>
                <div className="image-icon">
                  <div className="image-sub-icon">
                    <div className="first-image-icon">
                      <span className="show-grid">
                        <IoGrid />
                      </span>
                      <span className="show-list">
                        <IoListSharp />
                      </span>
                    </div>
                    <div className="second-image-icon">
                      <span>There are 16 products.</span>
                    </div>
                    <div className="third-image-icon">
                      <span>Sort by:</span>
                      <select>
                        <option value="best-sellers">Best Sellers</option>
                        <option value="relevance">Relavance</option>
                        <option value="name-a-z">Name, A to Z</option>
                        <option value="name-z-a">Name, Z to A</option>
                        <option value="price-low-high">
                          Price, low to high
                        </option>
                        <option value="price-high-low">
                          Price, high to low
                        </option>
                      </select>
                    </div>
                  </div>
                </div>
                {/* start the form section */}
                <div className="outer-newproduct">
                  <div className="container">
                    <div className="inner-newproduct">
                      <div className="body-newproduct">
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                        <Featured_Product
                          width="33.33%"
                          img={"assets/image/14.jpg"}
                          onsaleclass={"flag_onsale"}
                          asale={"on sale!"}
                          intro={"perspiciatis unde"}
                          price={"£118.80"}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Shop;
