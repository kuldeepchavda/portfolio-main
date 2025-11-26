import { BookOpen } from 'lucide-react'; // Example: Importing an icon for the header

export default function Education() {
  // Define a reusable component for a single education entry
  const EducationEntry = ({ degree, institution, duration, details, highlight }) => (
    <div className="relative pl-8 sm:pl-12 pb-8 last:pb-0 group">
      
      {/* Vertical Line/Timeline Element - Consistent with Experience */}
      <div className="absolute left-0 top-0 h-full w-0.5 bg-gray-200 group-hover:bg-indigo-300 transition duration-300"></div>
      
      {/* Circle/Marker Element - Consistent with Experience */}
      <div className="absolute left-0 top-0 mt-1 h-3 w-3 rounded-full bg-indigo-500 border-2 border-white transform -translate-x-1/2 group-hover:bg-indigo-600 transition duration-300"></div>
      
      {/* Content */}
      <h4 className="text-xl font-semibold text-gray-900 leading-snug">{degree}</h4>
      <p className="text-sm font-medium text-indigo-600 mt-0.5">{institution}</p>
      <p className="text-xs text-gray-500 mb-3">{duration}</p>
      <p className="mt-2 text-gray-700 text-base">
        {details}  
        {highlight && (
            <span className="ml-2 font-bold text-gray-800 border-l-2 border-black   pl-2">
                 {highlight}
            </span>
        )}
      </p>
    </div>
  );

  return (
    <section id="education" className="mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
      
      {/* Section Header with Icon */}
      <h3 className="text-3xl font-extrabold text-gray-900 mb-12 flex items-center">
        <BookOpen className="w-8 h-8 text-indigo-500 mr-3" />
        Education & Qualifications
      </h3>

      <div className="space-y-0">
        
        {/* Education 1: B.Tech */}
        <EducationEntry
          degree="B.Tech in Computer Engineering"
          institution="Government Engineering College, Rajkot"
          duration="2023 - Present"
          details="Focusing on core computer science principles, software architecture, and algorithm design."
          highlight="CPI: 7.23"
        />

        {/* Education 2: BS Data Science */}
        <EducationEntry
          degree="B.S. in Data Science"
          institution="IIT Madras (Online Program)"
          duration="2023 - Present"
          details="Gaining expertise in statistical modeling, machine learning, and data analysis using Python."
          highlight="CGPA: 7.43"
        />

      </div>
    </section>
  );
}