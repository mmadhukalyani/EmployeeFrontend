import { useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { CandidateContext } from "../context/CandidateContext";

function OfferLetter() {
  const {
    candidates,
    currentCandidateId,
    acceptOffer,
    declineOffer,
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

  if (candidate.stage < 5) {
    return (
      <MainLayout>
        <h2 className="text-xl font-semibold">
          Offer not yet generated.
        </h2>
      </MainLayout>
    );
  }

  if (candidate.rejected) {
    return (
      <MainLayout>
        <h2 className="text-xl font-semibold text-red-600">
          Application Closed.
        </h2>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-white p-10 rounded-xl shadow-lg max-w-3xl">
        <h1 className="text-3xl font-bold mb-6">
          Offer Letter
        </h1>

        <p className="mb-4">
          Dear {candidate.name},
        </p>

        <p className="mb-4">
          We are pleased to offer you the position in our organization.
        </p>

        <p className="mb-6">
          Position: Software Developer  
          <br />
          Salary: ₹6,00,000 per annum  
          <br />
          Joining Date: 1 July 2026
        </p>

        {!candidate.offerAccepted ? (
          <div className="space-x-4">
            <button
              onClick={() => acceptOffer(candidate.id)}
              className="bg-green-600 text-white px-6 py-2 rounded"
            >
              Accept Offer
            </button>

            <button
              onClick={() => declineOffer(candidate.id)}
              className="bg-red-600 text-white px-6 py-2 rounded"
            >
              Decline Offer
            </button>
          </div>
        ) : (
          <div className="bg-green-100 p-6 rounded-lg mt-6">
            <h2 className="text-green-700 font-bold text-xl">
              Offer Accepted! Proceed to Onboarding.
            </h2>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default OfferLetter;
