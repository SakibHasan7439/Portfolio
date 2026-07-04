import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import healthPointImage from '../assets/doctors-appointment.png'
import petShopImage from '../assets/pet-shop.png'
import gadgetHeavenImage from '../assets/gadget-heaven.png'

const projects = [
  {
    title: 'Health-Point (AI Healthcare Platform)',
    shortDescription:
      'A role-based AI-powered healthcare management platform for patients, doctors, and administrators.',
    purpose:
      'Health-Point was built to simplify healthcare management by allowing patients to book appointments, consult doctors, and manage their medical information while providing healthcare providers with an efficient administration system.',
    targetUsers: ['Patients', 'Doctors', 'Hospital Administrators'],
    myContribution: [
      'Developed the landing page and dashboard UI.',
      'Built multiple dashboard modules and protected routes.',
      'Implemented responsive layouts and reusable components.',
      'Optimized application performance and user experience.',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
    ],
    liveUrl: 'https://healthpoint-center.vercel.app/',
    githubUrl: null,
    image: healthPointImage,
  },
  {
    title: 'Adopt Your Pet',
    shortDescription:
      'A pet adoption platform that helps connect rescued animals with potential adopters.',
    purpose:
      'The platform was created to make the pet adoption process easier by allowing users to browse available pets and learn about adoption opportunities.',
    targetUsers: ['Animal lovers', 'Pet adopters', 'Animal shelters'],
    myContribution: [
      'Designed and developed the complete frontend.',
      'Created responsive pages.',
      'Implemented filtering and navigation.',
    ],
    tech: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://benevolent-marigold-f64119.netlify.app/',
    githubUrl: 'https://github.com/SakibHasan7439/pet-adoption-service',
    image: petShopImage,
  },
  {
    title: 'Gadget Heavy',
    shortDescription:
      'A responsive gadget e-commerce website for browsing and exploring electronic products.',
    purpose:
      'The project was developed to practice building a modern e-commerce interface with reusable React components and an engaging shopping experience.',
    targetUsers: ['Online shoppers', 'Tech enthusiasts'],
    myContribution: [
      'Developed the entire React application.',
      'Implemented reusable UI components.',
      'Built responsive layouts using DaisyUI.',
    ],
    tech: ['React', 'DaisyUI', 'Tailwind CSS'],
    liveUrl: 'https://effulgent-gingersnap-0cf70b.netlify.app/',
    githubUrl: 'https://github.com/SakibHasan7439/Gadget-Heaven',
    image: gadgetHeavenImage,
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="py-24 px-6 bg-slate-925/50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Projects" title="What I Built" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              liveUrl={project.liveUrl}
              image={project.image}
              index={i}
              onView={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
