import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Button from './Button'

export default function ProjectCard({ title, liveUrl, image, index, onView }) {
  const imgRef = useRef(null)
  const [scrollDistance, setScrollDistance] = useState(0)

  const PREVIEW_HEIGHT = 240 

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    const calcDistance = () => {
      const naturalRatio = img.naturalHeight / img.naturalWidth
      const renderedWidth = img.clientWidth
      const fullHeight = renderedWidth * naturalRatio
      setScrollDistance(Math.max(fullHeight - PREVIEW_HEIGHT, 0))
    }

    if (img.complete) calcDistance()
    else img.addEventListener('load', calcDistance)

    window.addEventListener('resize', calcDistance)
    return () => {
      img.removeEventListener('load', calcDistance)
      window.removeEventListener('resize', calcDistance)
    }
  }, [image])

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group pt-14"
    >
      <div className="relative rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/20 backdrop-blur-sm transition-all duration-300 px-4 pb-6">
        <div className="-mt-14 mb-5">
          <div className="h-[240px] overflow-hidden rounded-xl shadow-xl shadow-black/40 ring-1 ring-slate-700/50">
            <img
              ref={imgRef}
              src={image}
              alt={title}
              className="w-full h-auto"
              style={{
                transform: 'var(--hover-shift, translateY(0))',
                transition: 'transform 3s linear',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.setProperty(
                  '--hover-shift',
                  `translateY(-${scrollDistance}px)`
                )
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--hover-shift', 'translateY(0)')
              }}
            />
          </div>
        </div>
        <div className="px-2">
        {(() => {
  const match = title.match(/^(.*?)\s*\((.*)\)$/)
  const mainTitle = match ? match[1] : title
  const subtitle = match ? match[2] : null

  return (
    <h3 className="text-xl font-semibold text-white mb-5 whitespace-nowrap overflow-hidden text-ellipsis">
      {mainTitle}
      {subtitle && (
        <span className="text-sm italic font-normal text-cyan-400/70 ml-2">
          ({subtitle})
        </span>
      )}
    </h3>
  )
})()}
          <div className="flex items-center gap-3">
            {liveUrl && (
              <Button href={liveUrl} variant="primary" className="text-sm">
                Live
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </Button>
            )}
            <button
              type="button"
              onClick={onView}
              aria-label={`View details for ${title}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}