import { Link, useNavigate } from 'react-router-dom'
import { projects } from '../content.js'
import { projectsWithSlugs } from '../slugs.js'
import MediaCarousel from '../components/MediaCarousel.jsx'
import GitHubIcon from '../components/GitHubIcon.jsx'
import '../styles/article.css'
import './Pages.css'

export default function Projects() {
  const navigate = useNavigate()
  const items = projectsWithSlugs(projects)

  return (
    <div className="page page--wide">
      <h1 className="page__title">projects</h1>

      <div className="cards">
        {items.map((p) => (
          <article
            key={p.slug}
            className="card card--open"
            onClick={() => navigate(`/projects/${p.slug}`)}
          >
            {/* Clicks inside the carousel drive the carousel, not the card. */}
            {p.media?.length > 0 && (
              <div onClick={(e) => e.stopPropagation()}>
                <MediaCarousel items={p.media} />
              </div>
            )}

            <h2 className="card__title">
              {/* The real keyboard-reachable link to the write-up. */}
              <Link className="card__open-link" to={`/projects/${p.slug}`}>
                {p.name}
              </Link>
            </h2>

            <p className="card__blurb muted">{p.blurb}</p>

            {p.tags?.length > 0 && (
              <ul className="tags">
                {p.tags.map((t) => <li key={t} className="tag">{t}</li>)}
              </ul>
            )}

            <div className="card__foot">
              <span className="card__cue">Read more &#8594;</span>

              {p.repo && (
                <a
                  className="repo-button repo-button--icon"
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${p.name} on GitHub`}
                  title="View on GitHub"
                >
                  <GitHubIcon />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
