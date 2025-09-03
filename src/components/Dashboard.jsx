import { Outlet } from "react-router-dom";
import WatchList from "./WatchList";
import styles from './Dashboard.module.css';

function Dashboard() {
    return (  
        <div className={styles['dashboard-container']}>
      {/* <GeneralContextProvider> */}
        <WatchList />
      {/* </GeneralContextProvider> */}
      <div className={styles.content}>
        <Outlet/>
      </div>
    </div>
    );
}

export default Dashboard;