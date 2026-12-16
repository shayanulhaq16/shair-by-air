import { supabase } from "../credentials";
import { Report } from 'notiflix/build/notiflix-report-aio';
import Sidebar from "./Sidebar";
// HTML support enable
Report.init({ plainText: false, });
import "../styles/Home.css";
import { useState } from "react";

function Home() {


    const [text, setText] = useState("");

    const [saveBtnLoading, setSaveBtnLoading] = useState(false);

    const [copyBtnShower, setCopyBtnShower] = useState(false);

    const insertText = async () => {

        setSaveBtnLoading(true)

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
                return;
                // returen ke bawajood finally chalta ha
            }

            setCopyBtnShower(true);


        } catch (error) {
            Report.failure(
                'Error',
                `${error?.message || error} <br/><br/>- ShareFromHere`,
                'Okay',
            );
        } finally {

            setSaveBtnLoading(false)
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

                    {copyBtnShower
                        ?
                        <button
                            className="copy-button"
                            // onClick={e => setText("")}
                        >
                            Copy
                        </button>
                        :
                        <button
                            className="save-button"
                            onClick={() => insertText()}
                            disabled={text.trim() === "" || saveBtnLoading}
                        >
                            {saveBtnLoading ? "Saving..." : "Save"}
                        </button>}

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