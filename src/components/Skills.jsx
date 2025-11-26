import { Zap } from 'lucide-react'; // Icon for the header

// Reusable component for a skill tag
const SkillTag = ({ skill }) => (
  <span className="inline-block bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1 rounded-full border border-indigo-200 shadow-sm transition duration-300 hover:bg-indigo-100 hover:shadow-md cursor-default">
    {skill}
  </span>
);

// Reusable component for a skills category block
const SkillCategory = ({ title, skills }) => (
  <div className="mb-8">
    <h4 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-indigo-100 pb-2">
      {title}
    </h4>
    <div className="flex flex-wrap gap-3">
      {skills.map(skill => (
        <SkillTag key={skill} skill={skill} />
      ))}
    </div>
  </div>
);

export default function Skills() {
  const categories = [
    {
      title: "Frontend & Web",
      skills: ["React.js", "HTML5 / CSS3", "Tailwind CSS", "JavaScript ES6+", "Responsive Design"],
    },
    {
      title: "Backend & System",
      skills: ["Node.js", "Express.js", "Socket.IO", "REST APIs", "Database Design"],
    },
    {
      title: "Data Science & ML",
      skills: ["Python", "Machine Learning", "NumPy", "Pandas", "Scikit-learn", "Statistical Modeling"],
    },
  ];

  return (
    <section id="skills" className="mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
      
      {/* Section Header with Icon */}
      <h3 className="text-3xl font-extrabold text-gray-900 mb-12 flex items-center">
        <Zap className="w-8 h-8 text-indigo-500 mr-3" />
        Technical Skills
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {categories.map(category => (
          <SkillCategory 
            key={category.title} 
            title={category.title} 
            skills={category.skills} 
          />
        ))}
      </div>
      
    </section>
  );
}