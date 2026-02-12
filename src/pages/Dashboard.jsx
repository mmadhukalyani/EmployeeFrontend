import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-10">
        Candidate Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-8">

        {/* Application Status */}
        <div
          onClick={() => navigate("/status")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition duration-300"
        >
          <h2 className="text-xl font-semibold mb-2 text-blue-600">
            Application Status
          </h2>
          <p className="text-gray-600">
            Track your hiring progress and current stage.
          </p>
        </div>

        {/* Online Test */}
        <div
          onClick={() => navigate("/online-test")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition duration-300"
        >
          <h2 className="text-xl font-semibold mb-2 text-orange-600">
            Online Test
          </h2>
          <p className="text-gray-600">
            Attend your scheduled online assessment.
          </p>
        </div>

        {/* Interviews */}
        <div
          onClick={() => navigate("/interviews")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition duration-300"
        >
          <h2 className="text-xl font-semibold mb-2 text-purple-600">
            Interviews
          </h2>
          <p className="text-gray-600">
            View interview schedules and results.
          </p>
        </div>

        {/* Offer Letter */}
        <div
          onClick={() => navigate("/offer-letter")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition duration-300"
        >
          <h2 className="text-xl font-semibold mb-2 text-indigo-600">
            Offer Letter
          </h2>
          <p className="text-gray-600">
            View and respond to your offer letter.
          </p>
        </div>

        {/* Onboarding */}
        <div
          onClick={() => navigate("/onboarding")}
          className="bg-white p-8 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition duration-300"
        >
          <h2 className="text-xl font-semibold mb-2 text-green-600">
            Onboarding
          </h2>
          <p className="text-gray-600">
            Complete onboarding tasks and documentation.
          </p>
        </div>

      </div>
    </MainLayout>
  );
}

export default Dashboard;
