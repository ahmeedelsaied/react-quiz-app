import { normalizeAnswer } from "../quizUtils.js";

export default function ResultsScreen({
  questions,
  answers,
  score,
  onRestart,
}) {
  return (
    <div className="animate-question-enter w-full max-w-2xl">
      <h1 className="mb-2 text-center text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
        Quiz Finished!
      </h1>
      <p className="mb-10 text-center text-lg text-slate-600 dark:text-slate-400">
        Here is how you did.
      </p>

      <div className="mb-10 rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8 text-center dark:border-indigo-900/50 dark:from-indigo-950/40 dark:to-slate-900">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Total score
        </p>
        <p className="mt-2 text-5xl font-black tabular-nums text-indigo-700 dark:text-indigo-300">
          {score}/{questions.length}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          Review
        </h2>
        <ul className="space-y-3">
          {questions.map((q, i) => {
            const user = answers[i] ?? "";
            const ok = normalizeAnswer(user) === normalizeAnswer(q.answer);
            return (
              <li
                key={i}
                className={`rounded-xl border-2 p-4 transition-colors duration-200 ${
                  ok
                    ? "border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40"
                    : "border-red-300 bg-red-50/90 dark:border-red-800 dark:bg-red-950/40"
                }`}
              >
                <p className="mb-2 font-medium text-slate-800 dark:text-slate-100">
                  {i + 1}. {q.question}
                </p>
                <p className="text-sm">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    Your answer:{" "}
                  </span>
                  <span
                    className={
                      ok
                        ? "text-emerald-800 dark:text-emerald-200"
                        : "text-red-800 dark:text-red-200"
                    }
                  >
                    {user.trim() === "" ? "(empty)" : user}
                  </span>
                </p>
                <p className="mt-1 text-sm">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    Correct:{" "}
                  </span>
                  <span className="text-slate-900 dark:text-slate-100">
                    {q.answer}
                  </span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
