import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'

const sections = [
  {
    label: '01',
    title: 'Current Position',
    content: (
      <>
        I&apos;m a{' '}
        <span className="text-cyan-400 font-medium">Junior Frontend Developer</span>{' '}
        currently expanding my expertise toward{' '}
        <span className="text-cyan-400 font-medium">Full-Stack Development</span>. I enjoy
        creating intuitive user interfaces, writing clean and maintainable code, and
        continuously improving my skills across both frontend and backend development.
      </>
    ),
  },
  {
    label: '02',
    title: 'Skills & Stack',
    content: (
      <>
        Building scalable, user-focused web applications with modern technologies including{' '}
        <span className="text-white font-medium">React</span>,{' '}
        <span className="text-white font-medium">Next.js</span>,{' '}
        <span className="text-white font-medium">TypeScript</span>,{' '}
        <span className="text-white font-medium">Node.js</span>,{' '}
        <span className="text-white font-medium">Postgres</span>,{' '}
        <span className="text-white font-medium">Prisma</span>,{' '} I&apos;m passionate
        about learning modern software architecture, performance optimization, and building
        products that deliver real value.
      </>
    ),
  },
  {
    label: '03',
    title: 'Future Goal',
    content: (
      <>
        My long-term goal is to become a highly skilled{' '}
        <span className="text-cyan-400 font-medium">Software Engineer</span> who not only
        builds reliable and scalable applications but also grows into a{' '}
        <span className="text-cyan-400 font-medium">technical leader</span>, contributing
        to impactful projects while mentoring and collaborating with teams.
      </>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle subtitle="About Me" title="Who I Am" />
        <div className="space-y-5">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 md:p-8 rounded-2xl bg-slate-800/30 border border-slate-700/50 backdrop-blur-sm hover:border-cyan-500/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-cyan-400 font-mono text-sm">{section.label}</span>
                <h3 className="text-lg font-semibold text-white">{section.title}</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                {section.content}
              </p>
              <div className="absolute top-0 left-0 w-1 h-16 rounded-r bg-gradient-to-b from-cyan-400 to-blue-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
