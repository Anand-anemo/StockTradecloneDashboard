import { useState } from "react";
import styles from "./BuyActionWindow.module.css";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "../store/GeneralContext";


function BuyActionWindow({uid}) {
 const [stockQuantity,setStockQuantity]=useState(1);
 const [stockPrice,setStockPrice]=useState(0.0);

 const handleBuyClick = () => {
    axios.post("http://localhost:8080/newOrder", {
      name: uid,
      qty: stockQuantity,
      price: stockPrice,
      mode: "BUY",
    });

    

    GeneralContext.closeBuyWindow();
    
  };

  const handleCancelClick = () => {
    GeneralContext.closeBuyWindow();
  };
    return ( 
      <div className={styles.container} id={styles['buy-window']} draggable="true">
      <div className={styles['regular-order']}>
        <div className={styles.inputs}>
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className={styles.buttons}>
        <span>Margin required ₹140.65</span>
        <div>
          <Link className={`${styles.btn}  ${styles['btn-blue']}`} onClick={handleBuyClick}>
            Buy
          </Link>
          <Link to="" className={`${styles.btn} ${styles['btn-grey']}`} onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
     );
}

export default BuyActionWindow;