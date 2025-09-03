import styles from './Menu.module.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Menu() {

   const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menuSelected";


    return (

        <div className={styles["menu-container"]}>
      <img src="logo.png" style={{ width: "40px" }} />
      <div className={styles.menus}>
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? styles[activeMenuClass] : styles[menuClass]}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? styles[activeMenuClass] : styles[menuClass]}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? styles[activeMenuClass] : styles[menuClass]}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? styles[activeMenuClass] : styles[menuClass]}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? styles[activeMenuClass] : styles[menuClass]}>
                Funds
              </p>
            </Link>
          </li>
          {/* <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? styles[activeMenuClass] : styles[menuClass]}>
                Apps
              </p>
            </Link>
          </li> */}
        </ul>
        <hr />
        <div className={styles.profile} onClick={handleProfileClick}>
          <div className={styles.avatar}>ZU</div>
          <p className={styles.username}>USERID</p>
        </div>
      </div>
    </div>


     );
}

export default Menu;