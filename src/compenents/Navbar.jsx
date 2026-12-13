import { Link } from "react-router";
import "../styles/Navbar.css"
const Navbar = () => {
    return (
        <>
            {/* Header */}
            <header className="header">
                <Link to={"/"} className="logo">
                    <span className="logo-top" >Share</span>
                    <span className="logo-bottom">FromHere</span>
                </Link>

                <nav className="navigation">
                    <Link to={"../howitworks"}>How it works</Link>
                    <Link to={"../feedback"}>Feedback</Link>
                </nav>
            </header>
        </>
    )
}

export default Navbar;


// is me mobile ke liye navbar ko hata ker logo lagay ga (abhi sahi ha jab or links lagaye tab)
