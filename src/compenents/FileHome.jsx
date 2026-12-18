import Sidebar from "./Sidebar";
import "../styles/Home.css";
import "../styles/FileHome.css";
import { useState } from "react";

function FileHome() {

    const [file, setFile] = useState(undefined);


    return (
        <div className="app">

            <div className="workspace">

                {/* SIDEBAR */}
                <Sidebar />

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

                    <button className="save-button" disabled={!file}>
                        Save
                    </button>

                </main>

            </div>

        </div >
    );
}

export default FileHome;
