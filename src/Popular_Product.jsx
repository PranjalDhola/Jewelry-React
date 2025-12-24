import { Link } from "react-router-dom";

const Popular_Product = (q) => {
    return (
        <>
            <div className="product-inner" style={{ width: q.width }}>
                <div className="product-item">
                    <div className="product_img">
                        <img src={q.img} alt="" />
                        <Link to="#">
                            <div className="product_flag">
                                <div className={`${q.onsaleclass}`}>{q.asale}</div>
                                <div className="flag_new">new</div>
                            </div>
                        </Link>
                        <div className="hidden_quick_view">
                            <Link to="#">quick view</Link>
                        </div>
                    </div>
                    <div className="text-content">
                        <Link to="#">{q.intro}</Link>
                        <span>{q.price}</span>
                    </div>
                    <Link to="#" className="action-btn">ADD TO CART</Link>
                </div>
            </div>
        </>
    )
}
export default Popular_Product;