export function normalizeAnswer(str) {
  return String(str).trim().toLowerCase().replace(/\s+/g, ' ')
}

export function computeScore(answers, questions) {
  let n = 0
  for (let i = 0; i < questions.length; i++) {
    if (normalizeAnswer(answers[i] ?? '') === normalizeAnswer(questions[i].answer)) {
      n++
    }
  }
  return n
}
