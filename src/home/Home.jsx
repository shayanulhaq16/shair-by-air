
import "../styles/Home.css";

function Home() {
    return (
        <div className="app">

            {/* Header */}
            <header className="header">
                <a href="/" className="logo">
                    <span className="logo-top">Shair</span>
                    <span className="logo-bottom">FromHere</span>
                </a>

                <nav className="navigation">
                    <a href="#">How it works</a>
                    <a href="#">Download</a>
                    <a href="#">Upgrade</a>
                    <a href="#">Feedback</a>
                    <a href="#" className="login-link">
                        Login / Register
                    </a>
                </nav>
            </header>

            {/* Main Workspace */}
            <main className="workspace">

                {/* Sidebar */}
                <aside className="sidebar">

                    <button className="menu-button" aria-label="Menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <button
                        className="sidebar-button selected"
                        aria-label="Text sharing"
                    >
                        <svg viewBox="0 0 32 36" fill="none">
                            <path d="M5 4H20L27 11V32H5V4Z"
                                stroke="currentColor" strokeWidth="1.5" />
                            <path d="M20 4V12H27"
                                stroke="currentColor" strokeWidth="1.5" />
                            <path d="M9 17H23M9 21H23M9 25H20"
                                stroke="currentColor" strokeWidth="1.3" />
                            <path d="M2 8V35H23"
                                stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                    </button>

                    <button
                        className="sidebar-button"
                        aria-label="File sharing"
                    >
                        <svg viewBox="0 0 32 32" fill="none">
                            <path d="M4 8H13L16 12H28V25H4V8Z"
                                stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>

                </aside>

                {/* Content */}
                <section className="content">

                    <h1>Text</h1>

                    <textarea
                        className="text-area"
                        placeholder="Type something..."
                    />

                    <button className="save-button">
                        Save
                    </button>

                </section>
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>© 2011-2026 ShairFromHere.com</p>

                <p className="made-by">
                    Made with <span>♥</span>
                </p>

                <div className="social-links">
                    <a href="#" aria-label="Facebook">f</a>
                    <a href="#" aria-label="Twitter">♥</a>
                </div>
            </footer>

        </div>
    );
}

export default Home;
