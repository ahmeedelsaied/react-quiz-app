import { useState, useEffect, useRef, useCallback } from 'react'
import QuestionCard from './components/QuestionCard.jsx'
import ResultsScreen from './components/ResultsScreen.jsx'
import { computeScore } from './quizUtils.js'

const TIMER_SECONDS = 20

const questions = [
  { question: 'What is JSX an abbreviation for?', answer: 'javascript xml' },
  {
    question: 'Which React hook is used for side effects in function components?',
    answer: 'use effect',
  },
  {
    question: "What is the name of React's in-memory representation of the UI tree?",
    answer: 'virtual dom',
  },
  {
    question: 'How do you pass data from a parent component to a child?',
    answer: 'props',
  },
  { question: 'Which function creates a React element?', answer: 'create element' },
  {
    question: 'Which hook stores a mutable value that does not trigger re-renders when changed?',
    answer: 'use ref',
  },
  {
    question: "What is the name of React's process of comparing trees and updating the DOM?",
    answer: 'reconciliation',
  },
  {
    question: 'What shorthand renders children without adding an extra DOM node?',
    answer: 'fragment',
  },
  { question: 'Which hook lets you add state to a function component?', answer: 'use state' },
  {
    question: 'What should list items include to help React track identity efficiently?',
    answer: 'key',
  },
]

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS)
  const [isFinished, setIsFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [currentInput, setCurrentInput] = useState('')

  const answerRef = useRef('')
  const committedRef = useRef(false)
  const expireHandlerRef = useRef(() => {})

  useEffect(() => {
    committedRef.current = false
  }, [currentQuestionIndex])

  const commitCurrentAnswer = useCallback(() => {
    if (isFinished) return
    if (committedRef.current) return
    committedRef.current = true

    const userAnswer = answerRef.current
    setAnswers((prev) => {
      const next = [...prev, userAnswer]
      if (next.length === questions.length) {
        setIsFinished(true)
        setScore(computeScore(next, questions))
      } else {
        setCurrentQuestionIndex((i) => i + 1)
        setTimeLeft(TIMER_SECONDS)
        queueMicrotask(() => {
          answerRef.current = ''
          setCurrentInput('')
        })
      }
      return next
    })
  }, [isFinished])

  useEffect(() => {
    expireHandlerRef.current = () => {
      commitCurrentAnswer()
    }
  }, [commitCurrentAnswer])

  useEffect(() => {
    if (isFinished) return

    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          queueMicrotask(() => expireHandlerRef.current())
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(id)
  }, [currentQuestionIndex, isFinished])

  function handleInputChange(e) {
    const v = e.target.value
    answerRef.current = v
    setCurrentInput(v)
  }

  function handleRestart() {
    setCurrentQuestionIndex(0)
    setAnswers([])
    setTimeLeft(TIMER_SECONDS)
    setIsFinished(false)
    setScore(0)
    answerRef.current = ''
    setCurrentInput('')
    committedRef.current = false
  }

  const total = questions.length
  const current = questions[currentQuestionIndex]
  const inputDisabled = timeLeft === 0 || isFinished

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 py-12">
        {!isFinished && current ? (
          <QuestionCard
            key={currentQuestionIndex}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={total}
            questionText={current.question}
            value={currentInput}
            onChange={handleInputChange}
            timeLeft={timeLeft}
            onNext={commitCurrentAnswer}
            inputDisabled={inputDisabled}
            progressCurrent={currentQuestionIndex + 1}
          />
        ) : (
          <ResultsScreen
            questions={questions}
            answers={answers}
            score={score}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  )
}

export default App
