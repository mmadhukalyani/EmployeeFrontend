import { useParams } from "react-router-dom";
import { useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { CandidateContext } from "../context/CandidateContext";

function CandidateProfile() {
  const { id } = useParams();
  const { candidates, stages } = useContext(CandidateContext);

  // 🔥 Safe matching using == (handles string/number automatically)
  const candidate = candidates.find(
    (c) => c.id == id
  );

  if (!candidate) {
    return (
      <MainLayout>
        <div className="p-10">
          <h2 className="text-xl font-bold">
            Candidate not found.
          </h2>
          <p className="text-gray-500 mt-2">
            Debug: URL ID = {id}
          </p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-10">
        <h1 className="text-3xl font-bold mb-6">
          Candidate Profile
        </h1>

        <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">

          <p><strong>Name:</strong> {candidate.name}</p>
          <p><strong>Email:</strong> {candidate.email}</p>

          <p>
            <strong>Stage:</strong>{" "}
            {candidate.rejected
              ? "Rejected"
              : stages[candidate.stage]}
          </p>

          <p>
            <strong>Offer Accepted:</strong>{" "}
            {candidate.offerAccepted ? "Yes" : "No"}
          </p>

        </div>
      </div>
    </MainLayout>
  );
}

export default CandidateProfile;
