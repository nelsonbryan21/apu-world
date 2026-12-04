import { useEffect, useRef, useState } from 'react'
import { routeCategories, routes } from './routeData.js'
import { LiaMountainSolid } from "react-icons/lia";

const categoryLabels = {
  es: { all: 'Todas las rutas', highland: 'Alta montaña', history: 'Historia', temples: 'Templos' },
  en: { all: 'All routes', highland: 'High altitude', history: 'History', temples: 'Temples' },
}

function RouteDialog({ route, language, onClose }) {
  const dialogRef = useRef(null)
  const isEnglish = language === 'en'

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (!dialog.open) dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      className="route-dialog"
      ref={dialogRef}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose()
      }}
      onCancel={(event) => {
        event.preventDefault()
        event.currentTarget.close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          dialogRef.current.close()
        }
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      <div className="dialog-image" data-reveal="image" style={{ backgroundImage: `url("${route.image}")` }}>
        <button
          className="dialog-close"
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label={isEnglish ? 'Close itinerary' : 'Cerrar itinerario'}
        >
          ×
        </button>
        <span className="dialog-image-caption">{route.altitude} · {route.duration[language]}</span>
      </div>
      <div className="dialog-content" data-reveal-stagger>
        <p className="eyebrow"><span className="eyebrow-line" />{isEnglish ? 'The journey, step by step' : 'El recorrido, paso a paso'}</p>
        <h2 data-reveal="title">{route.title[language]}</h2>
        <p className="dialog-description" data-reveal="up">{route.description[language]}</p>
        <div className="route-facts dialog-facts">
          <span><small>{isEnglish ? 'Difficulty' : 'Dificultad'}</small>{route.difficulty[language]}</span>
          <span><small>{isEnglish ? 'Transfer' : 'Traslado'}</small>{route.transfer[language]}</span>
        </div>
        <ol className="itinerary-list">
          {route.itinerary.map((stop) => (
            <li key={`${route.id}-${stop.time}`}>
              <time>{stop.time}</time>
              <span>{stop[language]}</span>
            </li>
          ))}
        </ol>
        <a className="button button-dark dialog-cta" href={`https://wa.me/51984000000?text=${encodeURIComponent(isEnglish ? `I'd like to plan the ${route.title.en} trip.` : `Quisiera planear la ruta ${route.title.es}.`)}`} target="_blank" rel="noreferrer">
          {isEnglish ? 'Ask about this route' : 'Consultar esta ruta'} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </dialog>
  )
}

