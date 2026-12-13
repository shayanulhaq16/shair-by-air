
import { Link } from "react-router";
import "../styles/Home.css";
import "../styles/FileHome.css";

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

                        <label htmlFor="file-upload" className="file-drop-area">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 16V4" />
                                <path d="M7 9l5-5 5 5" />
                                <path d="M4 16v4h16v-4" />
                            </svg>

                            <p>Drag & Drop your files here</p>

                            <span>or</span>

                            <span className="browse-files">
                                Browse Files
                            </span>

                            <input
                                type="file"
                                id="file-upload"
                                multiple
                                hidden
                            />

                        </label>

                    </div>

                    <button className="save-button" disabled>
                        Save
                    </button>

                </main>

            </div>

        </div>
    );
}

export default FileHome;
