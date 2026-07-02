# Infomed Software — InterClinic® (redesign)

Nowoczesny, responsywny redesign strony [infomed-software.pl](https://www.infomed-software.pl/)
dla firmy Infomed Software Sp. z o.o. i systemu **InterClinic®** (oprogramowanie dla
przychodni i szpitali).

## Stack

- Statyczny **HTML + CSS + JavaScript** (bez build-stepu)
- **Three.js** + **GSAP ScrollTrigger** (vendorowane lokalnie w `assets/vendor/`)
- Dwujęzyczność **PL / EN** (przełącznik w nagłówku, zapamiętywany w `localStorage`)
- Font: Inter (Google Fonts)
- W pełni responsywny (desktop / tablet / mobile)

## Kinowa animacja scrollowa (3 akty)

Sekcja `#story` to przypięta (pinned) scena WebGL sterowana scrollem —
~9000 cząsteczek morfuje między trzema aktami:

1. **Papierowy chaos** — rozrzucone kartki na biurku, ciepłe światło, drżenie kamery
2. **Cyfrowa transformacja** — kartki rozpuszczają się w świecące strumienie danych (blue-teal)
3. **Pełna kontrola** — cząsteczki układają się w czysty pulpit (sidebar, karty, kalendarz, lista pacjentów), spokojny odjazd kamery

Dodatkowo: pole cząsteczek w hero (reaguje na kursor), animowane liczniki,
paralaksa, tilt 3D na kartach. Przy `prefers-reduced-motion` animacje są
wyłączane, a sekcja story pokazuje statyczną treść.

## Struktura

```
index.html            # cała strona (one-page)
assets/
  css/styles.css      # system projektowy (medtech: granat + turkus)
  js/i18n.js          # słownik tłumaczeń PL / EN
  js/main.js          # przełącznik języka, menu mobilne, scroll-reveal
  img/                # (miejsce na zasoby graficzne)
```

## Sekcje

Hero · pasek zaufania · Dlaczego my · Oferta (przychodnie) · Oferta (szpitale) ·
pasek statystyk · Klienci i Partnerzy · Aktualności · CTA · Kontakt (z mapą) · Stopka.

## Uruchomienie

Otwórz `index.html` w przeglądarce lub uruchom lokalny serwer:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Uwagi

- Treść i dane kontaktowe pochodzą z obecnej strony infomed-software.pl.
- Grafiki produktowe są odwzorowane jako stylizowane makiety UI (placeholder) —
  docelowo można podmienić na realne zrzuty ekranu z systemu InterClinic.
