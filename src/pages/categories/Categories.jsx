import { Link } from "react-router-dom";
import { DATA } from "../../data/data";
import "./Categories.css";

const Categories = () => {
  return (
    <div className="categories">
      <ul className="categories__links">
        {DATA.products.categories_name.map((item) => {
          return (
            <li key={item}>
              <Link className="categories--category" to={`/${item}`}>
                {item}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Categories;
