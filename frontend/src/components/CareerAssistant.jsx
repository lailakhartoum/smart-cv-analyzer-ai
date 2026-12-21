
import { useState } from "react";
import { BrainCircuit, Send, LoaderCircle, Sparkles } from "lucide-react";
import { askCareerAssistant } from "../services/api";

function CareerAssistant({ analysisId }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk(event) {
    event.preventDefault();

    if (!question.trim() || !analysisId) return;

    setLoading(true);
    setError("");
    setAnswer(null);

    try {
      const data = await askCareerAssistant(analysisId, question.trim());
      setAnswer(data.answer);
      setQuestion("");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-10 bg-[#111C32] border border-slate-700/70 rounded-2xl overflow-hidden shadow-xl">

      {/* Header */}
      <div className="px-6 md:px-8 py-6 border-b border-slate-700/70 bg-[#14223A]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20">
              <BrainCircuit size={26} className="text-cyan-400" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                AI Career Assistant
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Your personal career guidance space
              </p>
            </div>
          </div>

          <span className="flex items-center gap-2 text-xs font-medium text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 px-3 py-2 rounded-lg w-fit">
            <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
            Ready to assist
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">

        <div className="mb-5">
          <p className="text-sm font-semibold text-slate-300 mb-3">
            Suggested questions
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "What are my strongest skills?",
              "What skills should I learn?",
              "How can I improve my CV?",
              "What career paths are suitable for me?",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuestion(item)}
                className="flex items-center justify-between gap-3 text-left text-sm text-slate-300 bg-[#0B1528] border border-slate-700/70 rounded-xl px-4 py-3 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-200 transition-all duration-200"
              >
                <span>{item}</span>
                <span className="text-cyan-400">↗</span>
              </button>
            ))}
          </div>
        </div>

        {/* Question Form */}
        <form onSubmit={handleAsk} className="flex flex-col sm:flex-row gap-3 mt-6">
          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask something about your CV or career..."
            className="flex-1 min-w-0 bg-[#0B1528] border border-slate-700 text-white placeholder-slate-500 rounded-xl px-5 py-3.5 outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all"
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-[#071321] px-6 py-3.5 rounded-xl font-bold transition-all duration-200"
          >
            {loading ? (
              <LoaderCircle size={19} className="animate-spin" />
            ) : (
              <Send size={18} />
            )}
            Ask AI
          </button>
        </form>

        {error && (
          <p className="mt-4 text-red-400 text-sm bg-red-400/5 border border-red-400/20 rounded-lg p-3">
            {error}
          </p>
        )}

        {/* Assistant Response */}
        {answer && (
          <div className="mt-7 bg-[#0B1528] border border-cyan-400/20 rounded-2xl overflow-hidden">

            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-700/70">
              <div className="bg-cyan-400/10 p-2 rounded-lg">
                <Sparkles size={19} className="text-cyan-400" />
              </div>

              <h3 className="font-semibold text-white">
                Assistant Response
              </h3>
            </div>

            <div className="p-5 space-y-5">
              <p className="text-slate-300 leading-relaxed">
                {answer.message}
              </p>

              {answer.skills && (
                <div>
                  <h4 className="text-sm font-semibold text-cyan-300 mb-3">
                    Recommended Skills
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {answer.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-cyan-400/10 text-cyan-200 border border-cyan-400/20 px-3 py-2 rounded-lg text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {answer.careers && (
                <div>
                  <h4 className="text-sm font-semibold text-blue-300 mb-3">
                    Suitable Career Paths
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {answer.careers.map((career) => (
                      <span
                        key={career}
                        className="bg-blue-400/10 text-blue-200 border border-blue-400/20 px-3 py-2 rounded-lg text-sm"
                      >
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {answer.recommendations && (
                <div>
                  <h4 className="text-sm font-semibold text-cyan-300 mb-3">
                    Learning Recommendations
                  </h4>

                  <div className="space-y-3">
                    {answer.recommendations.map((item) => (
                      <div
                        key={item.skill}
                        className="bg-[#111C32] border border-slate-700/70 rounded-xl p-4 hover:border-cyan-400/30 transition-all"
                      >
                        <h4 className="text-white font-semibold">
                          {item.skill}
                        </h4>

                        <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {answer.suggestions && (
                <div>
                  <h4 className="text-sm font-semibold text-cyan-300 mb-3">
                    Additional Suggestions
                  </h4>

                  <ul className="space-y-3">
                    {answer.suggestions.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-slate-300"
                      >
                        <span className="text-cyan-400 mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default CareerAssistant;
