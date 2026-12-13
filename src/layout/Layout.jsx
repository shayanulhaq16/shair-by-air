import { Outlet } from "react-router";
import Navbar from "../compenents/Navbar";
import Footer from "../compenents/Footer";

const Layout = () => {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />
        </>
    );
};

export default Layout;