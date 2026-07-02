# Infomed Software — InterClinic® (redesign)

Nowoczesny, responsywny redesign strony [infomed-software.pl](https://www.infomed-software.pl/)
dla firmy Infomed Software Sp. z o.o. i systemu **InterClinic®** (oprogramowanie dla
przychodni i szpitali).

## Stack

- Statyczny **HTML + CSS + JavaScript** (bez build-stepu, bez zależności)
- Dwujęzyczność **PL / EN** (przełącznik w nagłówku, zapamiętywany w `localStorage`)
- Font: Inter (Google Fonts)
- W pełni responsywny (desktop / tablet / mobile)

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
