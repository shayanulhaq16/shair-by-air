import { Link } from "react-router";
import "../styles/Sidebar.css";

const Sidebar = () => {
    return (
        <div>
            <aside className="sidebar">

                <Link to={"/"} className="menu-button" aria-label="Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </Link>

                <Link to={"/file"}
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
        </div>
    )
}

export default Sidebar
