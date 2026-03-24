import { Code, Database, Cpu, Layout } from 'lucide-react';

const skills = [
  {
    category: "Frontend Development",
    icon: <Layout className="text-indigo-600" size={24} />,
    items: ["HTML", "CSS", "JavaScript", "React (Basic)", "Tailwind CSS"]
  },
  {
    category: "Backend Development",
    icon: <Cpu className="text-indigo-600" size={24} />,
    items: ["PHP", "MySQL"]
  },
  {
    category: "Programming",
    icon: <Code className="text-indigo-600" size={24} />,
    items: ["Java", "Python", "SQL"]
  },
  {
    category: "Tools & Technologies",
    icon: <Database className="text-indigo-600" size={24} />,
    items: ["Git", "Pandas", "AWS S3"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">My Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                {skill.icon}
                <h3 className="text-xl font-semibold ml-3">{skill.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span key={i} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;