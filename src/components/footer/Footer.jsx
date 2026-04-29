import { Link } from "react-router-dom";
import { DATA } from "../../data/data";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__left">
          <img src="https://ir.ozone.ru/s3/cms/28/t9c/qr-code_1.png" alt="" />
          <h4>
            Kamerangizni yo'naltiring va bepul Ozon ilovasini yuklab oling
          </h4>
        </div>
        <div className="footer__cont">
          {DATA.footerCont.map((cart) => {
            return (
              <div className="footer__cart">
                {cart.map((item) => {
                  return (
                    <Link className="footer__cart--link" to={`#`}>
                      {item}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="footer__bott">
        <div className="footer__bott__left">
          <h4>
            1998 - 2026 MChJ "Internet echimlari" ("Ozon" MKPAO (Ozon)
            kompaniyalar guruhiga kiradi). Barcha huquqlar himoyalangan.
          </h4>
          <p>tavsiya etilgan texnologiyalar qo'llaniladi</p>
        </div>
        <div className="footer__bott__buttons">
          <button>Ko'zi ojizlar uchun</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
