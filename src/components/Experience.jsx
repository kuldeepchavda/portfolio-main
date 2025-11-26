import { Briefcase } from 'lucide-react'; // Example: Using an icon for the header

export default function Experience() {
  // Define a reusable component for a single job entry to keep the main component clean
  const JobEntry = ({ title, company, duration, description, link }) => (
    <div className="relative pl-8 sm:pl-12 pb-8 last:pb-0 group">
      
      {/* Vertical Line/Timeline Element */}
      <div className="absolute left-0 top-0 h-full w-0.5 bg-gray-200 group-hover:bg-indigo-300 transition duration-300"></div>
      
      {/* Circle/Marker Element */}
      <div className="absolute left-0 top-0 mt-1 h-3 w-3 rounded-full bg-indigo-500 border-2 border-white transform -translate-x-1/2 group-hover:bg-indigo-600 transition duration-300"></div>
      
      {/* Content */}
      <h4 className="text-xl font-semibold text-gray-900 leading-snug">{title}</h4>
      
      {/* Company Name with Optional Link */}
      <p className="text-sm font-medium text-indigo-600 mt-0.5">
        {link ? (
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:underline hover:text-indigo-700 transition duration-200"
          >
            {company}
          </a>
        ) : (
          company
        )}
      </p>

      <p className="text-xs text-gray-500 mb-3">{duration}</p>
      <p className="mt-2 text-gray-700 text-base">{description}</p>
    </div>
  );

  return (
    <section id="experience" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
      
      {/* Section Header with Icon */}
      <h3 className="text-3xl font-extrabold text-gray-900 mb-12 flex items-center">
        <Briefcase className="w-8 h-8 text-indigo-500 mr-3" />
        Professional Experience
      </h3>

      <div className="space-y-0">
        
        {/* Job 1: Slothbear Foundation - LINK ADDED */}
        <JobEntry
          title="Web-development Backend Developer"
          company="Slothbear Foundation"
          duration="July 2025"
          link="https://slothbear.wcbresearch.org/teams" // <- New link prop
          description="Built a website with a teammate for a foundation focused on forest conservation, environmental education, wildlife habitat studies, and research. Developed backend functionality and contributed to an admin-controlled management system for the platform."
        />

        {/* Job 2: WCB Research - LINK ADDED */}
        <JobEntry
          title="Web-development Specialist"
          company="WCB Research"
          duration="2024"
          link="https://wcbresearch.org" // <- New link prop
          description="Developed a website for a foundation working on forest research and educational initiatives. Implemented backend features and integrated email-based automation into the system."
        />

        {/* Job 3: ZOHAYO (LLP) - No link, renders company name only */}
        <JobEntry
          title="Backend Developer"
          company="ZOHAYO (LLP)"
          duration="June 2024"
          description="Worked as a backend developer to build prototype websites centered on social media features and job-seeking workflows. Focused on API development and system structure."
        />

      </div>
    </section>
  );
}