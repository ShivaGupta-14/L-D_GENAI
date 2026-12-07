// fictional university data given in the assignment
export const universityInformation = [
  { topic: "attendance", information: "Students must maintain a minimum attendance of 75%." },
  { topic: "examination", information: "End-term examinations begin on December 15." },
  { topic: "fees", information: "The semester fee payment deadline is December 5." },
  { topic: "library", information: "The library is open from 8 AM to 10 PM." },
  { topic: "assignments", information: "Late submissions carry a penalty of 10% per day." },
  { topic: "scholarship", information: "Students with a CGPA above 9 are eligible to apply for a merit scholarship." }
];

// some other words people may use for the same topic
const aliases = {
  exam: "examination",
  exams: "examination",
  examinations: "examination",
  fee: "fees",
  payment: "fees",
  assignment: "assignments",
  submission: "assignments",
  scholarships: "scholarship",
};

export function getUniversityInformation(topic) {
  let key = topic.trim().toLowerCase();
  if (aliases[key]) {
    key = aliases[key];
  }

  const found = universityInformation.find((item) => item.topic === key);
  if (!found) {
    return {
      found: false,
      topic: topic,
      message: "No information available for this topic.",
    };
  }
  return { found: true, topic: found.topic, information: found.information };
}
