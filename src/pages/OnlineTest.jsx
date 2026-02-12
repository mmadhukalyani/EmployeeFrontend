import { useState, useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { CandidateContext } from "../context/CandidateContext";

function OnlineTest() {
  const {
    candidates,
    currentCandidateId,
    submitOnlineTest,
  } = useContext(CandidateContext);

  const candidate = candidates.find(
    (c) => c.id === currentCandidateId
  );

  const mcqs = [
    {
      question: "Which language is used in React?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: "JavaScript",
    },
    {
      question: "What is useState?",
      options: [
        "Hook",
        "Component",
        "Library",
        "Database",
      ],
      answer: "Hook",
    },
    {
      question: "Which company created React?",
      options: ["Google", "Facebook", "Amazon", "Apple"],
      answer: "Facebook",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [codeAnswer, setCodeAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState("");

  if (!candidate) {
    return (
      <MainLayout>
        <p>Please login as candidate.</p>
      </MainLayout>
    );
  }

  const handleOptionSelect = (index, option) => {
    setAnswers({
      ...answers,
      [index]: option,
    });
  };

  const handleSubmit = () => {
    let score = 0;

    mcqs.forEach((q, index) => {
      if (answers[index] === q.answer) {
        score++;
      }
    });

    const passed =
      score >= 2 && codeAnswer.trim().length > 10;

    if (passed) {
      submitOnlineTest(candidate.id, true);
      setResult("Passed");
    } else {
      submitOnlineTest(candidate.id, false);
      setResult("Failed");
    }

    setSubmitted(true);
  };

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">
        Online Test
      </h1>

      {!submitted ? (
        <div className="bg-white p-8 rounded-xl shadow-lg space-y-8">

          {/* MCQ Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              MCQ Section
            </h2>

            {mcqs.map((q, index) => (
              <div key={index} className="mb-6">
                <p className="font-medium mb-2">
                  {index + 1}. {q.question}
                </p>

                {q.options.map((option, i) => (
                  <div
                    key={i}
                    onClick={() =>
                      handleOptionSelect(index, option)
                    }
                    className={`p-2 border rounded mb-2 cursor-pointer ${
                      answers[index] === option
                        ? "bg-blue-100 border-blue-500"
                        : "bg-gray-50"
                    }`}
                  >
                    {option}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Coding Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Coding Question
            </h2>

            <p className="mb-2">
              Write a function to reverse a string in JavaScript.
            </p>

            <textarea
              value={codeAnswer}
              onChange={(e) =>
                setCodeAnswer(e.target.value)
              }
              className="w-full border p-4 rounded-lg"
              rows="6"
              placeholder="Write your code here..."
            />
          </div>

          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            Submit Test
          </button>

        </div>
      ) : (
        <div
          className={`p-8 rounded-xl shadow-lg text-center ${
            result === "Passed"
              ? "bg-green-100"
              : "bg-red-100"
          }`}
        >
          <h2 className="text-2xl font-bold">
            You {result} the Test
          </h2>
        </div>
      )}
    </MainLayout>
  );
}

export default OnlineTest;
