import { supabase } from "../credentials";
import { Report } from 'notiflix/build/notiflix-report-aio';
import Sidebar from "./Sidebar";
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
                <Sidebar />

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