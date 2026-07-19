import { SiteHeader } from '@/components/site-header'
import { ReviewsSlider } from '@/components/reviews-slider'
import { ScrollReveal } from '@/components/scroll-reveal'

const bookingUrl = 'https://booksy.com/pl-pl/106282_jul-szczepanski-hair-concept_fryzjer_3_warszawa'
const instagramUrl = 'https://www.instagram.com/szczepanski.hair.concept'

const images = {
  hero: 'https://d375139ucebi94.cloudfront.net/region2/pl/106282/inspiration/67bc1a0219504b8c8cb604f931f2ee-jul-szczepanski-hair-concept-inspiration-ca9cc0d6214b45e0922019b1d773dc-booksy.jpeg',
  salon: 'https://d375139ucebi94.cloudfront.net/region2/pl/106282/biz_photo/78f86b23ea634347bf26b6d6ea5a9804.jpeg',
  jakub: 'https://d375139ucebi94.cloudfront.net/region2/pl/106282/resource_photos/798b43db3635497ebd83c01a961f63-jul-szczepanski-hair-concept-jakub-szczepanski-2d585c2277cc4514909b44e9b0d66e-booksy.jpeg',
  julita: 'https://d375139ucebi94.cloudfront.net/region2/pl/106282/resource_photos/7461334a3dc443eabf5c818cf29837-jul-szczepanski-hair-concept-julita-jul-05069ca926754aa3b22858d49a8ccd-booksy.jpeg',
}

const services = [
  { name: 'Air Touch', desc: 'Innowacyjna technika rozjaśniania z naturalną bazą. Delikatne środki, niewidoczny odrost i efekt na miesiące — nawet do pół roku.', time: '4–5,5 h', price: 'od 750 zł', badge: 'PREMIUM' },
  { name: 'Sombre / Balejaż', desc: 'Miękkie przejścia koloru i niteczkowy balejaż dopasowany do Twojej urody. Naturalny wygląd z profesjonalną precyzją.', time: 'Booksy', price: 'indywidualnie', badge: null },
  { name: 'Dekoloryzacja', desc: 'Usuwanie sztucznych pigmentów z całej długości lub odrostów. W cenie: tonowanie, pielęgnacja, strzyżenie i stylizacja.', time: '3–5 h', price: 'od 600 zł', badge: null },
  { name: 'Koloryzacja & refleksy', desc: 'Jednolite koloryzacje, refleksy i korekty koloru — z dbałością o zdrowie włosa i trwały, piękny efekt.', time: 'Booksy', price: 'indywidualnie', badge: null },
  { name: 'Strzyżenie', desc: 'Damskie i męskie strzyżenia z doradztwem kształtu fryzury. Nowoczesne cięcia, które podkreślają rysy i charakter.', time: 'Booksy', price: 'indywidualnie', badge: null },
  { name: 'Botox Hair', desc: 'Zabieg z kwasem hialuronowym, kolagenem i keratyną. Nawilżenie, odbudowa, blask i wygładzenie — włosy wypełnione i miękkie.', time: '1–1,5 h', price: 'od 250 zł', badge: 'PIELĘGNACJA' },
  { name: 'Rytuał pielęgnacyjny', desc: 'Intensywna pielęgnacja dobrana do kondycji włosów. Regeneracja, nawilżenie i blask po każdym zabiegu.', time: 'ok. 1 h 20 min', price: 'od 180 zł', badge: null },
  { name: 'Ampułka', desc: 'Głęboko nawilżająca ampułka przy koloryzacji lub strzyżeniu — dodatkowa dawka pielęgnacji w trakcie wizyty.', time: '+ 30 min', price: '120 zł', badge: null },
]

const gallery = [
  ['0ab8b10bbf3148c6b8438043c331c8-jul-szczepanski-hair-concept-inspiration-622a9c4f96b744b0aed1a5ef69b252-booksy.jpeg', 'Metamorfoza koloru'],
  ['02dfb4a48fd2449a970346a6bea16c-jul-szczepanski-hair-concept-inspiration-d5b8b0f2662f4c8abd1a33ffdae389-booksy.jpeg', 'Chłodny blond'],
  ['65f8b45e1602401e8d18111289ee85-jul-szczepanski-hair-concept-inspiration-3b2be30b0bd648a9ba9a5fc5497715-booksy.jpeg', 'Niteczkowy balejaż'],
  ['e0381fa7a10d4308994d5e863d8f41-jul-szczepanski-hair-concept-inspiration-148192df05974a109f3973204d4d9b-booksy.jpeg', 'Cięcie i stylizacja'],
]
const galleryBase = 'https://d375139ucebi94.cloudfront.net/region2/pl/106282/inspiration/'

