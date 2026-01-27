exports.calculateMatch = (jobSkills = [], resumeSkills = []) => {
  const jobSet = new Set(jobSkills.map((s) => s.toLowerCase()));
  const resumeSet = new Set(resumeSkills.map((s) => s.toLowerCase()));

  const matched = [];

  for (let skill of jobSet) {
    if (resumeSet.has(skill)) {
      matched.push(skill);
    }
  }

  const matchScore =
    jobSet.size === 0 ? 0 : Math.round((matched.length / jobSet.size) * 100);

  return {
    matchScore,
    matchedSkills: matched,
  };
};
