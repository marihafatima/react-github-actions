
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const resetCounter = () => {
    setCount(0)
  }

  return (
    <main id="center">
      <section className="hero">
        <img
          src={heroImg}
          className="base"
          width="170"
          height="179"
          alt="Decorative hero illustration"
        />

        <div className="logos">
          <img src={reactLogo} alt="React logo" width="65" />
          <img src={viteLogo} alt="Vite logo" width="65" />
        </div>
      </section>

      <section className="content">
        <h1>Code Step by Step</h1>

        <p>
          Welcome to my React learning project!
          I'm learning React, Git, GitHub and GitHub Actions.
        </p>

        <div className="counter">
          <h2>Counter Application changedddddddddddddddddddddddd</h2>

          <p className="count">{count}</p>

          <div className="buttons">
            <button onClick={() => setCount(count + 1)}>
              Increase +
            </button>

            <button onClick={() => setCount(count - 1)}>
              Decrease -
            </button>

            <button onClick={resetCounter}>
              Reset
            </button>
          </div>
        </div>

        <p className="footer">
          Built with React and Vite ❤️
        </p>
      </section>
    </main>
  )
}

export default App
