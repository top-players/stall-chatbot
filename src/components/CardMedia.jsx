import { useState } from 'react'
import { getCardImage } from '../utils/cardImages'

export default function CardMedia({
  name,
  imageUrl = null,
  variant = 'card', // 'card' | 'hero' | 'thumb'
  children,
}) {
  const { src, alt, isPlaceholder, initial } = getCardImage(name, imageUrl)
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  const showPlaceholder = isPlaceholder || errored || !src

  return (
    <div className={`card-media card-media--${variant}`}>
      {showPlaceholder ? (
        <div className="card-media__placeholder" aria-label={alt}>
          <span>{initial}</span>
        </div>
      ) : (
        <>
          {!loaded && <div className="card-media__skeleton" aria-hidden="true" />}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`card-media__img ${loaded ? 'card-media__img--loaded' : ''}`}
          />
        </>
      )}
      {variant !== 'thumb' && <div className="card-media__overlay" aria-hidden="true" />}
      {children}
    </div>
  )
}
