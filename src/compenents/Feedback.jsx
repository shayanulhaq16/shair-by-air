import "../styles/Feedback.css";

function Feedback() {
    return (
        <section className="feedback-section">

            <div className="feedback-container">

                <h2>Share your experience</h2>

                <form>

                    <div className="feedback-group">
                        <label htmlFor="email">EMAIL</label>

                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div className="feedback-group">
                        <label htmlFor="feedback">FEEDBACK</label>

                        <textarea
                            id="feedback"
                            placeholder="Type here"
                            required
                        />
                    </div>

                    <div className="feedback-group">
                        <label htmlFor="answer">WHAT IS 9 + 2?</label>

                        <input
                            type="number"
                            id="answer"
                            placeholder="Enter your answer"
                            required
                        />
                    </div>

                    <button type="submit" className="feedback-button">
                        Send Feedback
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Feedback;