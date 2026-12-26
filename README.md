# Skaičiai

Skaičiuotuvas, kuris supranta lietuviškai parašytą užduotį, suskaičiuoja tiksliai, parodo skaičiavimus ir pats pasitikrina atsitiktiniu testu. Veikia be interneto.

## Kaip naudotis

Atsisiųsk `index.html` ir atidaryk naršykle. Daugiau nieko nereikia: nei interneto, nei diegimo. Istorija saugoma tik tavo įrenginyje.

## Ką supranta

| Sritis | Pavyzdžiai |
|---|---|
| Kortos | `su 15 kortų, 5 6 7 poros, straight 6-10, flush 8, full house 4+3, straight flush 6` |
| Kortų sąlygos | `2 kaladės`, `36 kortų kaladė`, `2 džokeriai`, `tūzas tik aukštas`, `3 vienodos`, `2 tūzai`, `4 širdys` |
| Testas | pridėk `15 mln kartų` ir testas pasileis pats |
| Skaičiai | `1000!`, `2^5000`, `1/3 + 0,1`, `√-4`, `(2+3i)^2`, `C(52; 15)`, `sin(30°)`, `200 + 15%` |
| Variantai | `deriniai iš 10 po 3`, `variacijos iš A, B, C po 2`, `kėliniai 8`, `... su pasikartojimais` |
| Kauliukai | `3 kauliukai, suma bent 15`, `5 kauliukai, bent 2 šešetai`, `4 kauliukai, 3 vienodi` |
| Loterija, monetos, bandymai | `loterija 6 iš 48 + 1 iš 5`, `10 monetų, bent 7 herbai`, `20 bandymų, tikimybė 30 %, bent 8 sėkmės` |
| Lygtys | `x^2 - 4x + 13 = 0`, `x + y = 10; x - y = 2` |
| Procentai | `15% nuo 200`, `25 yra kiek procentų nuo 80`, `kiek procentų pakito nuo 80 iki 100` |
| Pirminiai | `pirminiai 360`, `ar 97 pirminis` |

Jei užduoties nesupranta, taip ir pasako, o ne spėja.

## Kaip skaičiuojama

- **Tiksliai.** Sveikieji skaičiai ir trupmenos neapvalinami. Begalinės reikšmės (√2, π, sin) skaičiuojamos 60 skaitmenų tikslumu ir pažymimos „≈“.
- **„Bent“ ir „tiksliai“.** „Bent flush 6“ apima ir flush 7, 8 ir t. t. „Tiksliai flush 6“ – ilgiausias flush yra būtent 6.
- **Testas.** Atsitiktinai dalija kortas ir jas tikrina tiesiogiai, nesinaudodamas tiksliomis formulėmis. „Nesutampa“ rodoma, kai toks skirtumas atsitiktinai pasitaikytų rečiau nei 1 kartą iš 10 000. „Per reta“ – tikėtini mažiau nei 5 atvejai, todėl išvados daryti negalima.

## Ribos

Iki 60 kortų rankoje, 8 kaladžių, 8 džokerių. Visi skaitmenys rodomi iki 100 000 skaitmenų; didesnių skaičių parodomas skaitmenų kiekis ir pirmieji skaitmenys. Sprendžiamos vieno nežinomojo lygtys iki 30 laipsnio ir tiesinės sistemos.

## Kūrėjui

Kodas yra `src/`. `index.html` sudedamas iš jo:

```
node build.mjs
node --test test/engine.test.mjs
```

`sw.js`, `manifest.webmanifest` ir `icon.png` reikalingi tik jei puslapis keliamas į svetainę (pvz. GitHub Pages): tada jį galima įsidiegti telefone.
