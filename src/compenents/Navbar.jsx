import "../styles/Navbar.css"
const Navbar = () => {
    return (
        <>
            {/* Header */}
            <header className="header">
                <a href="/" className="logo">
                    <span className="logo-top">Shair</span>
                    <span className="logo-bottom">FromHere</span>
                </a>

                <nav className="navigation">
                    <a href="#">How it works</a>
                    <a href="#">Feedback</a>
                </nav>
            </header>
        </>
    )
}

export default Navbar;


// is me mobile ke liye navbar ko hata ker logo lagay ga
