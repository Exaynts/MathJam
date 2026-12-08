import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/common/Header.scss';

const Header = (): React.JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Toggle mobile menu state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Toggle dropdown menu state
  const toggleDropdown = (dropdownName: string) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  // Close all dropdowns
  const closeDropdowns = () => {
    setActiveDropdown(null);
  };

  // Handle user logout
  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsMenuOpen(false);
    closeDropdowns();
  };

  // Close menu and dropdowns
  const handleNavClick = () => {
    setIsMenuOpen(false);
    closeDropdowns();
  };

  return (
    <header className="header">
      <Link to="/" className="header__logo-link">
          <img
            className="header__icon"
            src="/images/logo.png"
            alt="MathJam logo"
          />
        </Link>

      <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
        <ul className="header__nav-list">
          <li className="header__nav-item">
            <Link to="/" className="header__nav-link" onClick={handleNavClick}>
              MathJam
            </Link>
          </li>
          <li className="header__nav-item">
            <Link to="/courses" className="header__nav-link" onClick={handleNavClick}>
              Courses
            </Link>
          </li>

          {isAuthenticated ? (
            <>
              <li className="header__nav-item">
                <Link to="/profile" className="header__nav-link" onClick={handleNavClick}>
                  Profile
                </Link>
              </li>
              <li className="header__nav-item">
                <div className="dropdown">
                  <button
                    className="header__nav-link"
                    onClick={() => toggleDropdown('myCourses')}
                    type="button"
                  >
                    My Courses
                  </button>
                  <div className={`dropdown__content ${activeDropdown === 'myCourses' ? 'dropdown__content--open' : ''}`}>
                    <Link to="/saved-courses" className="dropdown__item" onClick={handleNavClick}>
                      Saved
                    </Link>
                    <Link to="/purchased-courses" className="dropdown__item" onClick={handleNavClick}>
                      Purchased
                    </Link>
                    <Link to="/recycle-bin" className="dropdown__item" onClick={handleNavClick}>
                      Recycle Bin
                    </Link>
                    <Link to="/created-courses" className="dropdown__item" onClick={handleNavClick}>
                      Created
                    </Link>
                    <Link to="/create-course" className="dropdown__item" onClick={handleNavClick}>
                      Create Course
                    </Link>
                  </div>
                </div>
              </li>
              <li className="header__nav-item">
                <button className="header__nav-link header__logout-btn" onClick={handleLogout} type="button">
                  Log out
                </button>
              </li>
            </>
          ) : (
            <li className="header__nav-item">
              <div className="dropdown dropdown--compact">
                <button
                  className="header__nav-link"
                  onClick={() => toggleDropdown('auth')}
                  type="button"
                >
                  Sign in/up
                </button>
                <div className={`dropdown__content ${activeDropdown === 'auth' ? 'dropdown__content--open' : ''}`}>
                  <Link to="/login" className="dropdown__item" onClick={handleNavClick}>
                    Sign in
                  </Link>
                  <Link to="/register" className="dropdown__item" onClick={handleNavClick}>
                    Sign up
                  </Link>
                </div>
              </div>
            </li>
          )}
        </ul>
      </nav>

      <button
        className="header__burger"
        onClick={toggleMenu}
        aria-label="Toggle menu"
        type="button"
      >
        <div className={`header__burger-icon ${isMenuOpen ? 'header__burger-icon--open' : ''}`}></div>
      </button>
    </header>
  );
};

export default Header;