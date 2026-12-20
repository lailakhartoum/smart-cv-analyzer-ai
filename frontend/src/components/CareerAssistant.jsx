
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
    <section className="mt-10 bg-[#171326] border border-purple-500/20 rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-purple-500/15 p-3 rounded-xl">
          <BrainCircuit size={26} className="text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">
            AI Career Assistant
          </h2>
          <p className="text-sm text-gray-400">
            Get career advice based on your uploaded CV.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 my-5">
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
            className="text-sm text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 hover:bg-purple-500/20 transition"
          >
            {item}
          </button>
        ))}
      </div>

      <form onSubmit={handleAsk} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask something about your CV or career..."
          className="flex-1 min-w-0 bg-[#100D1C] border border-purple-500/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-semibold transition"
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
        <p className="mt-4 text-red-400 text-sm">{error}</p>
      )}

      {answer && (
        <div className="mt-6 bg-[#100D1C] border border-purple-500/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={19} className="text-purple-400" />
            <h3 className="font-semibold text-purple-300">
              Assistant Response
            </h3>
          </div>

          <p className="text-gray-300 mb-4">{answer.message}</p>

          {answer.skills && (
            <div className="flex flex-wrap gap-2">
              {answer.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-purple-500/15 text-purple-300 border border-purple-500/20 px-3 py-2 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {answer.careers && (
            <div className="flex flex-wrap gap-2">
              {answer.careers.map((career) => (
                <span
                  key={career}
                  className="bg-purple-500/15 text-purple-300 border border-purple-500/20 px-3 py-2 rounded-lg text-sm"
                >
                  {career}
                </span>
              ))}
            </div>
          )}

          {answer.recommendations && (
            <div className="space-y-3">
              {answer.recommendations.map((item) => (
                <div
                  key={item.skill}
                  className="border border-purple-500/20 rounded-lg p-4"
                >
                  <h4 className="text-purple-300 font-semibold">
                    {item.skill}
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          )}

          {answer.suggestions && (
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {answer.suggestions.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

export default CareerAssistant;
