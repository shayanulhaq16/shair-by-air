import "../styles/Footer.css"

const Footer = () => {
    return (
        <>
            {/* Footer */}
            <footer className="footer">
                <p>© 2026 ShairFromHere.com</p>

                <p className="made-by">
                    Made by <a href="https://github.com/shayanulhaq16" target="_blank">Shayan Ul Haq</a> <span>♥</span>
                </p>

                <div className="social-links">
                    <a href="https://www.linkedin.com/in/shayan-ul-haq-757192397/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
                    <a href="https://x.com/shayanulhaq16" target="_blank" rel="noopener noreferrer" aria-label="Twitter">𝕏</a>
                </div>
            </footer>
        </>
    )
}

export default Footer
