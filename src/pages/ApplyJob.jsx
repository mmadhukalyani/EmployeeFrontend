import { useState } from "react";
import Navbar from "../components/Navbar";

function ApplyJob() {
  const [role, setRole] = useState("");
  const [resume, setResume] = useState("");

  const handleApply = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex justify-center mt-10">
        <div className="bg-white p-8 rounded-xl shadow-md w-96">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Apply for Job
          </h2>

          <form onSubmit={handleApply} className="space-y-4">
            <div>
              <label className="block mb-1">Select Role</label>
              <select
                className="w-full border p-2 rounded"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="">-- Select --</option>
                <option value="Intern">Intern</option>
                <option value="Fresher">Fresher</option>
              </select>
            </div>

            <div>
              <label className="block mb-1">Resume</label>
              <input
                type="text"
                className="w-full border p-2 rounded"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyJob;
