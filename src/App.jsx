import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './App.css'
import { useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'

const imageModules = import.meta.glob('./assets/images/*.{png,jpg,jpeg,webp,avif,gif}', {
  eager: true,
  import: 'default',
})

const images = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src)

function App() {
  const [activePage, setActivePage] = useState('home')

  const sliderSettings = useMemo(
    () => ({
      dots: images.length > 1,
      dotsClass: 'slick-dots thumbnail-dots',
      customPaging: (index) => (
        <button type="button" className="thumbnail-dot">
          <img src={images[index]} alt={`Thumbnail ${index + 1}`} loading="lazy" decoding="async" />
        </button>
      ),
      appendDots: (dots) => <ul>{dots}</ul>,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      autoplay: true,
      autoplaySpeed: 3500,
      pauseOnHover: true,
      adaptiveHeight: false,
      accessibility: true,
      lazyLoad: 'ondemand',
    }),
    [images]
  )

  return (
    <main className="album-page">
      <header className="top-bar">
        {activePage !== 'home' && (
          <button
            type="button"
            className="back-button"
            onClick={() => setActivePage('home')}
            aria-label="Home"
          >
            <FontAwesomeIcon icon={faHouse} />
          </button>
        )}
      </header>

      {activePage === 'home' && (
        <section className="home-screen">
          <div className="home-card">
            <p className="home-eyebrow">Wedding Album</p>
            <h1>Welcome</h1>
            <p className="home-subtitle">Choose a collection to begin.</p>
            <div className="home-actions">
              <button type="button" onClick={() => setActivePage('pictures')}>
                Picture
              </button>
              <button type="button" onClick={() => setActivePage('video')}>
                Video
              </button>
            </div>
          </div>
        </section>
      )}

      {activePage === 'pictures' && (
        <section className="slider-shell" aria-label="Picture gallery">
          <Slider {...sliderSettings}>
            {images.map((src, index) => (
              <section className="slide" key={src}>
                <img
                  className="slide-image"
                  src={src}
                  alt={`Wedding photo ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="slide-count">
                  {index + 1} / {images.length}
                </div>
              </section>
            ))}
          </Slider>
        </section>
      )}

      {activePage === 'video' && (
        <section className="video-screen">
          <div className="video-card">
            <h2>Video</h2>
            <p>Add your wedding video here when it is ready.</p>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
