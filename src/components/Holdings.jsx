
import { holdings } from "../data/data";
import styles from './Holdings.module.css';

function Holdings() {
    return ( <>

    <h3 className={styles.title}>Holdings ({holdings.length})</h3>
    <div className={styles['order-table']}>
        <table>
            <tr>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg. cost</th>
                <th>LTP</th>
                <th>Cur. val</th>
                <th>P&L</th>
                <th>Net chg.</th>
                <th>Day chg.</th>
            </tr>
              {holdings.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={styles[profClass]}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={styles[profClass]}>{stock.net}</td>
                <td className={styles[dayClass]}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
    </div>


    </> );
}

export default Holdings;