import "./HighlightResume.css";
const HighlightResume = ({ text, missingSkills, matchedSkills }) => {
  if (!text) return null;

  let highlighted = text;

  // highlight matched skills (green)
  matchedSkills.forEach((skill) => {
    const regex = new RegExp(`(${skill})`, "gi");
    highlighted = highlighted.replace(
      regex,
      `<span class="highlight-green">$1</span>`,
    );
  });

  // highlight missing skills (red)
  missingSkills.forEach((skill) => {
    const regex = new RegExp(`(${skill})`, "gi");
    highlighted = highlighted.replace(
      regex,
      `<span class="highlight-red">$1</span>`,
    );
  });

  return (
    <div
      className="resume-box"
      dangerouslySetInnerHTML={{ __html: highlighted }}
    />
  );
};

export default HighlightResume;
