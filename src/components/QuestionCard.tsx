import type { Question } from "../types";

type Props = {
  question: Question;
  selectedOption: number | null;
  onSelect: (optionId: number) => void;
  showAnswer: boolean;
};

const QuestionCard = ({
  question,
  selectedOption,
  onSelect,
  showAnswer,
}: Props) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4">{question.question}</h2>

      <div className="space-y-3">
        {question.options.map((option) => {
          const isCorrect = option.id === question.correctOptionId;
          const isSelected = option.id === selectedOption;

          let styles = "border p-3 rounded-lg cursor-pointer transition";

          if (showAnswer) {
            if (isCorrect) styles += " bg-green-200 border-green-500";
            else if (isSelected) styles += " bg-red-200 border-red-500";
          } else if (isSelected) {
            styles += " bg-blue-200 border-blue-500";
          }

          return (
            <div
              key={option.id}
              className={styles}
              onClick={() => onSelect(option.id)}
            >
              {option.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
