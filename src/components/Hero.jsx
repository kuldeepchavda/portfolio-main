import { Mail, Phone, Globe, GithubIcon, TwitterIcon, Linkedin } from 'lucide-react'; // Example: Importing icons for professionalism

export default function Hero() {
  return (
    // Adjust padding to account for the fixed header (if used) and increase space
    <section className=" mx-auto px-6 sm:px-8 lg:px-12 pt-28 pb-20 sm:pt-36 sm:pb-24">
      
      <div className="flex flex-col align-center lg:flex-row items-center lg:items-start gap-12 sm:gap-16">
        
        {/* Profile Image - Larger, more prominent, and subtle ring/shadow effect */}
        <div className="shrink-0">
          <img
            // Assuming '/profile.jpg' is the path to your image
            src="/profile.jpg" 
            alt="Profile of Kuldeep Chavda"
            className="w-48 h-48 sm:w-80 sm:h-80 rounded-full object-cover border-4 border-indigo-50 ring-4 ring-gray-100 shadow-xl"
          />
        </div>

        {/* Text Content */}
        <div className="md:pt-4 text-center md:text-left">
          
          {/* Main Title/Role - Stronger hierarchy and color */}
          <span className="text-base font-medium text-indigo-600 uppercase tracking-wider mb-2 block">
            Hello, I'm Kuldeep Chavda
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Backend-Focused Web Developer
          </h1>
          
          {/* Summary/Pitch - Improved readability and flow */}
          <p className="text-lg text-gray-700 max-w-2xl mb-8">
            Specializing in <u> <i>API design</i></u>, <u><i>real-time features</i></u> , and robust  <u><i>system architecture</i></u>. I build clean, high-performance, and maintainable systems, delivering efficient solutions without unnecessary complexity.
          </p>

          {/* Contact Details - Organized with icons and better spacing */}
          <div className="inline-flex flex-col space-y-3 text-base text-gray-700">
            <p className="flex items-center">
              <Phone className="w-5 h-5 text-indigo-500 mr-3 shrink-0" />
               +91 6358901153
            </p>
            <p className="flex items-center">
              <Mail className="w-5 h-5 text-indigo-500 mr-3 shrink-0" />
               23f3002284@ds.study.iitm.ac.in
            </p>
            <p className="flex items-center">
              <Globe className="w-5 h-5 text-indigo-500 mr-3 shrink-0" />
               www.greatsiteaddress.com
            </p>
            <p className="flex items-center">
              <GithubIcon className="w-5 h-5 text-indigo-500 mr-3 shrink-0" />
               https://github.com/kuldeepchavda
            </p>
            <p className="flex items-center">
              <Linkedin className="w-5 h-5 text-indigo-500 mr-3 shrink-0" />
               https://www.linkedin.com/in/kuldeepchavda/
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}