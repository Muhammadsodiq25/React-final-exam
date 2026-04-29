import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/cartSlice.js";
import { toggleFavorite } from "../../store/favoriteSlice.js";
import { DATA } from "../../data/data";
import { FaStar, FaRegHeart, FaHeart, FaShare } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { CiShop } from "react-icons/ci";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const allProducts = [...DATA.products.recommended, ...DATA.products.categories];
  const product = allProducts.find((item) => item.id === parseInt(id));

  if (!product) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Mahsulot topilmadi!</h2>;

  const isFavorite = favorites.some((item) => item.id === product.id);
  const imgUrl = product.img || product.imgUrl;
  const title = product.title || product.name;
  const rating = product.review || product.rating || "4.9 • 47 181 ko'rib chiqish";

  return (
    <div className="product-details-container">
      <div className="product-header">
        <div className="breadcrumbs">
          <Link to="/">Poyabzallar</Link> • <Link to="/">Erkaklar poyabzali</Link> • <Link to="/">Ishchi poyabzal</Link> • <span>{product.founder || "PROMISTRAL"}</span>
        </div>
        <div className="article-share">
          <span>Artikul: 2828828811</span>
          <span><FaShare /> Ulashish</span>
        </div>
      </div>

      <div className="product-content">
        <div className="product-left">
          <div className="image-gallery">
            <div className="thumbnails">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className={`thumbnail ${i === 1 ? 'active' : ''}`}>
                  <img src={imgUrl} alt="thumb" />
                </div>
              ))}
            </div>
            <div className="main-image">
              <span className="similarity-badge">O'xshashlari</span>
              <img src={imgUrl} alt={title} />
            </div>
          </div>
        </div>

        <div className="product-middle">
          <h1 className="product-title">{title}</h1>
          <div className="product-rating">
            <FaStar className="star-icon" /> {rating}
          </div>

          <div className="options-section">
            <p className="option-title">Rang: <span>qora / kulrang</span></p>
            <div className="color-thumbnails">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <div key={i} className={`color-thumb ${i === 2 ? 'active' : ''}`}>
                  <img src={imgUrl} alt="color" />
                </div>
              ))}
            </div>

            <div className="size-selector">
              <div className="size-header">
                <span>O'lchamni tanlang:</span>
                <a href="#">O'lchamlar jadvali</a>
              </div>
              <select className="size-dropdown">
                <option>{product.size || "42 RU / 42"}</option>
              </select>
            </div>

            <div className="fullness-badge">To'liqlik 10</div>
          </div>

          <div className="about-product">
            <div className="about-header">
              <h2>Tovar haqida</h2>
              <a href="#">Tavsifga o'ting &gt;</a>
            </div>
            <ul className="about-list">
              {product.about && product.about.length > 0 ? (
                product.about.map((item, idx) => (
                  <li key={idx}>
                    <span className="about-key">{item.name}</span>
                    <span className="about-value">{item.about}</span>
                  </li>
                ))
              ) : (
                <li>
                  <span className="about-key" style={{ fontStyle: 'italic', color: '#ccc' }}>Ma'lumot topilmadi</span>
                  <span className="about-value"></span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="product-right">
          <div className="action-card">
            <h2 className="price-display">{product.price}</h2>
            <div className="action-buttons">
              <button className="btn-add-to-cart" onClick={() => dispatch(addToCart(product))}>
                <span className="btn-main-text">Xarid savatiga</span>
                <span className="btn-sub-text">1-may kuni yetkazib beramiz</span>
              </button>
              <button className="btn-favorite" onClick={() => dispatch(toggleFavorite(product))}>
                {isFavorite ? <FaHeart color="red" /> : <FaRegHeart />}
              </button>
            </div>
            <button className="btn-buy-now">Hozir sotib oling</button>
          </div>

          <div className="delivery-card">
            <h3>Yetkazib berish va qaytarish</h3>
            <div className="delivery-item">
              <IoLocationOutline className="delivery-icon" />
              <div className="delivery-text">
                <p>Toshkent, O'zbekiston</p>
                <span>Ozon omboridan, Moskva viloyati</span>
              </div>
            </div>
            <div className="delivery-status">
              Sotuvda mavjud — <span className="stock-warning">3 dona qoldi!</span>
            </div>
            <div className="delivery-options">
              <div className="delivery-option">
                <div>
                  <p>Ozon Kuryeri Tomonidan</p>
                  <span>1-may kuni</span>
                </div>
                <strong>~22 475,18 UZS</strong>
              </div>
              <div className="delivery-option">
                <div>
                  <p>Topshirish punktlari va pochta postlari</p>
                  <span>1-may kuni</span>
                </div>
                <strong>qo'shimcha to'lovlarsiz</strong>
              </div>
            </div>
            <div className="return-policy">
              Davomida qaytarilishi mumkin 15 kunlar &gt;
            </div>
          </div>

          <div className="store-card">
            <div className="store-header">
              <h3>Do'kon</h3>
              <a href="#">Obuna bo'lish</a>
            </div>
            <div className="store-info">
              <div className="store-logo">ЗВ</div>
              <div className="store-details">
                <h4>ЗЕЛЕНЫЙ ВЕТЕР 👑</h4>
                <a href="#">O'tish</a>
              </div>
              <div className="store-rating">
                <FaStar color="#ffa500" /> 4.9
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
