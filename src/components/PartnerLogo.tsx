import { useState } from 'react'

/** A partner logo rendered monochrome white; falls back to a text wordmark if the file is missing. */
export function PartnerLogo({ name, logo, url }: { name: string; logo: string; url?: string }) {
  const [failed, setFailed] = useState(false)
  const content = failed ? (
    <span className="partner__wordmark">{name}</span>
  ) : (
    <img
      className="partner__img"
      src={`${import.meta.env.BASE_URL}${logo}`}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
  return url ? (
    <a className="partner" href={url} target="_blank" rel="noreferrer" aria-label={name}>
      {content}
    </a>
  ) : (
    <div className="partner">{content}</div>
  )
}
