import { Link } from 'react-router'

function MicroprocessorMilestones({ milestones = [] }) {
    return (
        <section className="mp-history" aria-labelledby="mp-history-heading">
            <div className="mp-section-inner">
                <div className="mp-history-grid">
                    <div className="mp-history-intro">
                        <p className="mp-eyebrow">DIFFUSION OF A REVOLUTION</p>
                        <h2 id="mp-history-heading">SMALL<br />CHIP.<br />BIG<br /><span>POSSIBILITIES.</span></h2>
                        <p>
                            The invention of the 4004 was only the beginning.
                            Its success helped open the door to programmable
                            machines that could fit on a desk—and eventually
                            into everyday life.
                        </p>
                        <div className="mp-archive-note">
                            <span>ARCHIVE MEMO / 1971–1977</span>
                            <strong>One chip changed what a computer could become.</strong>
                        </div>
                    </div>

                    <div className="mp-history-cards">
                        {milestones.map(item => (
                            <article className="mp-history-card" key={item.id}>
                                <img src={item.image} alt={item.title} loading="lazy" />
                                <div className="mp-history-meta">
                                    <span>{item.input}</span>
                                    <span>{item.year}</span>
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mp-transition">
                    <div>
                        <p className="mp-eyebrow">CURATORIAL CLOSING</p>
                        <h3>Computing was becoming small enough to appear almost anywhere.</h3>
                        <p>
                            The next revolution put processors inside appliances,
                            vehicles, machines, and the objects surrounding us.
                        </p>
                    </div>
                    <Link to="/chapter-02/embedded-systems" onClick={() => window.scrollTo(0, 0)} className="mp-next-button">
                        DISCOVER THE INVISIBLE COMPUTER →
                    </Link>
                </div>

                {/* Image credits are required by the photograph licences. */}
                <details className="mp-credits">
                    <summary>PHOTOGRAPHY CREDITS / CC BY-SA 4.0</summary>
                    <p>
                        Intel C4004: <a href="https://commons.wikimedia.org/wiki/File:Intel_C4004.jpg" target="_blank" rel="noreferrer">Thomas Nguyen</a>.
                        Busicom 141-PF: <a href="https://commons.wikimedia.org/wiki/File:Busicom_141_PF_1.jpg" target="_blank" rel="noreferrer">Christian Bassow</a>.
                        Altair 8800: <a href="https://commons.wikimedia.org/wiki/File:MITS_Altair_8800_Computer_(1975).jpg" target="_blank" rel="noreferrer">Cromemco</a>.
                        Apple II: <a href="https://commons.wikimedia.org/wiki/File:Apple_II_Computer.jpg" target="_blank" rel="noreferrer">Maksym Kozlenko</a>.
                        All via Wikimedia Commons, under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
                        Photos displayed with CSS cropping.
                    </p>
                </details>
            </div>
        </section>
    )
}

export default MicroprocessorMilestones
