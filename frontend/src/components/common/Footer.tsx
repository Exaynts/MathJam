import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/components/common/Footer.scss';

const Footer = (): React.JSX.Element => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Секция Help */}
        <div className="footer__column">
          <h2 className="footer__title">Help</h2>
          <ul className="footer__list">
            <li className="footer__item">
              <Link to="/faq" className="footer__link">
                Is site work?
              </Link>
            </li>
            <li className="footer__item">
              <Link to="/faq" className="footer__link">
                FAQ
              </Link>
            </li>
            <li className="footer__item">
              <Link to="/terms" className="footer__link">
                Terms of use
              </Link>
            </li>
            <li className="footer__item">
              <Link to="/style-guide" className="footer__link">
                Style Page
              </Link>
            </li>
          </ul>
        </div>

        {/* Секция About us */}
        <div className="footer__column">
          <h2 className="footer__title">About us</h2>
          <ul className="footer__list">
            <li className="footer__item">
              <Link to="/aboutUs" className="footer__link">
                About project
              </Link>
            </li>
            <li className="footer__item">
              <strong>News:</strong>
            </li>
            <li className="footer__item">
              <a href="https://t.me/Mathjam.ru" className="footer__link" target="_blank" rel="noopener noreferrer">
                Telegram: t.me/Mathjam.ru
              </a>
            </li>
            <li className="footer__item">
              <a href="https://vk.com/Mathjam.ru" className="footer__link" target="_blank" rel="noopener noreferrer">
                VK: Mathjam.ru
              </a>
            </li>
          </ul>
        </div>

        {/* Секция Contacts */}
        <div className="footer__column">
          <h2 className="footer__title">Contacts</h2>
          <ul className="footer__list">
            <li className="footer__item">
              <strong>e-mail:</strong>
              <br />
              <a href="mailto:Mathjam_Tech@gmail.ru" className="footer__link" target="_blank" rel="noopener noreferrer">
                Mathjam_Tech@gmail.ru
              </a>
            </li>
            <li className="footer__item">
              <strong>Hotline phone number:</strong>
              <br />
              <a href="tel:+79000000000" className="footer__link" target="_blank" rel="noopener noreferrer">
                +7 900 000-00-00
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">© Mathjam 2026. All rights reserved</p>
        {/*<button className="footer__lang-btn" type="button">
            language
        </button> */}
      </div>
    </footer>
  );
};

export default Footer;