const processSteps = [
  { title: 'Konsultacja', desc: 'Zaczynamy od rozmowy — o Twoich włosach, inspiracjach i oczekiwaniach. Analizujemy kondycję włosów i dobieramy technikę.' },
  { title: 'Plan działania', desc: 'Ustalamy realny efekt, czas pracy i wycenę. Bez niespodzianek — wiesz dokładnie, co się wydarzy i dlaczego.' },
  { title: 'Praca nad efektem', desc: 'Precyzja i spokój. Pracujemy na produktach premium, dbając o zdrowie włosa na każdym etapie zabiegu.' },
  { title: 'Pielęgnacja i finisz', desc: 'Tonowanie, pielęgnacja, strzyżenie i stylizacja. Wychodzisz z gotowym lookiem i wiedzą, jak o niego dbać.' },
]

const faqItems = [
  { q: 'Jak przygotować się do wizyty?', a: 'Przyjdź z włosami w naturalnym stanie — nie musisz ich myć tuż przed wizytą. Jeśli masz inspiracje (zdjęcia efektów, które Ci się podobają), koniecznie je zabierz. Na konsultacji omówimy, co realnie osiągniemy na Twoich włosach.' },
  { q: 'Ile trwa Air Touch i dlaczego tyle kosztuje?', a: 'Air Touch to 4–5,5 godziny precyzyjnej, ręcznej pracy pasmo po paśmie. W cenie jest pełna usługa: rozjaśnianie, tonowanie, pielęgnacja, strzyżenie i stylizacja. Efekt utrzymuje się nawet do pół roku, z niewidocznym odrostem.' },
  { q: 'Czy mogę zapisać się bez konkretnego planu na kolor?', a: 'Oczywiście. Doradztwo to nasza specjalność — na miejscu przeanalizujemy Twoją urodę, kondycję włosów i styl życia, a potem wspólnie wybierzemy kolor i technikę, które będą dla Ciebie najlepsze.' },
  { q: 'Czy jest parking i jak dojechać?', a: 'Tak, przy salonie znajduje się parking. Jesteśmy na Bemowie przy ul. Budy 5B (lokal U1) — łatwy dojazd zarówno autem, jak i komunikacją miejską.' },
  { q: 'Jak zarezerwować wizytę?', a: 'Najwygodniej przez Booksy — widzisz tam dostępne terminy w czasie rzeczywistym i wybierasz stylistę. Rezerwacja zajmuje mniej niż minutę.' },
]

const storyFeatures = [
  'Zaawansowane koloryzacje i blond',
  'Techniki premium: Air Touch, sombre, balejaż',
  'Pielęgnacja i botox hair',
  'Parking · Wi-Fi · karty · zwierzęta mile widziane',
]

