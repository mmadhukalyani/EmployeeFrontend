import MainLayout from "../layouts/MainLayout";

function Interviews() {
  const interviews = [
    {
      type: "L1 Technical Interview",
      date: "20 June 2026",
      time: "10:00 AM",
      mode: "Online",
      interviewer: "Mr. Arjun Kumar",
      link: "https://meet.google.com/example"
    },
    {
      type: "L2 Technical Interview",
      date: "25 June 2026",
      time: "2:00 PM",
      mode: "Online",
      interviewer: "Ms. Priya Sharma",
      link: "https://meet.google.com/example"
    }
  ];

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-10">
        Interview Schedule
      </h1>

      <div className="space-y-6">
        {interviews.map((interview, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              {interview.type}
            </h2>

            <p><strong>Date:</strong> {interview.date}</p>
            <p><strong>Time:</strong> {interview.time}</p>
            <p><strong>Mode:</strong> {interview.mode}</p>
            <p><strong>Interviewer:</strong> {interview.interviewer}</p>

            {interview.mode === "Online" && (
              <a
                href={interview.link}
                target="_blank"
                className="inline-block mt-3 text-blue-600 underline"
              >
                Join Meeting
              </a>
            )}
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

export default Interviews;
