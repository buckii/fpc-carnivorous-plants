import { useState } from 'react'

function CartoonPitcher() {
  return <svg className="joke-pitcher" viewBox="0 0 200 220" aria-hidden="true">
    <g fill="#6FAE45" stroke="#4E8A2E" strokeWidth="2" strokeLinejoin="round">
      <path d="M90 210 C60 190 30 170 8 120 C40 150 70 170 92 190 Z" />
      <path d="M110 210 C140 190 170 170 192 120 C160 150 130 170 108 190 Z" />
      <path d="M85 205 C55 170 45 140 40 95 C60 130 75 160 92 185 Z" />
      <path d="M115 205 C145 170 155 140 160 95 C140 130 125 160 108 185 Z" />
    </g>
    <path d="M70 60 C62 110 66 170 80 205 Q100 215 120 205 C134 170 138 110 130 60 Z" fill="#7DBB4F" stroke="#4E8A2E" strokeWidth="2" />
    <path d="M100 90 C96 130 98 170 102 200" fill="none" stroke="#5E9A38" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="100" cy="60" rx="32" ry="12" fill="#5E9A38" stroke="#A33A2F" strokeWidth="6" />
    <path d="M72 52 C60 30 70 18 80 16" fill="none" stroke="#A33A2F" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="88" cy="12" rx="34" ry="8" fill="#7DBB4F" stroke="#4E8A2E" strokeWidth="2" transform="rotate(-6 88 12)" />
    <g stroke="#222" strokeWidth="2.5">
      <ellipse cx="88" cy="88" rx="10" ry="13" fill="#fff" />
      <ellipse cx="112" cy="86" rx="10" ry="13" fill="#fff" />
    </g>
    <circle cx="91" cy="90" r="5" fill="#222" /><circle cx="115" cy="88" r="5" fill="#222" />
    <path d="M78 72 L84 76 M122 70 L118 75" stroke="#222" strokeWidth="2" strokeLinecap="round" />
  </svg>
}

export default function PlantJoke({ joke, onNavigate }) {
  const [revealed, setRevealed] = useState(false)
  return <div className="screen active plant-joke-screen">
    <main className="plant-joke-panel">
      <img className="plant-joke-fly" src="images/slide-07-mr-fly-character.png" alt="Mr. Fly" />
      <CartoonPitcher />
      {!revealed ? <>
        <h1 className="plant-joke-setup">{joke.setup}</h1>
        <button className="plant-joke-arrow" onClick={() => setRevealed(true)} aria-label="Show the punchline">
          <svg viewBox="0 0 200 60" aria-hidden="true"><path d="M4 26h150V6l42 24-42 24V34H4z" /></svg>
        </button>
      </> : <>
        <h1 className="plant-joke-bubble plant-joke-bubble--plant">{joke.punchline}</h1>
        <p className="plant-joke-bubble plant-joke-bubble--fly">{joke.reply}</p>
        <button className="plant-joke-back" onClick={() => onNavigate('scene')}>{joke.button}</button>
      </>}
    </main>
  </div>
}
