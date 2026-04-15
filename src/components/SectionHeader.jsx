import { memo } from 'react'

/**
 * SectionHeader — consistent section heading pattern
 */
const SectionHeader = memo(function SectionHeader({ label, title, subtitle, center = true }) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      <span className={`section-label ${center ? 'justify-center' : ''}`}>{label}</span>
      <h2
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-heading)', letterSpacing: '-0.02em' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-lg max-w-2xl mx-auto"
          style={{ color: 'var(--color-text)', lineHeight: 1.7 }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
})

export default SectionHeader
