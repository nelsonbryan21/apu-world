// import { routes } from './routeData.js'
import { LiaMedalSolid } from "react-icons/lia";
import { IoIosPeople } from "react-icons/io";
import { IoDiamondOutline } from "react-icons/io5";
import { FaHandsHelping } from "react-icons/fa";
function Hero({ language }) {
  const isEnglish = language === 'en'
// posible mejora
  // const handleSearch = (event) => {
  //   event.preventDefault()
  //   const formData = new FormData(event.currentTarget)
  //   const selectedRoute = routes.find((route) => route.id === formData.get('destination'))
  //   const date = formData.get('date')
  //   const travelers = formData.get('travelers')
  //   const message = isEnglish
  //     ? `Hello! I'd like to plan a trip to ${selectedRoute.title.en}${date ? ` on ${date}` : ''} for ${travelers} travelers.`
  //     : `¡Hola! Quisiera planear un viaje a ${selectedRoute.title.es}${date ? ` para el ${date}` : ''} para ${travelers} viajeros.`

  //   window.open(
  //     `https://wa.me/51984000000?text=${encodeURIComponent(message)}`,
  //     '_blank',
  //     'noopener,noreferrer',
  //   )
  // }

  return (
    <>
      <section className="hero-section" id="inicio">
        <div className="hero-image" data-reveal="image" data-parallax="0.11" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content" data-reveal-stagger>
          <p className="eyebrow hero-eyebrow" data-reveal="up">
            <span className="eyebrow-line" />
            {isEnglish ? 'Journeys shaped by the Andes' : 'Viajes con el pulso de los Andes'}
          </p>
          <h1 data-reveal="title">
            {isEnglish ? <>The Andes<br /><em>are calling.</em></> : <>Vive la magia<br /><em>del Perú.</em></>}
          </h1>
          <p className="hero-copy" data-reveal="up">
            {isEnglish
              ? 'Tours, experiences and packages designed for you to discover our history, culture and nature in a conscious way and at your own pace.'
              : 'Tours, experiencias y paquetes diseñados para que descubras nuestra historia, cultura y naturaleza de manera consciente y a tu ritmo.'}
          </p>
          <a className="button button-champagne" href="#rutas" data-reveal="up">
            {isEnglish ? 'Explore our routes' : 'Explora nuestras rutas'}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-footnote" data-reveal="up">
          <span className="hero-compass" aria-hidden="true">✳</span>
          <span>{isEnglish ? '13° south · 3,399 m above sea level' : '13° sur · 3,399 m s. n. m.'}</span>
        </div>
        <a className="hero-scroll" href="#esencia" data-reveal="up">
          <span>{isEnglish ? 'Scroll to explore' : 'Desliza para explorar'}</span>
          <span aria-hidden="true">↓</span>
        </a>
        {/* posible mejora */}
        {/* <form className="hero-search" onSubmit={handleSearch} data-reveal="up">
          <label className="hero-search-field" htmlFor="hero-destination">
            <span className="hero-search-label">{isEnglish ? 'Destination' : 'Destino'}</span>
            <select id="hero-destination" name="destination" defaultValue="" required>
              <option value="" disabled>{isEnglish ? 'Choose a route' : 'Elige una ruta'}</option>
              {routes.map((route) => (
                <option key={route.id} value={route.id}>{route.title[language]}</option>
              ))}
            </select>
          </label>
          <label className="hero-search-field" htmlFor="hero-date">
            <span className="hero-search-label">{isEnglish ? 'Travel date' : 'Fecha de viaje'}</span>
            <input id="hero-date" name="date" type="date" />
          </label>
          <label className="hero-search-field" htmlFor="hero-travelers">
            <span className="hero-search-label">{isEnglish ? 'Travelers' : 'Viajeros'}</span>
            <select id="hero-travelers" name="travelers" defaultValue="2">
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={count}>
                  {count} {isEnglish ? (count === 1 ? 'person' : 'people') : (count === 1 ? 'persona' : 'personas')}
                </option>
              ))}
            </select>
          </label>
          <button className="hero-search-submit" type="submit">
            <span aria-hidden="true">↗</span>
            {isEnglish ? 'Plan my trip' : 'Consultar viaje'}
          </button>
        </form> */}
      </section>
      <div className="hero-assurances section-shell" data-reveal-stagger>
        <div className="hero-assurance" data-reveal="up">
          <span className="hero-assurance-icon" aria-hidden="true"><LiaMedalSolid /></span>
          <p>{isEnglish ? 'Local expert guides' : 'Guías locales expertos'}</p>
        </div>
        <div className="hero-assurance" data-reveal="up">
          <span className="hero-assurance-icon" aria-hidden="true"><IoIosPeople/></span>
          <p>{isEnglish ? 'Journeys at your pace' : 'Viajes a tu ritmo'}</p>
        </div>
        <div className="hero-assurance" data-reveal="up">
          <span className="hero-assurance-icon" aria-hidden="true"><IoDiamondOutline /></span>
          <p>{isEnglish ? 'Thoughtful experiences' : 'Experiencias conscientes'}</p>
        </div>
        <div className="hero-assurance" data-reveal="up">
          <span className="hero-assurance-icon" aria-hidden="true"><FaHandsHelping /></span>
          <p>{isEnglish ? 'Here for you, every step' : 'A tu lado en cada paso'}</p>
        </div>
      </div>
    </>
  )
}

export default Hero
