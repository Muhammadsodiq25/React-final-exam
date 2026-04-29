import "./Home.css";
import homeMain from "../../assets/home-main.webp";
import homeDiscounts from "../../assets/home-discounts.webp";
import { DATA } from "../../data/data";
import { CiHeart } from "react-icons/ci";
import { FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../store/favoriteSlice";

const Home = () => {                            
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);


  return (
    <div className="home">
      <main className="home__main">
        <img src={homeMain} alt="" />
      </main>

      <div className="home__recommended">
        <h3 className="home__recommended--title">Tavsiya etiladi</h3>
        <div className="home__recommended__cont">
          {DATA.products.recommended.map((pro) => {
            const isFavorite = favorites.some((item) => item.id === pro.id);

            return (
              <div key={pro.id} className="home__recommended__cart">
                <Link to={`#`} className="recommended__cart__img">
                  {isFavorite ? (
                    <FaHeart
                      className="recommended__cart--heart"
                      style={{ color: "red" }}
                      onClick={() => dispatch(toggleFavorite(pro))} 
                    />
                  ) : (
                    <CiHeart
                      className="recommended__cart--heart"
                      onClick={() => dispatch(toggleFavorite(pro))} 
                    />
                  )}
                  <img src={pro.img} alt="" />
                </Link>
                <div className="home__recommended__cart__text">
                  <h3 className="home__recommended__cart--price">
                    {pro.price} <span>{pro.priceSpan}</span>
                  </h3>
                  <p className="home__recommended__cart--title">{pro.title}</p>
                  <p className="home__recommended__cart--review">
                    <FaStar className="home__recommended__cart--star" />
                    {pro.review}
                  </p>
                  <Link to={`/product/${pro.id}`} className="cart__text-btn">Batafsil</Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="home__discounts">
        <img src={homeDiscounts} alt="" />
      </div>

      <div className="home__products">
        {DATA.products.categories.map((pro) => {
          const isFavorite = favorites.some((item) => item.id === pro.id); 

          return (
            <div key={pro.id} className="home__recommended__cart">
              <Link to={`#`} className="recommended__cart__img">
                {isFavorite ? (
                  <FaHeart
                    className="recommended__cart--heart"
                    style={{ color: "red" }}
                    onClick={() => dispatch(toggleFavorite(pro))} 
                  />
                ) : (
                  <CiHeart
                    className="recommended__cart--heart"
                    onClick={() => dispatch(toggleFavorite(pro))} 
                  />
                )}
                <img src={`${pro.imgUrl}`} alt="" />
              </Link>
              <div className="home__recommended__cart__text">
                <h3 className="home__recommended__cart--price">
                  {pro.price} <span>{pro.priceSpan}</span>
                </h3>
                <p className="home__recommended__cart--title">{pro.name}</p>
                <p className="home__recommended__cart--review">
                  <FaStar className="home__recommended__cart--star" />
                  {pro.rating}
                </p>
                <Link to={`/product/${pro.id}`} className="cart__text-btn">Batafsil</Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;