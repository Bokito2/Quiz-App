import { useState } from "react";
import { questions } from "./data";
import QuestionCard from "./components/QuestionCard";

function App() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionId: number, optionId: number) => {
    if (submitted) return;
    setAnswers({ ...answers, [questionId]: optionId });
  };

  const score = questions.reduce((total, q) => {
    return q.correctOptionId === answers[q.id] ? total + 1 : total;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-300 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Quiz App</h1>

        {questions.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            selectedOption={answers[q.id] ?? null}
            onSelect={(optionId) => handleSelect(q.id, optionId)}
            showAnswer={submitted}
          />
        ))}

        {!submitted ? (
          <button
            onClick={() => setSubmitted(true)}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Submit Quiz
          </button>
        ) : (
          <div className="text-center mt-6">
            <p className="text-xl font-semibold">
              Your Score: {score} / {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
