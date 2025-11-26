export default function Header() {
  return (
    <header className="  fixed top-0 left-0 right-0 z-10 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className=" w-full sm:w-10/12   mx-auto px-6 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
        {/* Logo/Name - More refined typography and color */}
        <a href="#" className="text-3xl font-extrabold text-gray-900 tracking-tight transition duration-300 hover:text-indigo-600">
          KULDEEP CHAVADA
        </a>
        
        {/* Navigation - Better spacing, subtle hover effects, and slightly larger text */}
        <nav className="hidden md:block space-x-8 text-base font-medium">
          <a href="#experience" className="text-indigo-600 hover:text-indigo-900 transition duration-300 ease-in-out">Experience</a>
          <a href="#education" className="text-indigo-600 hover:text-indigo-900 transition duration-300 ease-in-out">Education</a>
          <a href="#skills" className="text-indigo-600 hover:text-indigo-900 transition duration-300 ease-in-out">Skills</a>
        </nav>
        
        {/* Optional: Add a subtle contact button/CTA */}
        <a 
          href="#contact" 
          className="hidden lg:inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white   bg-indigo-600 hover:bg-indigo-700 transition duration-300 ease-in-out shadow-md"
        >
          Contact Me
        </a>
        
        {/* Mobile menu button placeholder would go here */}
      </div>
    </header>
  );
}