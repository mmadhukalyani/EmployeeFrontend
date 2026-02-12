import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function EmployeeDashboard() {
  const navigate = useNavigate();

  // Dummy candidate data (Frontend only)
  const candidates = [
    {
      id: 1,
      name: "Madhu",
      email: "madhu@gmail.com",
      stage: "Online Test",
      status: "Pending",
    },
    {
      id: 2,
      name: "Arun",
      email: "arun@gmail.com",
      stage: "Interview",
      status: "Selected",
    },
    {
      id: 3,
      name: "Priya",
      email: "priya@gmail.com",
      stage: "Application Review",
      status: "Rejected",
    },
  ];

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-8">
        Employee Dashboard
      </h1>

      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-6">
          Candidate List
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Stage</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((candidate) => (
              <tr
                key={candidate.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="py-3 font-medium">
                  {candidate.name}
                </td>
                <td>{candidate.email}</td>
                <td>{candidate.stage}</td>
                <td>{candidate.status}</td>
                <td>
                  <button
                    onClick={() =>
                      navigate(`/candidate-profile/${candidate.id}`)
                    }
                    className="text-blue-600 hover:underline"
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default EmployeeDashboard;
