import { useState } from 'react'
import { experience } from '../content.js'
import DetailModal from '../components/DetailModal.jsx'
import './Pages.css'

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(null)
  const open = openIndex === null ? null : experience[openIndex]

  return (
    <div className="page page--wide">
      <h1 className="page__title">experience</h1>

      {experience.map((job, i) => {
        const hasArticle = job.article?.length > 0

        return (
          <article
            key={i}
            className={hasArticle ? 'entry entry--open' : 'entry'}
            onClick={hasArticle ? () => setOpenIndex(i) : undefined}
          >
            {job.logo && (
              <img className="entry__logo" src={job.logo} alt={`${job.org} logo`} />
            )}
            <div className="entry__head">
              <h2 className="entry__role">
                {job.role} <span className="entry__org">· {job.org}</span>
              </h2>
              <span className="entry__dates">{job.dates}</span>
            </div>
            <ul className="entry__bullets">
              {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>

            {job.skills?.length > 0 && (
              <ul className="skills">
                {job.skills.map((skill) => (
                  <li key={skill} className="skill">{skill}</li>
                ))}
              </ul>
            )}

            {hasArticle && (
              <button type="button" className="read-more">
                read more about my experience! &#8594;
              </button>
            )}
          </article>
        )
      })}

      {open && (
        <DetailModal
          logo={open.logo}
          logoAlt={`${open.org} logo`}
          title={open.role}
          subtitle={open.org}
          meta={open.dates}
          article={open.article}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  )
}
