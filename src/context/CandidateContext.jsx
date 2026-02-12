import { createContext, useState } from "react";

export const CandidateContext = createContext();

export const CandidateProvider = ({ children }) => {
  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Madhu",
      email: "madhu@gmail.com",
      stage: "Applied",
      rejected: false,
    },
  ]);

  const updateStage = (id, newStage) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, stage: newStage } : c
      )
    );
  };

  const rejectCandidate = (id) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, rejected: true } : c
      )
    );
  };

  return (
    <CandidateContext.Provider
      value={{ candidates, updateStage, rejectCandidate }}
    >
      {children}
    </CandidateContext.Provider>
  );
};
