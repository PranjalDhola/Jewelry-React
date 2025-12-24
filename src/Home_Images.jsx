import { Link } from "react-router-dom";

const Home_Images = () => {
  return (
    <>
      <div className="home-image">
        <div className="container">
          <div className="content-main">
            <span>Exclusive offer -10% off this week</span>
            <strong>Jewelry Arrivals</strong>
            <Link to="#" className="action-btn">
              shop now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
export default Home_Images;
