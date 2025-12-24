import { Link } from "react-router-dom";

const Category = (q) => {
  return (
    <>
      <div className="category-inner-main">
        <div className="category-item">
          <div className="category-img">
            <img src={q.img} alt="" />
            <Link to="#" className="text-content">
              <span>{q.item}</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
export default Category;

//   <div className="category-inner-main">
//         <div className="category-item">
//           <div className="category-img">
//             <img src={q.img} alt="" />
//             <div className="text-content">{q.item}</div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
