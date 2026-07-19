'use client'

import { useEffect, useState } from 'react'

const bookingUrl = 'https://booksy.com/pl-pl/106282_jul-szczepanski-hair-concept_fryzjer_3_warszawa'
const links = [
  ['O nas', '#o-nas'],
  ['Usługi', '#uslugi'],
  ['Zespół', '#zespol'],
  ['Galeria', '#galeria'],
  ['Opinie', '#opinie'],
  ['Kontakt', '#kontakt'],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <a className="wordmark" href="#start" aria-label="Jul i Szczepański — strona główna">
        <span>J&amp;S</span>
        <small>Hair Concept</small>
      </a>
      <nav id="mobile-navigation" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Nawigacja główna">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-booking-mobile" href={bookingUrl} target="_blank" rel="noreferrer">Zarezerwuj wizytę</a>
      </nav>
      <a className="nav-booking" href={bookingUrl} target="_blank" rel="noreferrer">Umów wizytę <span aria-hidden="true">↗</span></a>
      <button
        className={open ? 'menu-button is-open' : 'menu-button'}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span />
      </button>
    </header>
  )
}
