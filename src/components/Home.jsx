import { Outlet } from "react-router-dom";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

function Home() {
    return ( <>
    <TopBar/>
    {/* <Dashboard/> */}
    <Outlet/>
    </> );
}

export default Home;