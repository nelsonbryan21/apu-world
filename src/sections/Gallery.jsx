import { TfiGallery } from "react-icons/tfi";
import heroImage from '../assets/cuscoCityTour.webp'
import southValleyImage from '../assets/southValleyImage.webp'
import mountainImage from '../assets/rainbowMountainImage.webp'
import valleyImage from '../assets/sacredValleyImage.webp'

const moments = [
  { image: heroImage, title: { es: 'Entre nubes', en: 'Among clouds' } },
  { image: valleyImage, title: { es: 'El valle despierta', en: 'The valley wakes' } },
  { image: southValleyImage, title: { es: 'Piedra que cuenta', en: 'Stories in stone' } },
  { image: mountainImage, title: { es: 'A paso de montaña', en: 'At mountain pace' } },
  { image: mountainImage, title: { es: 'A paso de montaña', en: 'At mountain pace' } },
  { image: mountainImage, title: { es: 'A paso de montaña', en: 'At mountain pace' } },
  { image: mountainImage, title: { es: 'A paso de montaña', en: 'At mountain pace' } },
  { image: mountainImage, title: { es: 'A paso de montaña', en: 'At mountain pace' } },
  { image: mountainImage, title: { es: 'A paso de montaña', en: 'At mountain pace' } },

]

const galleryFallbackImage = southValleyImage
const featuredMoments = moments.slice(0, 5)

function GalleryTile({ moment, index, language }) {
  const isEnglish = language === 'en'
  const hasImage = Boolean(moment.image)
  const imageAlt = hasImage
    ? moment.title[language]
    : isEnglish ? 'Reference image of the Andes' : 'Imagen referencial de los Andes'

  return (
    <figure className="gallery-tile" tabIndex="0" data-reveal="image">
      <img
        src={moment.image || galleryFallbackImage}
        alt={imageAlt}
        loading="lazy"
        data-parallax="0.05"
      />
      <figcaption>
        <span>{String(index + 1).padStart(2, '0')} / {moment.title[language]}</span>
        <span aria-hidden="true">↗</span>
      </figcaption>
    </figure>
  )
}

function handlePageNavigation(event, path, onNavigate) {
  if (
    !onNavigate
    || event.button !== 0
    || event.metaKey
    || event.ctrlKey
    || event.shiftKey
    || event.altKey
  ) return

  event.preventDefault()
  onNavigate(path)
}

function Gallery({ language, onNavigate }) {
  const isEnglish = language === 'en'
  return (
    <section className="gallery-section section-shell" id="galeria">
      <div className="section-heading gallery-heading" data-reveal-stagger>
        <div>
          <p className="eyebrow" data-reveal="up"><TfiGallery  className="section-icon" />{isEnglish ? 'Field notes' : 'Notas de viaje'}</p>
          <h2 data-reveal="title">{isEnglish ? <>A little closer<br />to <em>the feeling.</em></> : <>Un poco más cerca<br />de <em>sentirlo.</em></>}</h2>
        </div>
        <p className="section-intro" data-reveal="up">
          {isEnglish
            ? 'Some moments are hard to describe. We’ll let these do the talking.'
            : 'Hay momentos difíciles de explicar. Dejamos que las imágenes hablen.'}
        </p>
      </div>
      <div className="gallery-showcase" data-reveal-stagger>
        {featuredMoments.map((moment, index) => (
          <GalleryTile key={`${moment.title.es}-${index}`} moment={moment} index={index} language={language} />
        ))}
      </div>
      <div className="gallery-more-wrap">
        <a
          className="gallery-more-link"
          href="/galeria"
          onClick={(event) => handlePageNavigation(event, '/galeria', onNavigate)}
        >
          {isEnglish ? 'See more photos' : 'Ver más fotos'} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}

export function GalleryPage({ language, onNavigate }) {
  const isEnglish = language === 'en'

  return (
    <section className="gallery-page section-shell" id="gallery-page">
      <div className="section-heading gallery-heading" data-reveal-stagger>
        <div>
          <p className="eyebrow" data-reveal="up">
            <TfiGallery className="section-icon" />
            {isEnglish ? 'Photo journal' : 'Galería de viaje'}
          </p>
          <h1 data-reveal="title">
            {isEnglish
              ? <>Every moment,<br /><em>kept close.</em></>
              : <>Cada momento,<br /><em>para guardar.</em></>}
          </h1>
        </div>
        <p className="section-intro" data-reveal="up">
          {isEnglish
            ? 'Explore every landscape and memory from our journeys through the Andes.'
            : 'Recorre cada paisaje y recuerdo de nuestros viajes por los Andes.'}
        </p>
      </div>
      <div className="gallery-grid gallery-full-grid" data-reveal-stagger>
        {moments.map((moment, index) => (
          <GalleryTile key={`${moment.title.es}-${index}`} moment={moment} index={index} language={language} />
        ))}
      </div>
      <div className="gallery-back-wrap">
        <a
          className="gallery-back-link"
          href="/"
          onClick={(event) => handlePageNavigation(event, '/', onNavigate)}
        >
          <span aria-hidden="true">←</span>
          {isEnglish ? 'Return to the main page' : 'Volver a la página principal'}
        </a>
      </div>
    </section>
  )
}

export default Gallery
