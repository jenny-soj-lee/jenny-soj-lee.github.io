import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '../content.js'
import { projectsWithSlugs } from '../slugs.js'
import MediaCarousel from '../components/MediaCarousel.jsx'
import GitHubIcon from '../components/GitHubIcon.jsx'
import VideoEmbed from '../components/VideoEmbed.jsx'
import '../styles/article.css'
import './Detail.css'

/** One block of an `article` array from content.js. */
function ArticleBlock({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (!block) return null
  if (block.heading) return <h2 className="article__heading">{block.heading}</h2>
  if (block.video) return <VideoEmbed id={block.video} caption={block.caption} />
  if (block.quote) return <blockquote className="article__quote">{block.quote}</blockquote>
  if (block.list) {
    return (
      <ul className="article__list">
        {block.list.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    )
  }
  return null
}

function BackButton({ to, label }) {
  return (
    <Link className="back-button" to={to}>
      <span aria-hidden="true">&#8592;</span>
      <span>{label}</span>
    </Link>
  )
}

/**
 * The shared article layout for a single project or job.
 *
 * backTo / backLabel - where the back buttons go, top and bottom
 * media / logo       - optional header imagery
 * chips              - { items: [], variant: 'tag' | 'skill' }
 * report             - path to a PDF; opens in a new tab, no inline preview
 */
function DetailView({
  backTo,
  backLabel,
  media,
  logo,
  logoAlt,
  title,
  subtitle,
  meta,
  chips,
  repo,
  href,
  report,
  linkLabel,
  article = [],
}) {
  // Arriving from a list, the window keeps its old scroll position otherwise.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const chipItems = chips?.items ?? []
  const chipClass = chips?.variant === 'skill' ? 'skill' : 'tag'
  const chipListClass = chips?.variant === 'skill' ? 'skills' : 'tags'

  return (
    <div className="page detail">
      <BackButton to={backTo} label={backLabel} />

      {media?.length > 0 && (
        <div className="detail__media">
          <MediaCarousel items={media} aspect="16 / 9" />
        </div>
      )}

      {logo && <img className="detail__logo" src={logo} alt={logoAlt ?? ''} />}

      <div className="detail__head">
        <h1 className="detail__title">{title}</h1>
        {meta && <span className="detail__meta">{meta}</span>}
      </div>

      {subtitle && <p className="detail__subtitle muted">{subtitle}</p>}

      {chipItems.length > 0 && (
        <ul className={`${chipListClass} detail__chips`}>
          {chipItems.map((c) => <li key={c} className={chipClass}>{c}</li>)}
        </ul>
      )}

      {(repo || href || report) && (
        <div className="detail__links">
          {report && (
            <a
              className="report-button"
              href={report}
              target="_blank"
              rel="noreferrer"
            >
              read the report! <span aria-hidden="true">&#8599;</span>
            </a>
          )}
          {repo && (
            <a className="repo-button" href={repo} target="_blank" rel="noreferrer">
              <GitHubIcon />
              <span>View on GitHub</span>
            </a>
          )}
          {href && (
            <a className="detail__link" href={href} target="_blank" rel="noreferrer">
              {linkLabel ?? 'Project link'} &#8599;
            </a>
          )}
        </div>
      )}

      {article.length > 0 && (
        <div className="article">
          {article.map((block, i) => <ArticleBlock key={i} block={block} />)}
        </div>
      )}

      {/* a second way out, so a long read doesn't need a scroll back up */}
      <div className="detail__foot">
        <BackButton to={backTo} label={backLabel} />
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projectsWithSlugs(projects).find((p) => p.slug === slug)

  if (!project) return <Navigate to="/projects" replace />

  return (
    <DetailView
      backTo="/projects"
      backLabel="back to projects"
      media={project.media}
      title={project.name}
      subtitle={project.blurb}
      chips={{ items: project.tags, variant: 'tag' }}
      repo={project.repo}
      href={project.href}
      report={project.report}
      linkLabel={project.linkLabel}
      article={project.article}
    />
  )
}
