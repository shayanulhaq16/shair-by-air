import { Link } from "react-router";
import { supabase } from "../credentials";
import { Report } from 'notiflix/build/notiflix-report-aio';
// HTML support enable
Report.init({ plainText: false, });
import "../styles/Home.css";
import { useState } from "react";

function Home() {


    const [text, setText] = useState("");

    const insertText = async () => {

        if (!text.trim()) {
            Report.warning(
                'Empty Text',
                '"There is not any text to Share"<br><br>- ShareFromHere',
                'Okay',
            );
            return;
        }

        try {

            const { error } = await supabase
                .from('texts')
                .insert({ text: text })

            if (error) {

                Report.failure(
                    'Error',
                    `${error?.message} <br/><br/>- ShareFromHere`,
                    'Okay',
                );
            }


        } catch (error) {
            Report.failure(
                'Error',
                `${error?.message || error} <br/><br/>- ShareFromHere`,
                'Okay',
            );
        }


    }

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
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />

                    {text
                        &&
                        (<button
                            className="clear-button"
                            onClick={e => setText("")}
                        >
                            Clear
                        </button>)
                    }

                    <button
                        className="save-button"
                        onClick={() => insertText()}
                    >

                        Save
                    </button>

                </section>
            </main>

        </div>
    );
}

export default Home;

// copy ka kaam kerna ha after saved
// clear per function lagay ga or delete supabase
// side bar ko bhi alg alg karna ha
// 30 min ka timer bhi lagana ha