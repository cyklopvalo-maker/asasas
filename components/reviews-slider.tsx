'use client'

import { useEffect, useRef, useState } from 'react'

const reviews = [
  {
    text: 'Najlepszy salon fryzjerski! Rozjaśnianie na najwyższym poziomie — naturalny blond zachowany, pasemka idealnie dobrane. Profesjonalizm, Pasja, Perfekcja. Na pewno wrócę!',
    author: 'Iwona',
    service: 'Sombre / balejaż',
    stylist: 'Jakub Szczepański',
  },
  {
    text: 'Przyszłam z inspiracją zdjęciową i dostałam pełne doradztwo — co będzie dobrze wyglądać właśnie na mnie. Efekt jest rewelacyjny. Polecam z całego serca!',
    author: 'Wiktoria',
    service: 'Air Touch',
    stylist: 'Julita Jul',
  },
  {
    text: 'Salon elegancki, atmosfera wyjątkowa. Pan Jakub skupia się na pielęgnacji i zdrowiu włosów — dostałam idealne rozwiązanie i bardzo konkretne rady na codzienną pielęgnację.',
    author: 'Ilona',
    service: 'Koloryzacja & refleksy',
    stylist: 'Jakub Szczepański',
  },
  {
    text: 'Julita to artystka! Zamieniła moje zniszczone włosy w jedwabiste pasmo. Atmosfera relaksująca, podejście profesjonalne. To jest właśnie to miejsce, którego szukałam.',
    author: 'Kasia',
    service: 'Botox Hair',
    stylist: 'Julita Jul',
  },
  {
    text: 'Metamorfoza przekroczyła moje oczekiwania. Cierpliwa rozmowa przed zabiegiem, dokładne wykonanie i niesamowity efekt końcowy. Wracam regularnie od ponad roku.',
    author: 'Marta',
    service: 'Dekoloryzacja',
    stylist: 'Jakub Szczepański',
  },
]

export function ReviewsSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  function prev() {
    setIndex((i) => (i === 0 ? reviews.length - 1 : i - 1))
  }
  function next() {
    setIndex((i) => (i === reviews.length - 1 ? 0 : i + 1))
  }

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      setIndex((i) => (i === reviews.length - 1 ? 0 : i + 1))
    }, 6000)
    return () => clearInterval(timer)
  }, [paused])

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 45) return
    if (delta < 0) next()
    else prev()
  }

  const review = reviews[index]

  return (
    <section className="reviews-section section" id="opinie">
      <div className="reviews-header">
        <p className="eyebrow"><span>06</span>Zaufanie</p>
        <h2 className="reviews-title">Opinie&nbsp;klient&oacute;w</h2>
        <p className="reviews-subtitle">
          <strong>5.0</strong> na podstawie <strong>1198</strong> opinii na Booksy.
        </p>
      </div>

      <div
        className="reviews-card"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* decorative quote mark */}
        <span className="reviews-quote" aria-hidden="true">&ldquo;</span>

        <div className="reviews-stars" aria-label="5 na 5 gwiazdek">★★★★★</div>

        <div className="reviews-slide" key={index}>
          <blockquote className="reviews-text">
            <p>{review.text}</p>
          </blockquote>

          <footer className="reviews-author">
            <strong>{review.author.toUpperCase()}</strong>
            <span>{review.service} · {review.stylist}</span>
          </footer>
        </div>

        <div className="reviews-nav" role="group" aria-label="Nawigacja opinii">
          <button className="reviews-arrow" onClick={prev} aria-label="Poprzednia opinia">
            ←
          </button>
          <div className="reviews-dots" role="list">
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`reviews-dot${i === index ? ' reviews-dot-active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Opinia ${i + 1}`}
                role="listitem"
              />
            ))}
          </div>
          <button className="reviews-arrow" onClick={next} aria-label="Następna opinia">
            →
          </button>
        </div>
      </div>
    </section>
  )
}
