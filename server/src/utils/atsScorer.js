const SECTION_KEYWORDS = [
  "education",
  "experience",
  "projects",
  "skills",
  "certifications",
  "summary",
];

exports.calculateATSScore = (parsedText, skills = []) => {
  let score = 0;

  const text = parsedText.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  /* 1️⃣ Skills count (40 points) */
  const skillsCount = skills.length;
  const skillsScore = Math.min(skillsCount * 5, 40);
  score += skillsScore;

  /* 2️⃣ Resume length (20 points) */
  let lengthScore = 0;
  if (wordCount >= 300 && wordCount <= 900) {
    lengthScore = 20;
  } else if (wordCount >= 200) {
    lengthScore = 10;
  }
  score += lengthScore;

  /* 3️⃣ Section presence (20 points) */
  const sectionsFound = SECTION_KEYWORDS.filter((section) =>
    text.includes(section)
  );
  const sectionScore = Math.min(sectionsFound.length * 5, 20);
  score += sectionScore;

  /* 4️⃣ Keyword density (20 points) */
  const keywordHits = skills.reduce((count, skill) => {
    const regex = new RegExp(`\\b${skill}\\b`, "gi");
    return count + (text.match(regex)?.length || 0);
  }, 0);

  const densityScore = keywordHits >= 15 ? 20 : keywordHits >= 8 ? 10 : 0;
  score += densityScore;

  return {
    atsScore: Math.min(score, 100),
    metrics: {
      skillsCount,
      wordCount,
      sectionsFound,
    },
  };
};