function Eyebrow({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="eyebrow"><span>{number}</span>{children}</p>
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: 'Jul&Szczepański Hair Concept',
  image: images.salon,
  url: 'https://julszczepanski.pl',
  telephone: '',
  priceRange: 'zł zł zł',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Budy 5B, lokal U1',
    addressLocality: 'Warszawa',
    postalCode: '01-459',
    addressCountry: 'PL',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 52.235, longitude: 20.91 },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '5.0', reviewCount: '1198' },
  sameAs: [instagramUrl, 'https://www.facebook.com/625530624257920', bookingUrl],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollReveal />
      <SiteHeader />
      <main>
        {/* ─── HERO ─── */}
        <section className="hero" id="start">
          <div className="hero-copy">
            <p className="hero-kicker">Warszawa · Bemowo</p>
            <h1>Włosy, które<br /><em>czujesz jak swoje.</em></h1>
            <p className="hero-lead">Koloryzacje i cięcia tworzone wokół Ciebie — z precyzją, spokojem i uważnością na każdy detal.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={bookingUrl} target="_blank" rel="noreferrer">Zarezerwuj wizytę <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#uslugi">Poznaj usługi <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-proof"><strong>5.0</strong><span aria-label="5 na 5 gwiazdek">★★★★★</span><p>1198 opinii na Booksy</p></div>
          </div>
          <figure className="hero-media">
            <img src={images.hero} alt="Efekt koloryzacji wykonanej w salonie Jul i Szczepański" fetchPriority="high" />
            <figcaption><span>Hair Concept</span><span>Warszawa / 2026</span></figcaption>
          </figure>
          <p className="hero-vertical" aria-hidden="true">JUL &amp; SZCZEPAŃSKI</p>
        </section>

        <div className="ticker" aria-hidden="true"><div>Air Touch — Blond — Balejaż — Sombre — Metamorfozy — Strzyżenia — Pielęgnacja — Air Touch — Blond — Balejaż —</div></div>

        {/* ─── O NAS ─── */}
        <section className="story section" id="o-nas">
          <div className="story-inner">
            <div className="story-photo-wrap" data-reveal>
              <figure className="story-photo">
                <img src={images.salon} alt="Julita i Jakub — twórcy Jul i Szczepański Hair Concept" loading="lazy" />
              </figure>
              <div className="story-float story-float-rating" aria-label="Ocena salonu">
                <div className="story-float-stars" aria-hidden="true">★★★★★</div>
                <strong className="story-float-score">5.0</strong>
                <span className="story-float-count">1198 opinii</span>
              </div>
              <div className="story-float story-float-premium">
                <span className="story-float-badge">PREMIUM</span>
                <p>Indywidualne podejście do każdego włosa</p>
              </div>
            </div>

            <div className="story-copy" data-reveal>
              <Eyebrow number="01">O nas</Eyebrow>
              <h2>Pasja, precyzja<br /><em>i indywidualne podejście</em></h2>
              <p>Jul&amp;Szczepański Hair Concept to miejsce, które tworzą ludzie z pasją i pomysłem na każdy szczegół — taki, który wydobędzie z Ciebie to, co w Tobie najpiękniejsze.</p>
              <p>Specjalizujemy się w koloryzacjach i metamorfozach kształtu fryzury, a pielęgnację dobieramy indywidualnie do potrzeb Twoich włosów. Chcemy, by każdy, kto zagości w naszej pracowni, czuł się totalnie wyjątkowo.</p>
              <blockquote>Zapraszamy na wizytę, po której poczujesz miłość do swoich włosów.</blockquote>
              <ul className="story-features">
                {storyFeatures.map((item) => (
                  <li key={item}>
                    <span className="feature-check" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── USŁUGI ─── */}
        <section className="services section" id="uslugi">
          <Eyebrow number="02">Oferta</Eyebrow>
          <h2 className="services-heading">Usługi</h2>
          <p className="services-lead">Ceny orientacyjne — ostateczna wycena zależy od długości i kondycji włosów. Pełny cennik i rezerwacja online na Booksy.</p>
          <div className="service-grid">
            {services.map(({ name, desc, time, price, badge }, index) => (
              <article className="service-card" key={name} data-reveal style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
                <div className="service-card-top">
                  <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                  {badge && (
                    <span className={`service-badge${badge === 'PIELĘGNACJA' ? ' service-badge-care' : ''}`}>
                      {badge}
                    </span>
                  )}
                </div>
                <h3>{name}</h3>
                <p>{desc}</p>
                <div className="service-card-footer">
                  <strong>{price}</strong>
                  <span className="service-time">{time}</span>
                </div>
              </article>
            ))}
          </div>
          <a className="button button-dark services-cta" href={bookingUrl} target="_blank" rel="noreferrer">
            Pełny cennik na Booksy <span aria-hidden="true">→</span>
          </a>
        </section>

        {/* ─── PROCES ─── */}
        <section className="process section" id="proces">
          <div className="section-intro" data-reveal>
            <div>
              <Eyebrow number="03">Jak pracujemy</Eyebrow>
              <h2>Wizyta krok<br /><em>po kroku.</em></h2>
            </div>
            <p>Żadnych niespodzianek. Od pierwszej rozmowy do finalnej stylizacji — wiesz dokładnie, co się dzieje z Twoimi włosami.</p>
          </div>
          <ol className="process-grid">
            {processSteps.map(({ title, desc }, index) => (
              <li className="process-step" key={title} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
                <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ─── ZESPÓŁ ─── */}
        <section className="team section" id="zespol">
          <div className="section-intro" data-reveal><div><Eyebrow number="04">Poznaj nas</Eyebrow><h2>Dwie osobowości.<br /><em>Jedna wizja.</em></h2></div><p>Doświadczenie, technika i uważność. Wybierz stylistę, z którym stworzysz swój kolejny look.</p></div>
          <div className="team-grid">
            <article className="team-card" data-reveal><figure><img src={images.jakub} alt="Jakub Szczepański, stylista i kolorysta" loading="lazy" /><span>01</span></figure><div><p className="role">Stylista · Kolorysta</p><h3>Jakub<br />Szczepański</h3><p>Specjalista zaawansowanych koloryzacji i metamorfoz. Łączy techniczną precyzję z wyczuciem formy i troską o zdrowie włosa.</p><a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Umów wizytę z Jakubem ↗</a></div></article>
            <article className="team-card team-card-reverse" data-reveal><figure><img src={images.julita} alt="Julita Jul, stylistka i ekspertka koloryzacji blond" loading="lazy" /><span>02</span></figure><div><p className="role">Stylistka · Blond Expert</p><h3>Julita<br />Jul</h3><p>Ekspertka koloryzacji, szczególnie blond. Pełne doradztwo, nowoczesne strzyżenia i ciepła atmosfera od pierwszej minuty.</p><a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Umów wizytę z Julitą ↗</a></div></article>
          </div>
        </section>

        {/* ─── GALERIA ─── */}
        <section className="gallery-section section" id="galeria">
          <div className="gallery-heading" data-reveal><Eyebrow number="05">Portfolio</Eyebrow><h2>Efekty, które<br /><em>mówią same za siebie.</em></h2><a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">Zobacz Instagram ↗</a></div>
          <div className="gallery-grid">
            {gallery.map(([file, alt], index) => <figure key={file} className={`gallery-item gallery-item-${index + 1}`} data-reveal style={{ transitionDelay: `${(index % 2) * 100}ms` }}><img src={`${galleryBase}${file}`} alt={alt} loading="lazy" /><figcaption><span>0{index + 1}</span>{alt}</figcaption></figure>)}
          </div>
        </section>

        {/* ─── OPINIE ─── */}
        <ReviewsSlider />

        {/* ─── BOOKING BANNER ─── */}
        <section className="booking-banner">
          <div data-reveal>
          <p>Gotowa na zmianę?</p><h2>Twoje najlepsze włosy<br /><em>zaczynają się tutaj.</em></h2><a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">Wybierz termin <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section className="faq section" id="faq">
          <div className="faq-inner">
            <div className="faq-heading" data-reveal>
              <Eyebrow number="07">FAQ</Eyebrow>
              <h2>Częste<br /><em>pytania.</em></h2>
              <p>Nie znajdujesz odpowiedzi? Napisz do nas na Instagramie — odpowiadamy szybko.</p>
              <a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">Napisz na Instagramie ↗</a>
            </div>
            <div className="faq-list" data-reveal>
              {faqItems.map(({ q, a }) => (
                <details className="faq-item" key={q}>
                  <summary>
                    {q}
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ─── KONTAKT ─── */}
        <section className="contact section" id="kontakt">
          <div className="contact-inner">
            <div className="contact-left" data-reveal>
              <Eyebrow number="08">Kontakt</Eyebrow>
              <h2>Odwied&oacute;&#x17C;&nbsp;nas</h2>
              <p className="contact-desc">Salon na Bemowie &mdash; łatwy dojazd, parking i przestrzeń, w kt&oacute;rej poczujesz się wyjątkowo.</p>

              <div className="contact-block">
                <span className="contact-label">Adres</span>
                <p className="contact-value">Budy 5B, lokal U1<br />01-459 Warszawa, Bemowo</p>
                <a className="contact-map-link" href="https://www.google.com/maps/search/?api=1&query=Budy+5B+01-459+Warszawa" target="_blank" rel="noopener noreferrer">Otwórz w Mapach Google →</a>
              </div>

              <div className="contact-block">
                <span className="contact-label">Rezerwacja</span>
                <p className="contact-value">Booksy &mdash; Jul&amp;Szczepański Hair Concept</p>
                <a className="contact-map-link" href={bookingUrl} target="_blank" rel="noopener noreferrer">Zarezerwuj termin →</a>
              </div>

              <div className="contact-block">
                <span className="contact-label">Social media</span>
                <div className="contact-social">
                  <a className="contact-social-pill" href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a className="contact-social-pill" href="https://www.facebook.com/625530624257920" target="_blank" rel="noopener noreferrer">Facebook</a>
                </div>
              </div>

              <div className="contact-block">
                <span className="contact-label">Udogodnienia</span>
                <div className="contact-amenities">
                  {['Parking', 'Wi-Fi', 'Karty płatnicze', 'Dostępność', 'Zwierzęta OK'].map((a) => (
                    <span key={a} className="contact-amenity">{a.toUpperCase()}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2442.588!2d20.910!3d52.235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47193388080a3d53%3A0x8f26a82a6c1b0e8b!2sBudy%205B%2C%2001-466%20Warszawa!5e0!3m2!1spl!2spl!4v1234567890"
                title="Lokalizacja salonu Jul i Szczepański Hair Concept, Budy 5B Warszawa Bemowo"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><span>© 2026 Jul&amp;Szczepański Hair Concept</span><span>Salon fryzjerski · Warszawa Bemowo</span><a href="#start">Wróć na górę ↑</a></footer>
      <a className="mobile-booking" href={bookingUrl} target="_blank" rel="noreferrer">Umów wizytę <span>↗</span></a>
    </>
  )
}
