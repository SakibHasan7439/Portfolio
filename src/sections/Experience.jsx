import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'

const experiences = [
  {
    role: 'Junior Frontend Developer',
    company: 'ABSS Software Company',
    period: '2024 – 2026(December)',
    description:
      'Develop and maintain scalable SaaS applications and business solutions, collaborating with cross-functional teams to deliver high-quality, user-centric products while expanding into full-stack development.',
    highlights: [
      <>
        Built and maintained{' '}
        <span className="text-white font-medium">3+ ERP SaaS dashboards</span> for
        real-world business workflows.
      </>,
      <>
        Contributed to the development of{' '}
        <span className="text-white font-medium">10+ responsive web applications</span>{' '}
        using modern frontend technologies.
      </>,
      <>
        Worked extensively with{' '}
        <span className="text-white font-medium">
          React, Next.js, TypeScript, Redux Toolkit, Material UI, Tailwind CSS
        </span>
        , focusing on performance optimization, reusable components, and AI-powered
        features.
      </>,
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Edutechs',
    period: 'Jan 2023 – Jul 2023',
    description:
      'Collaborated with the development team to build ERP modules and strengthen my foundation in modern frontend development, state management, and cloud-based backend services.',
    highlights: [
      <>
        Contributed to the development of an{' '}
        <span className="text-white font-medium">ERP management system</span> used for
        business operations.
      </>,
      <>
        Built reusable UI components and managed application state using{' '}
        <span className="text-white font-medium">Redux</span>.
      </>,
      <>
        Worked with{' '}
        <span className="text-white font-medium">
          React, Firebase Firestore, Supabase, Ant Design, and Lodash
        </span>{' '}
        to implement production-ready features.
      </>,
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle subtitle="Experience" title="Work Timeline" />
        <div className="relative pl-8 md:pl-10">
          <div className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-0.5 bg-slate-700" />
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative mb-10 last:mb-0"
            >
              <div className="absolute -left-8 md:-left-10 top-6 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 border-4 border-slate-950" />
              <div className="p-6 md:p-8 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-cyan-500/20 backdrop-blur-sm transition-colors">
                <span className="text-cyan-400 font-mono text-sm">{exp.period}</span>
                <h3 className="text-xl font-semibold text-white mt-1">{exp.role}</h3>
                <p className="text-slate-400 font-medium mt-0.5">{exp.company}</p>
                <p className="text-slate-300 text-sm md:text-base mt-4 leading-relaxed">
                  {exp.description}
                </p>
                <div className="mt-5">
                  <h4 className="text-cyan-400 font-semibold text-sm uppercase tracking-wider mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-slate-300 text-sm md:text-base leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400/80 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
