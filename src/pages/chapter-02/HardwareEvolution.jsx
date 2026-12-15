import HardwareNavbar from '../../components/chapter-02/HardwareNavbar'
import HardwareFooter from '../../components/chapter-02/HardwareFooter'
import '../../styles/chapter-02/hardware.css'
import { useState, useEffect } from 'react'
import HardwareClosing from '../../components/chapter-02/HardwareClosing'
import { ROUTES } from '../../routes.js'

// Images from public/images/chapter-02/
const vacuumTubeImg = '/images/chapter-02/img1.png'
function HardwareEvolution() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
      const fetchData = async () => {
          try {
              const response = await fetch('https://6b07db9358419b87a438af78.mockapi.io/api/v1/artifacts?chapterId=02')
              if (!response.ok) throw new Error('API error: ' + response.status)
              const data = await response.json()
              setItems(data.filter(item => String(item.pageId) === '04'))
          } catch (err) {
              setError(err.message)
          }
      }

      fetchData()
  }, [])

  const artifacts = items.filter(item => item.type === 'artifact')
  const vacuum = artifacts.find(item => String(item.id) === '1')
  const transistor = artifacts.find(item => String(item.id) === '2')
  const circuit = artifacts.find(item => String(item.id) === '3')

  // Remember which artifact the visitor selected
  const [selectedArtifact, setSelectedArtifact] = useState(null)

  // Get the information for the selected artifact
  const selectedInfo = selectedArtifact
    ? ({ vacuum, transistor, circuit })[selectedArtifact]
    : null

  // Select an artifact, or deselect it when clicked again
  function selectArtifact(artifact) {
    setSelectedArtifact(previous =>
      previous === artifact ? null : artifact
    )
  }

  // Allow keyboard selection too
  function handleArtifactKeyDown(event, artifact) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectArtifact(artifact)
    }
  }

  return (
    <div className="hardware-chapter">
      <HardwareNavbar />

      <div className="chapter-indicator">
        <p id="chapter-title">CH 02 — THE HARDWARE REVOLUTION</p>
        <p id="chapter-progress">04 / 15</p>
      </div>

      <main>
        {error && <p role="alert">{error}</p>}
        <div className="hero">
          <div className="hero-content">
            <p>FROM GLASS TO SILICON</p>
            <h1>
              SMALLER.<br />
              FASTER.<br />
              <span>EVERYWHERE.</span> {/*spna is used to mark a specific part of a text */}
              <br />
            </h1>

            <p id="description">How did computers shrink from rooms full of glass tubes into the technology we carry every day?</p>
            <a href="#exhibition" className="btn">
              EXPLORE THE BREAKTHROUGHS
            </a>
          </div>

          <div className="hero-img-container">
            <div className="specimen-card">
              <img src={vacuumTubeImg} alt="Vintage electronic vacuum tube" className="hero-img" />
              <p id="name">SPECIMEN I — 1940s</p>
              <h2>Vacuum Tube</h2>
              <p id="end">Electronic switching before the transistor.</p>
            </div>
          </div>
        </div>

        <div className="exhibition" id="exhibition">
          <p className="exhibition-title">EXHIBIT 02 / THE SHRINKING CIRCUIT</p>

          <h2>
            THREE<br />
            OBJECTS.<br />
            <span> ONE REVOLUTION.</span>
          </h2>

          <p id="exhibition-description">Three breakthroughs transformed electronic computing, making machines smaller, more efficient, and increasingly practical.</p>

          <div className="specimen-container">
            <div
              id="first-specimen"
              role="button"
              tabIndex={0}
              aria-pressed={selectedArtifact === 'vacuum'}
              className={selectedArtifact === 'vacuum' ? 'artifact-selected' : ''}
              onClick={() => selectArtifact('vacuum')}
              onKeyDown={(event) => handleArtifactKeyDown(event, 'vacuum')}
            >
              <img src={vacuum?.image} alt="The Vacuum Tube" />
              <h3>{vacuum?.title}</h3>
              <p>{vacuum?.year}</p>
              {/* Vacuum tubes controlled electrical signals and served as switches in early electronic computers. They enabled fast computation but consumed considerable power and generated heat. */}
            </div>

            <p>→</p>

            <div
              id="second-specimen"
              role="button"
              tabIndex={0}
              aria-pressed={selectedArtifact === 'transistor'}
              className={selectedArtifact === 'transistor' ? 'artifact-selected' : ''}
              onClick={() => selectArtifact('transistor')}
              onKeyDown={(event) => handleArtifactKeyDown(event, 'transistor')}
            >
              <img src={transistor?.image} alt="The Transistor" />
              <h3>{transistor?.title}</h3>
              <p>{transistor?.year}</p>
              {/* The transistor replaced bulky vacuum-tube functions with semiconductor technology. Smaller, more efficient, and more reliable, it marked a turning point in electronics. */}
            </div>

            <p>→</p>

            <div
              id="third-specimen"
              role="button"
              tabIndex={0}
              aria-pressed={selectedArtifact === 'circuit'}
              className={selectedArtifact === 'circuit' ? 'artifact-selected' : ''}
              onClick={() => selectArtifact('circuit')}
              onKeyDown={(event) => handleArtifactKeyDown(event, 'circuit')}
            >
              <img src={circuit?.image} alt="The Integrated Circuit" />
              <h3>{circuit?.title}</h3>
              <p>{circuit?.year}</p>
              {/* Integrated circuits brought multiple electronic components together into a compact device. Pioneering work by Jack Kilby and Robert Noyce laid the foundations for increasingly complex chips. */}
            </div>
          </div>

          <div id="info">
            <p id="info-title">ARTIFACT INFORMATION</p>

            <h2 id="info-content">
              {selectedInfo
                ? selectedInfo.title
                : 'SELECT AN ARTIFACT TO EXPLORE'}
            </h2>

            <p id="info-desc">
              {selectedInfo
                ? selectedInfo.description
                : 'Choose one of the three objects above to discover how it transformed electronic computing.'}
            </p>
          </div>

        </div>  {/* End of exhibition */}

        <HardwareClosing />

      </main>

      <HardwareFooter
          pageNumber="04"
          previousLabel="WHEN MACHINES BECAME ELECTRONIC"
          previousHref={ROUTES.ch1Page3}
          nextLabel="A COMPUTER ON A CHIP"
          nextHref="/chapter-02/microprocessor"
      />

    </div>
  )
}

export default HardwareEvolution
