import Featured_Product from "./Featured_Product";
import Popular_Product from "./Popular_Product";
import Brand from "./Brand";
import Testimonial from "./Testimonial";
import Home_Images from "./Home_Images";
import Hero from "./Hero";
import Service from "./Service";
import Category from "./Category";

const Home = () => {
  return (
    <>
      <Hero />
      <Service />
      <div className="category-main">
        <div className="container">
          <div className="title">
            <span>shop by category</span>
          </div>
          <div className="category-block">
            <div className="category-inner">
              <Category img={"assets/image/5.jpg"} item={"Men"} />
              <Category img={"assets/image/6.jpg"} item={"Women"} />
              <Category img={"assets/image/7.jpg"} item={"Fashion"} />
              <Category img={"assets/image/8.jpg"} item={"Books"} />
              <Category img={"assets/image/9.jpg"} item={"Mobile"} />
            </div>
          </div>
        </div>
      </div>
      {/* Featured Collection Section */}
      <div className="product-block">
        <div className="container">
          <div className="title">
            <span>
              Featured <i>Collection</i>
            </span>
          </div>
          <div className="products-block">
            <div className="product-inner-main">
              <Featured_Product
                width="25%"
                img={"assets/image/14.jpg"}
                onsaleclass={"flag_onsale"}
                asale={"on sale!"}
                intro={"perspiciatis unde"}
                price={"£118.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/15.jpg"}
                intro={"omnis iste"}
                price={"£238.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/16.jpg"}
                onsaleclass={"flag_onsale"}
                asale={"on sale!"}
                intro={"accusantium dolore"}
                price={"£358.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/17.jpg"}
                intro={"rem aperiam"}
                price={"£298.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/18.jpg"}
                onsaleclass={"flag_onsale"}
                asale={"on sale!"}
                intro={"adipisci velit"}
                price={"£346.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/19.jpg"}
                intro={"numquam eius"}
                price={"£334.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/20.jpg"}
                intro={"modi tempora"}
                price={"£418.80"}
              />
              <Featured_Product
                width="25%"
                img={"assets/image/21.jpg"}
                onsaleclass={"flag_onsale"}
                asale={"on sale!"}
                intro={"dolore magnam"}
                price={"£478.80"}
              />
            </div>
          </div>
        </div>
      </div>
      <Home_Images />
      {/* Popular Product Section */}
      <div className="product-block">
        <div className="container">
          <div className="title">
            <span>
              Popular <i>Product</i>
            </span>
          </div>
          <div className="products-block">
            <div className="product-inner-main">
              <Popular_Product
                width="25%"
                img={"assets/image/23.jpg"}
                onsaleclass={"flag_onsale"}
                asale={"on sale!"}
                intro={"eius tempora"}
                price={"£454.80"}
              />
              <Popular_Product
                width="25%"
                img={"assets/image/24.jpg"}
                intro={"aperiam dolore"}
                price={"£466.80"}
              />
              <Popular_Product
                width="25%"
                img={"assets/image/25.jpg"}
                intro={"undeiste numquam"}
                price={"£478.80"}
              />
              <Popular_Product
                width="25%"
                img={"assets/image/26.jpg"}
                onsaleclass={"flag_onsale"}
                asale={"on sale!"}
                intro={"reprehenderit beatae"}
                price={"£418.80"}
              />
            </div>
          </div>
        </div>
      </div>
      <Testimonial />
      <Brand />
    </>
  );
};
export default Home;
