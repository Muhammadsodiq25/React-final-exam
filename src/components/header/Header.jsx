import { IoSearch } from "react-icons/io5";
import "./Header.css";
import { FaBox, FaUserPlus } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { RiShoppingBag4Line } from "react-icons/ri";
import { DATA } from "../../data/data";
import { Link } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");

  const searchResults = searchValue.trim() 
    ? DATA.categories.filter((item) => 
        item.name?.toLowerCase().includes(searchValue.toLowerCase()) || 
        item.category?.toLowerCase().includes(searchValue.toLowerCase())
      )
    : [];

  return (
    <div className="header">
      <div className="header__top">
        <div className="header__top__left">
          <Link to={'/'}><h1 className="header--title">OZON</h1></Link>
          <Link to={'/category'} className="header--katalog">Katalog</Link>
        </div>
        <div className="header__search">
          <div className="header__search-wrapper">
            <button>Hamma jorda</button>
            <input
              className="header__search--input"
              type="text"
              placeholder="Ozonnda qidirish"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            {searchValue.trim() && (
              <div className="header__search-results">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      className="header__search-result-item"
                      onClick={() => setSearchValue("")}
                    >
                      <img src={item.imgUrl} alt={item.name} className="search-result-img" />
                      <div className="search-result-info">
                        <p className="search-result-name">{item.name}</p>
                        <p className="search-result-category">{item.category}</p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="header__search-result-empty">Hech narsa topilmadi</div>
                )}
              </div>
            )}
          </div>
          <IoSearch className="header__search--btn" />
        </div>
        <div className="header__pages">
          <Link to={"/login"} className="header--icons">
            <FaUserPlus className="header--icons" />
          </Link>
          <Link to={"/box"} className="header--icons">
            <FaBox className="header--icons" />
          </Link>
          <Link to={"/favorites"} className="header--icons">
            <FaHeart className="header--icons" />
          </Link>
          <Link to={'/shopping_cart'} className="header--icons">
            <RiShoppingBag4Line className="header--icons" />
          </Link>
        </div>
      </div>
      <div className="header__bott">
        <div className="header__links">
          <nav>
            <ul className="header__links">
              {DATA.header_links.map((link, index) => {
                return (
                  <li key={index}>
                    <Link className="header--link" to={link.path}>
                      <span>{link.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="header__region">
          <p>Namangan</p>
          <button>Manzilni ko'rsating</button>
          <button className="header--lan">UZ</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
