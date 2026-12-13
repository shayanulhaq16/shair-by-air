import { Link } from "react-router";
import "../styles/Home.css";

function Home() {
    return (
        <div className="app">


            {/* Main Workspace */}
            <main className="workspace">

                {/* Sidebar */}
                <aside className="sidebar">

                    <Link to={"/"} className="menu-button" aria-label="Menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </Link>

                    <Link to={"../file"}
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
                    </Link>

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

        </div>
    );
}

export default Home;
