import { Link } from "react-router-dom";

const Brand = () => {
    return (
        <div className="brand-main">
            <div className="container">
                <div className="brand-title">
                    <span>
                        Shop By
                        <i> Brand</i>
                    </span>
                </div>
                <div className="brand-inner-main" >
                    <div className="brand-child">
                        <Link to="#">
                            <img src="assets/image/28.png" alt="faf" />
                        </Link>
                    </div>
                    <div className="brand-child">
                        <Link to="#">
                            <img src="assets/image/29.png" alt="" />
                        </Link>
                    </div>
                    <div className="brand-child">
                        <Link to="#">
                            <img src="assets/image/30.png" alt="" />
                        </Link>
                    </div>
                    <div className="brand-child">
                        <Link to="#">
                            <img src="assets/image/31.png" alt="" />
                        </Link>
                    </div>
                    <div className="brand-child">
                        <Link to="#">
                            <img src="assets/image/32.png" alt="" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Brand;
