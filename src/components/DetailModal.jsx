import { useEffect, useRef } from 'react'
import MediaCarousel from './MediaCarousel.jsx'
import GitHubIcon from './GitHubIcon.jsx'
import VideoEmbed from './VideoEmbed.jsx'
import '../styles/article.css'
import './DetailModal.css'

/** One block of an `article` array from content.js. */
function ArticleBlock({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (!block) return null
  if (block.heading) return <h3 className="article__heading">{block.heading}</h3>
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

/**
 * Article-style overlay, shared by the projects and experience pages.
 *
 * media / logo   - optional imagery for the header
 * title          - headline
 * subtitle       - one line under the title
 * meta           - small right-aligned note (dates, for experience)
 * repo / href    - optional GitHub URL and any other link
 * article        - the long-form blocks
 * onClose        - called on Escape, backdrop click, or the close button
 */
export default function DetailModal({
  media,
  logo,
  logoAlt,
  title,
  subtitle,
  meta,
  repo,
  href,
  linkLabel,
  article = [],
  onClose,
}) {
  const panelRef = useRef(null)
  const titleId = 'detail-modal-title'

  // Escape to close, scroll lock, and move focus into the panel.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <div className="modal__scroll">
          {media?.length > 0 && (
            <div className="modal__media">
              <MediaCarousel items={media} aspect="16 / 9" />
            </div>
          )}

          {logo && <img className="modal__logo" src={logo} alt={logoAlt ?? ''} />}

          <div className="modal__head">
            <h2 className="modal__title" id={titleId}>{title}</h2>
            {meta && <span className="modal__meta">{meta}</span>}
          </div>

          {subtitle && <p className="modal__blurb muted">{subtitle}</p>}

          {(repo || href) && (
            <div className="modal__links">
              {repo && (
                <a className="repo-button" href={repo} target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  <span>View on GitHub</span>
                </a>
              )}
              {href && (
                <a className="modal__link" href={href} target="_blank" rel="noreferrer">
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
        </div>
      </div>
    </div>
  )
}
