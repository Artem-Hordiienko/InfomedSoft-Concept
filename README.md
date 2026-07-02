# Infomed Software — InterClinic® (premium redesign)

Kinowy, w pełni animowany redesign strony [infomed-software.pl](https://www.infomed-software.pl/)
dla firmy Infomed Software Sp. z o.o. i systemu **InterClinic®** — ciemny motyw
premium w klimacie medtech.

## Stack

- Statyczny **HTML + CSS + JavaScript** (bez build-stepu)
- **Three.js** (WebGL particles) + **GSAP ScrollTrigger** + **Lenis** (smooth scroll)
  — vendorowane lokalnie w `assets/vendor/`
- Dwujęzyczność **PL / EN** (przełącznik, `localStorage`)
- Fonty: Inter + JetBrains Mono (Google Fonts)
- Responsywny; pełny fallback dla `prefers-reduced-motion`

## Doświadczenie (scroll choreography)

1. **Preloader** — rysująca się linia EKG + licznik 0→100
2. **Hero** — gigantyczna typografia z animacją liter, obrys „bez chaosu.",
   pole cząsteczek reagujące na kursor, rysująca się linia EKG, magnetyczne CTA
3. **Kinowa historia (3 akty)** — przypięta scena WebGL: ~9k cząsteczek morfuje
   papierowy chaos → strumienie danych → czysty pulpit systemu
4. **Marquee** — dwa pasy partnerów/modułów płynące w przeciwnych kierunkach,
   przyspieszające przy scrollu
5. **Dlaczego my** — przypięta sekcja z horyzontalnym scrollem kart
6. **Oferta** — przychodnie / szpitale, paralaksa makiet UI, wielkie numery 01/02,
   reveal przez clip-path
7. **Statystyki** — ogromne liczniki + linia EKG rysowana scrollem
8. **Ekosystem** — orbitujące pierścienie integracji wokół InterClinic®
9. **News / CTA / Kontakt** — glow-cards, pulsujący orb, mapa w ciemnym motywie

Do tego: custom cursor, pasek postępu scrolla, chowający się header,
magnetyczne przyciski, licznik statystyk, smooth scroll (Lenis).

## Struktura

```
index.html
assets/
  css/styles.css      # ciemny design system premium
  js/app.js           # cała choreografia + i18n + interakcje
  js/story.js         # kinowa scena WebGL (3 akty)
  js/i18n.js          # słownik PL / EN
  vendor/             # three.js, gsap, ScrollTrigger, lenis
```

## Uruchomienie

Otwórz `index.html` w przeglądarce lub uruchom lokalny serwer:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Uwagi

- Treść i dane kontaktowe pochodzą z obecnej strony infomed-software.pl.
- Makiety UI to stylizowane placeholdery — można podmienić na realne zrzuty
  ekranu systemu InterClinic.
