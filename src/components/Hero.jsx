import { Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-16 px-4">
      <div className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          I'm <span className="text-indigo-600">Gattikoppula Hari Priya</span>
        </h1>
        <h2 className="text-2xl md:text-3xl text-gray-600 mb-8">
  Full Stack Developer (Fresher)
</h2>

<p className="text-lg text-gray-500 mb-6">
  I build full-stack web applications using PHP, MySQL, HTML, CSS, and JavaScript.
</p>

<p className="text-lg text-gray-500 mb-8">
  Currently exploring React and data engineering concepts.
</p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/hari-priya-gattikoppula-7165ba277/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors"
          >
            <Linkedin className="mr-2" /> LinkedIn
          </a>
          <a
            href="https://github.com/HariPriya-2004"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg flex items-center transition-colors"
          >
            <Github className="mr-2" /> GitHub
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=gharipriya524@gmail.com"
            target="_blank"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg flex items-center transition-colors"
          >
            <Mail className="mr-2" /> Email Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;