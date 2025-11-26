import { Github, Linkedin, Mail } from 'lucide-react'; // Example: Importing icons

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  // Define your professional social links here
  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "GitHub", href: "#", icon: Github },
    { name: "Email", href: "mailto:23f3002284@ds.study.iitm.ac.in", icon: Mail },
  ];

  return (
    // Increased padding, slightly darker background color, and subtle shadow for separation
    <footer className="   border-t border-gray-200 py-10 sm:py-12">
      <div className=" mx-auto px-6 sm:px-8 lg:px-12 flex flex-col items-center justify-center">
        
        {/* Social Links / Call-to-Action */}
        <div className="flex space-x-6 mb-6">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a 
              key={name}
              href={href} 
              target="_blank"
              rel="noopener noreferrer"
              title={`Connect on ${name}`}
              className="text-gray-500 hover:text-indigo-600 transition duration-300 ease-in-out"
            >
              <Icon className="w-6 h-6" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-600">
          © {currentYear} Kuldeep Chavda. All rights reserved.
        </p>

        {/* Optional: Design credit (professional standard) */}
        <p className="text-xs text-gray-400 mt-1">
          Developed with React & Tailwind CSS.
        </p>
        
      </div>
    </footer>
  );
}