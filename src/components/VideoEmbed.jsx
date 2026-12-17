/**
 * A YouTube player sized to the article column.
 *
 * Uses youtube-nocookie.com so the embed doesn't set tracking cookies on
 * visitors who never press play.
 */
export default function VideoEmbed({ id, caption, title }) {
  if (!id) return null

  return (
    <figure className="article__video">
      <div className="article__video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title ?? caption ?? 'Project demo video'}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
      {caption && <figcaption className="article__video-caption">{caption}</figcaption>}
    </figure>
  )
}
