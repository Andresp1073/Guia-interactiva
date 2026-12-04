import {
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react'
import { quizQuestions } from '../data/content'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function MiniQuiz() {
  const [answers, setAnswers] = useLocalStorage<Record<number, number>>(
    'fish-quiz-answers-v1',
    {},
  )

  const answerRecord =
    answers !== null && typeof answers === 'object' ? answers : {}
  const validAnswers = Object.fromEntries(
    quizQuestions.flatMap((question) => {
      const answer = answerRecord[question.id]
      return Number.isInteger(answer) && answer >= 0 && answer < question.options.length
        ? [[question.id, answer]]
        : []
    }),
  )
  const answeredCount = Object.keys(validAnswers).length
  const total = quizQuestions.length
  const score = quizQuestions.filter((question) => validAnswers[question.id] === question.correct).length
  const complete = total > 0 && answeredCount === total
  const percent = total === 0 ? 0 : Math.round((score / total) * 100)

  const reset = () => setAnswers({})

  const resultMessage =
    score === total
      ? 'Dominio del artículo: puedes integrar estas métricas a tu marco teórico.'
      : score >= total - 1
        ? 'Buen nivel: revisa el detalle que falló.'
        : 'Vuelve a la lectura crítica: repasa tesis, método y hallazgo.'

  return (
    <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft">
      <div className="bg-navy p-5 text-white sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tech/20 text-aqua">
              <HelpCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-aqua">
                Monitoreo · Fase 2
              </p>
              <h3 className="font-display text-lg font-bold">Mini-Quiz del artículo</h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-white">
              Castrillón et al. (2020)
            </span>
            <button
              type="button"
              onClick={reset}
              disabled={answeredCount === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.65rem] font-semibold text-white transition hover:border-tech hover:text-aqua disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" />
              Reiniciar Quiz
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"
            role="progressbar"
            aria-valuenow={Math.round((answeredCount / total) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progreso del mini-quiz"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-tech to-emerald transition-[width] duration-700 ease-out"
              style={{ width: `${(answeredCount / total) * 100}%` }}
            />
          </div>
          <span className="text-[0.65rem] font-semibold text-slate-300">
            {answeredCount}/{total} respondidas · {score} aciertos
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        {quizQuestions.map((question, index) => {
          const selected = validAnswers[question.id]
          const answered = selected !== undefined
          const isCorrect = selected === question.correct
          return (
            <article
              key={question.id}
              className={`rounded-2xl border p-4 transition sm:p-5 ${
                answered
                  ? isCorrect
                    ? 'border-emerald/30 bg-emerald/[0.03]'
                    : 'border-rose-200 bg-rose-50/40'
                  : 'border-navy/10 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold ${
                    answered
                      ? isCorrect
                        ? 'bg-emerald text-white'
                        : 'bg-rose-500 text-white'
                      : 'bg-navy/5 text-navy'
                  }`}
                >
                  {answered ? isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" /> : index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {question.kind}
                  </p>
                  <h4 className="mt-1 text-sm font-semibold leading-snug text-ink">
                    {question.question}
                  </h4>
                  <p className="mt-2 flex items-start gap-1.5 text-[0.68rem] font-medium leading-relaxed text-slate-500">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
                    <span>
                      <span className="font-bold text-amber-700">Pista:</span> revisa{' '}
                      {question.hint}.
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex
                  const isRight = optionIndex === question.correct
                  let classes =
                    'border-navy/10 bg-white text-slate-600 hover:border-tech/50 hover:bg-tech/[0.04]'
                  if (answered) {
                    if (isRight) {
                      classes = 'border-emerald bg-emerald/10 text-teal-800'
                    } else if (isSelected) {
                      classes = 'border-rose-300 bg-rose-50 text-rose-700'
                    } else {
                      classes = 'border-navy/5 bg-white text-slate-400'
                    }
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => {
                          const current =
                            prev !== null && typeof prev === 'object' ? prev : {}
                          const currentAnswer = current[question.id]
                          return Number.isInteger(currentAnswer) &&
                            currentAnswer >= 0 &&
                            currentAnswer < question.options.length
                            ? current
                            : { ...current, [question.id]: optionIndex }
                        })
                      }
                      disabled={answered}
                      aria-pressed={isSelected}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition disabled:cursor-default ${classes}`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[0.6rem] font-bold ${
                          answered && isRight
                            ? 'border-emerald bg-emerald text-white'
                            : answered && isSelected
                              ? 'border-rose-400 bg-rose-400 text-white'
                              : 'border-slate-300'
                        }`}
                      >
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      {option}
                    </button>
                  )
                })}
              </div>

              {answered ? (
                <div
                  role="status"
                  className={`mt-3 flex items-start gap-2.5 rounded-xl p-3 text-xs leading-relaxed ${
                    isCorrect ? 'bg-emerald/10 text-teal-800' : 'bg-white text-slate-600'
                  }`}
                >
                  <Lightbulb
                    className={`mt-0.5 h-4 w-4 shrink-0 ${isCorrect ? 'text-emerald' : 'text-amber'}`}
                  />
                  <span>
                    <span className="font-bold">
                      {isCorrect ? '¡Correcto! ' : 'Revisa este punto. '}
                    </span>
                    {question.explanation}
                  </span>
                </div>
              ) : null}
            </article>
          )
        })}

        {complete ? (
          <div className="step-enter rounded-2xl border border-amber/30 bg-gradient-to-br from-amber/[0.08] to-emerald/[0.06] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber/15 text-amber-600">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-amber-700">
                    Puntaje final
                  </p>
                  <p className="font-display text-xl font-extrabold text-ink">
                    {score} / {total} respuestas correctas
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl font-extrabold text-navy">
                  {percent}
                  <span className="text-base text-slate-400">%</span>
                </span>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reiniciar Quiz
                </button>
              </div>
            </div>
            <p className="mt-3 border-t border-navy/10 pt-3 text-xs leading-relaxed text-slate-600">
              {resultMessage}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  )
}
