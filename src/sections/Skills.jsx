import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import {
  SiJavascript, SiReact, SiNextdotjs, SiTailwindcss, SiRedux, SiFirebase,
  SiMui, SiExpress, SiTypescript, SiNodedotjs, SiMysql, SiPostgresql,
  SiPrisma, SiMongodb, SiShadcnui, SiAntdesign, SiMongoose, SiSupabase,
  SiCplusplus,
} from 'react-icons/si'

const strong = [
  'JavaScript', 'React', 'NextJS','TypeScript', 'NodeJS',  'ExpressJS', 'MySQL', 'PostgreSQL', 'Prisma ORM', 'Tailwind', 'Redux', 'Firebase', 'Material UI'
]
const intermediate = [
  'MongoDB', 'Firestore', 'Shadcn', 'Ant Design',
]
const basic = [
  'Mongoose', 'Supabase', 'C++',
]

// icon component + official brand color for each skill
const skillMeta = {
  JavaScript:    { Icon: SiJavascript,  color: '#F7DF1E' },
  React:         { Icon: SiReact,       color: '#61DAFB' },
  NextJS:        { Icon: SiNextdotjs,   color: '#FFFFFF' },
  Tailwind:      { Icon: SiTailwindcss, color: '#06B6D4' },
  Redux:         { Icon: SiRedux,       color: '#764ABC' },
  Firebase:      { Icon: SiFirebase,    color: '#FFCA28' },
  'Material UI': { Icon: SiMui,         color: '#007FFF' },
  ExpressJS:     { Icon: SiExpress,     color: '#FFFFFF' },
  TypeScript:    { Icon: SiTypescript,  color: '#3178C6' },
  NodeJS:        { Icon: SiNodedotjs,   color: '#5FA04E' },
  MySQL:         { Icon: SiMysql,       color: '#4479A1' },
  PostgreSQL:    { Icon: SiPostgresql,  color: '#4169E1' },
  'Prisma ORM':  { Icon: SiPrisma,      color: '#2D3748' },
  MongoDB:       { Icon: SiMongodb,     color: '#47A248' },
  Firestore:     { Icon: SiFirebase,    color: '#FFCA28' },
  Shadcn:        { Icon: SiShadcnui,    color: '#FFFFFF' },
  'Ant Design':  { Icon: SiAntdesign,   color: '#0170FE' },
  Mongoose:      { Icon: SiMongoose,    color: '#880000' },
  Supabase:      { Icon: SiSupabase,    color: '#3ECF8E' },
  'C++':         { Icon: SiCplusplus,   color: '#00599C' },
}

function SkillGrid({ items, level, startIndex }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((name, i) => {
        const meta = skillMeta[name]
        const Icon = meta?.Icon
        return (
          <SkillCard
            key={name}
            name={name}
            level={level}
            icon={() =>
              Icon ? (
                <Icon size={40} style={{ color: meta.color }} />
              ) : (
                <span className="text-4xl">•</span>
              )
            }
            index={startIndex + i}
          />
        )
      })}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-925/50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Skills" title="What I Work With" />
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="space-y-12">
          <div>
            <h3 className="text-cyan-400 font-semibold text-sm uppercase tracking-wider mb-4">Strong</h3>
            <SkillGrid items={strong} level="Strong" startIndex={0} />
          </div>
          <div>
            <h3 className="text-blue-400 font-semibold text-sm uppercase tracking-wider mb-4">Intermediate</h3>
            <SkillGrid items={intermediate} level="Intermediate" startIndex={strong.length} />
          </div>
          <div>
            <h3 className="text-slate-400 font-semibold text-sm uppercase tracking-wider mb-4">Basic</h3>
            <SkillGrid items={basic} level="Basic" startIndex={strong.length + intermediate.length} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}