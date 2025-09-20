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
import { DoughnutChart } from "./DoughnutChart";
const labels = watchlist.map((subArray) => subArray["name"]);
function WatchList() {

   const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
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
            <DoughnutChart data={data} />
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