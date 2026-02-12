import { useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { CandidateContext } from "../context/CandidateContext";

function Status() {
  const {
    candidates,
    stages,
    currentCandidateId,
  } = useContext(CandidateContext);

  const candidate = candidates.find(
    (c) => c.id === currentCandidateId
  );

  if (!candidate) {
    return (
      <MainLayout>
        <p>Please login as candidate.</p>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">
        {candidate.name}'s Application Status
      </h1>

      {candidate.rejected ? (
        <div className="bg-red-100 p-8 rounded-xl shadow-md text-center">
          <h2 className="text-2xl font-bold text-red-600">
            Application Rejected
          </h2>
        </div>
      ) : (
        <div className="relative border-l-4 border-gray-300 ml-6">
          {stages.map((stage, index) => (
            <div key={index} className="mb-10 ml-6 relative">

              <div
                className={`absolute -left-10 top-1 w-6 h-6 rounded-full border-4 ${
                  index < candidate.stage
                    ? "bg-green-500 border-green-500"
                    : index === candidate.stage
                    ? "bg-blue-500 border-blue-500"
                    : "bg-white border-gray-300"
                }`}
              ></div>

              <div className="p-6 bg-white rounded-xl shadow-md">
                <h2 className="text-lg font-semibold">
                  {stage}
                </h2>
              </div>

            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
}

export default Status;
