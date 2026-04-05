export default function QuestionCard({
  questionNumber,
  totalQuestions,
  questionText,
  value,
  onChange,
  timeLeft,
  onNext,
  inputDisabled,
  progressCurrent,
}) {
  const urgent = timeLeft < 5 && timeLeft > 0;

  return (
    <div className="animate-question-enter w-full max-w-lg">
      <div className="mb-4 flex items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
        <span className="font-medium tracking-wide">
          Question {questionNumber} of {totalQuestions}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          Progress {progressCurrent}/{totalQuestions}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 transition-shadow duration-300 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none">
        <p className="mb-6 text-lg font-medium leading-relaxed text-slate-800 dark:text-slate-100">
          {questionText}
        </p>

        <label
          htmlFor="quiz-answer"
          className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-400"
        >
          Your answer
        </label>
        <input
          id="quiz-answer"
          type="text"
          value={value}
          onChange={onChange}
          disabled={inputDisabled}
          autoComplete="off"
          placeholder="Type your answer..."
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-black caret-black outline-none ring-0 transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-black dark:caret-white dark:focus:border-indigo-400 dark:focus:ring-indigo-400/30"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            className={`text-2xl font-bold tabular-nums transition-colors duration-300 ${
              urgent
                ? "text-red-600 dark:text-red-400"
                : "text-indigo-600 dark:text-indigo-400"
            }`}
            aria-live="polite"
          >
            {timeLeft}s
          </div>
          <button
            type="button"
            onClick={onNext}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md shadow-indigo-600/25 transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            {questionNumber === totalQuestions ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
