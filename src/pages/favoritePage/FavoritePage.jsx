import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../store/favoriteSlice";
import { FaHeart, FaStar } from "react-icons/fa";
import "./FavoritesPage.css";

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  if (favorites.length === 0) {
    return <p className="favorites__empty">Hali sevimlilar yo'q</p>;
  }

  return (
    <div className="favoritesPage">
      <h2 className="favoritesPage__title">Sevimlilar ({favorites.length})</h2>
      <div className="favoritesPage__grid">
        {favorites.map((pro) => (
          <div key={pro.id} className="favoritesPage__cart">
            <div className="favoritesPage__img-wrapper">
              <img
                src={pro.imgUrl || pro.img}
                alt={pro.name || pro.title}
                className="favoritesPage__img"
              />
              <FaHeart
                className="favoritesPage__heart"
                style={{ color: "red" }}
                onClick={() => dispatch(toggleFavorite(pro))}
              />
            </div>

            <div className="favoritesPage__info">
              <p className="favoritesPage__price">
                {pro.price}
                {pro.priceSpan && (
                  <span className="favoritesPage__old-price">
                    {pro.priceSpan}
                  </span>
                )}
              </p>

              <p className="favoritesPage__name">{pro.name || pro.title}</p>

              {(pro.rating || pro.review) && (
                <p className="favoritesPage__rating">
                  <FaStar style={{ color: "#f5a623" }} />
                  {pro.rating || pro.review}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;
