import { useEffect, useRef, useState } from 'react'
import SiteHeader from '../layout/SiteHeader.jsx'

const NEXT_QUESTION_DELAY = 5000

export default function LessonQuiz({ subject, quiz, onNavigate }) {
  const [index, setIndex] = useState(0)
  const [stars, setStars] = useState(0)
  const [wrong, setWrong] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const timer = useRef(null)
  const total = quiz.questions.length
  const done = index >= total
  const question = quiz.questions[index]

  useEffect(() => () => clearTimeout(timer.current), [])

  function answer(choice) {
    if (waiting || done) return
    if (choice !== question.correct) { setWrong(true); return }
    setWrong(false)
    setStars(stars + 1)
    setWaiting(true)
    timer.current = setTimeout(() => { setIndex(i => i + 1); setWaiting(false) }, NEXT_QUESTION_DELAY)
  }

  return <div className="screen active plant-screen guided-lesson quiz-page">
    <SiteHeader title={subject.name} onNavigate={onNavigate} />
    <main className="plant-content quiz-content">
      <h1 className="quiz-title">{quiz.title}<span>{quiz.subtitle}</span></h1>
      <div className="quiz-bubble" aria-live="polite">
        {done ? <div className="quiz-done">
          <h2>{quiz.doneTitle}</h2>
          <p>{quiz.doneText}</p>
          <button className="quiz-answer quiz-done-button" onClick={() => onNavigate('scene')}>{quiz.doneButton}</button>
        </div> : <>
          <h2>{question.question}</h2>
          <div className="quiz-answers">
            {question.answers.map((text, i) => <button key={i} className={`quiz-answer${waiting && i === question.correct ? ' correct' : ''}`} disabled={waiting} onClick={() => answer(i)}>
              {String.fromCharCode(65 + i)}) <span dangerouslySetInnerHTML={{ __html: text }} />
            </button>)}
          </div>
        </>}
      </div>
      <div className="quiz-footer">
        <img className="quiz-fly" src="images/slide-07-mr-fly-character.png" alt="Mr. Fly" />
        <div className="quiz-stars" role="img" aria-label={`${stars} of ${total} stars`}>
          {Array.from({ length: total }, (_, i) => <span key={i} className={i < stars ? 'filled' : ''} aria-hidden="true">{i < stars ? '★' : '☆'}</span>)}
        </div>
      </div>
      <p className="quiz-message" role="alert">{wrong && !done ? quiz.retryMessage : ''}</p>
    </main>
  </div>
}
