import { Link } from "react-router";
import "../styles/Home.css";

function FileHome() {
    return (
        <div className="app">

            <div className="workspace">

                {/* SIDEBAR */}
                <aside className="sidebar">

                    <Link to={"../"} className="menu-button">
                        <span></span>
                        <span></span>
                        <span></span>
                    </Link>

                    {/* FILE ICON */}
                    <Link to={"/file"} className="sidebar-button selected">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <path d="M14 2v6h6" />
                            <path d="M8 13h8" />
                            <path d="M8 17h8" />
                            <path d="M8 9h1" />
                        </svg>
                    </Link>

                </aside>

                {/* MAIN CONTENT */}
                <main className="content">

                    <h1>File</h1>

                    <div className="file-content">

                        <input
                            type="file"
                            multiple
                            hidden
                        />

                        <button className="browse-files">
                            Browse Files
                        </button>

                        <div className="file-name">
                        </div>

                    </div>

                    <button className="save-button">
                        Save
                    </button>

                </main>

            </div>

        </div>
    );
}

export default FileHome;