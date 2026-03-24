import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p className="text-gray-300">
              &copy; {new Date().getFullYear()} Gattikoppula Hari Priya. All rights reserved.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://www.linkedin.com/in/hari-priya-gattikoppula-7165ba277/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-indigo-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="https://github.com/HariPriya-2004"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-indigo-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;