function Routes({ language }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeRouteId, setActiveRouteId] = useState(routes[0].id)
  const [routeTransition, setRouteTransition] = useState({ from: null, to: null })
  const [selectedRoute, setSelectedRoute] = useState(null)
  const isEnglish = language === 'en'
  const visibleRoutes = activeCategory === 'all'
    ? routes
    : routes.filter((route) => route.category === activeCategory)
  const activeRouteIndex = visibleRoutes.findIndex((route) => route.id === activeRouteId)
  const currentRouteIndex = activeRouteIndex < 0 ? 0 : activeRouteIndex
  const currentRoute = visibleRoutes[currentRouteIndex]

  const selectRoute = (routeId) => {
    if (routeId === activeRouteId) return
    setRouteTransition({ from: activeRouteId, to: routeId })
    setActiveRouteId(routeId)
  }

  useEffect(() => {
    if (
      selectedRoute
      || (typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) return undefined

    const carouselRoutes = activeCategory === 'all'
      ? routes
      : routes.filter((route) => route.category === activeCategory)
    if (carouselRoutes.length < 2) return undefined

    const timerId = window.setTimeout(() => {
      const currentIndex = carouselRoutes.findIndex((route) => route.id === activeRouteId)
      const nextIndex = (currentIndex + 1 + carouselRoutes.length) % carouselRoutes.length
      const nextRoute = carouselRoutes[nextIndex]
      setRouteTransition({ from: activeRouteId, to: nextRoute.id })
      setActiveRouteId(nextRoute.id)
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [activeCategory, activeRouteId, selectedRoute])

  const selectCategory = (category) => {
    setActiveCategory(category)
    const firstRoute = category === 'all'
      ? routes[0]
      : routes.find((route) => route.category === category)
    if (firstRoute) selectRoute(firstRoute.id)
  }

  const selectRelativeRoute = (direction) => {
    const nextIndex = (currentRouteIndex + direction + visibleRoutes.length) % visibleRoutes.length
    selectRoute(visibleRoutes[nextIndex].id)
  }

  return (
    <section className="routes-section section-shell" id="rutas">
      <div className="section-heading routes-heading" data-reveal-stagger>
        <div>
          <p className="eyebrow" data-reveal="up"><LiaMountainSolid className="section-icon" data-reveal="up" />{isEnglish ? 'Featured destinations' : 'Destinos destacados'}</p>
          {/* <h2 data-reveal="title">{isEnglish ? <>Routes that stay<br /><em>with you.</em></> : <>Rutas que se quedan<br /><em>contigo.</em></>}</h2> */}
        </div>
        <p className="section-intro" data-reveal="up">
          {isEnglish
            ? 'From ancient pathways to high mountain passes, choose a journey that feels like yours.'
            : 'De caminos ancestrales a pasos de alta montaña: elige un viaje que se sienta tuyo.'}
        </p>
      </div>
      <div className="route-filters" role="group" aria-label={isEnglish ? 'Filter routes' : 'Filtrar rutas'} data-reveal-stagger>
        {routeCategories.map((category) => (
          <button
            type="button"
            key={category}
            className={activeCategory === category ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => selectCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {categoryLabels[language][category]}
          </button>
        ))}
        <span className="route-count" data-reveal="up">{String(visibleRoutes.length).padStart(2, '0')} {isEnglish ? 'journeys' : 'rutas'}</span>
      </div>
      <div className="route-carousel" data-reveal="up">
        <div
          className="route-carousel-stage"
          role="group"
          aria-roledescription={isEnglish ? 'carousel' : 'carrusel'}
          aria-label={isEnglish ? 'Featured destinations' : 'Destinos destacados'}
        >
          {visibleRoutes.map((route, index) => {
            let offset = index - currentRouteIndex
            if (offset > visibleRoutes.length / 2) offset -= visibleRoutes.length
            if (offset < -visibleRoutes.length / 2) offset += visibleRoutes.length
            const isActive = offset === 0
            const isOffstage = Math.abs(offset) > 1

            return (
              <button
                className="route-carousel-card"
                key={route.id}
                type="button"
                style={{
                  '--route-shift': `${offset * 62}%`,
                  '--route-scale': isActive ? 1 : 0.78,
                  '--route-opacity': isActive ? 1 : isOffstage ? 0 : 0.5,
                  '--route-blur': isActive ? '0px' : '1.5px',
                  zIndex: 3 - Math.abs(offset),
                }}
                aria-label={isActive
                  ? `${isEnglish ? 'View itinerary for' : 'Ver recorrido de'} ${route.title[language]}`
                  : `${isEnglish ? 'Show destination' : 'Mostrar destino'} ${route.title[language]}`}
                aria-current={isActive ? 'true' : undefined}
                aria-hidden={isOffstage}
                tabIndex={isOffstage ? -1 : 0}
                onClick={() => {
                  if (isActive) setSelectedRoute(route)
                  else selectRoute(route.id)
                }}
              >
                <span
                  className="route-carousel-image"
                  data-reveal={route.id === 'city-tour-cusco' ? 'image-repeat' : 'image'}
                >
                  <img
                    className={routeTransition.from === route.id
                      ? 'is-exiting'
                      : routeTransition.to === route.id
                        ? 'is-entering'
                        : undefined}
                    src={route.image}
                    alt=""
                    loading={isOffstage ? 'lazy' : 'eager'}
                  />
                </span>
                <span className="route-carousel-caption">
                  <strong>{route.title[language]}</strong>
                  <span>{route.tagline[language]}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="route-carousel-controls">
          <button
            className="route-carousel-arrow"
            type="button"
            aria-label={isEnglish ? 'Previous destination' : 'Destino anterior'}
            onClick={() => selectRelativeRoute(-1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div
            className="route-carousel-pagination"
            role="group"
            aria-label={isEnglish ? 'Choose a destination' : 'Elegir destino'}
          >
            {visibleRoutes.map((route, index) => (
              <button
                className={index === currentRouteIndex ? 'is-active' : ''}
                key={route.id}
                type="button"
                aria-label={`${isEnglish ? 'Show' : 'Mostrar'} ${route.title[language]}`}
                aria-current={index === currentRouteIndex ? 'true' : undefined}
                onClick={() => selectRoute(route.id)}
              />
            ))}
          </div>
          <button
            className="route-carousel-arrow"
            type="button"
            aria-label={isEnglish ? 'Next destination' : 'Siguiente destino'}
            onClick={() => selectRelativeRoute(1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          <button
            className="route-carousel-details"
            type="button"
            onClick={() => setSelectedRoute(currentRoute)}
          >
            {isEnglish ? 'Explore itinerary' : 'Ver recorrido'} <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      {selectedRoute && (
        <RouteDialog
          key={selectedRoute.id}
          route={selectedRoute}
          language={language}
          onClose={() => setSelectedRoute(null)}
        />
      )}
    </section>
  )
}

export default Routes
