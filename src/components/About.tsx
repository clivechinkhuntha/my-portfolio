
// src/components/About.tsx
'use client'

import { Code2, Palette, Rocket } from 'lucide-react'

const About = () => {
  const skills = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces with modern frameworks.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Creating beautiful and intuitive user experiences with attention to detail.",
      technologies: ["Figma", "Adobe XD", "User Research", "Prototyping"]
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Full Stack Solutions",
      description: "Developing end-to-end web applications with robust backend systems.",
      technologies: ["Node.js", "MongoDB", "REST APIs", "Authentication"]
    }
  ]

  return (
  <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">About Me</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Passionate developer with expertise in modern web technologies and a love for creating amazing digital experiences.
          </p>
        </div>

        {/* Main About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Hello! I'm Clive Chinkhuntha</h3>
            <div className="space-y-4 text-gray-600">
              <p>
                I'm a full-stack developer specializing in building exceptional digital experiences. 
                Currently, I'm focused on creating accessible, human-centered products.
              </p>
              <p>
                My journey in web development started 2 years ago, and since then I've been passionate 
                about creating solutions that make a difference.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                or enjoying outdoor activities.
              </p>
            </div>
          </div>

          {/* Skills Highlights */}
          <div className="grid gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="text-blue-600 mr-4">
                    {skill.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800">{skill.title}</h4>
                </div>
                <p className="text-gray-600 mb-3">{skill.description}</p>
                <div className="flex flex-wrap gap-2">
                  {skill.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-white text-gray-700 text-sm rounded-full border">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-blue-50 rounded-lg p-6">
            <div className="text-2xl font-bold text-blue-600 mb-2">5+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="bg-green-50 rounded-lg p-6">
            <div className="text-2xl font-bold text-green-600 mb-2">2+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-6">
            <div className="text-2xl font-bold text-purple-600 mb-2">5+</div>
            <div className="text-gray-600">Technologies</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-6">
            <div className="text-2xl font-bold text-orange-600 mb-2">100%</div>
            <div className="text-gray-600">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About