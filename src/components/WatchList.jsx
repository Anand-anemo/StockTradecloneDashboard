import { useContext } from "react";
import { GeneralContext } from "../store/GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import { useState } from "react";
import { watchlist } from "../data/data";
import styles from './WatchList.module.css';
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import Fade from '@mui/material/Fade';
import Zoom from '@mui/material/Zoom';

function WatchList() {
    return ( 
        <div className={styles['watchlist-container']}>
            <div className={styles['search-container']}>
                <input 
                type="text" 
                name='search'
                id="search"
                placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
                className={styles.search}
                />
                <span className={styles.counts}>{watchlist.length}/50</span>
            </div>
            <ul className={styles.list}>
                {watchlist.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
            </ul>
        </div>
    );
}

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className={styles.item}>
        <p className={stock.isDown ? styles['down'] : styles['up']}>{stock.name}</p>
        <div className={styles.itemInfo}>
          <span className={styles.percent}>{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className={styles.down} />
          ) : (
            <KeyboardArrowUp className={styles.up} />
          )}
          <span className={styles.price}>{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };

  return (
    <span className={styles.actions}>
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          slots={{
          transition: Fade,
        }}
          onClick={handleBuyClick}
        >
          <button className={styles.buy}>Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className={styles.sell}>Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className={styles.action}>
            <BarChartOutlined className={styles.icon} />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className={styles.action}>
            <MoreHoriz className={styles.icon} />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};