# Can two matching totals hide a difference?

[Try it in English](https://omarhamdii87.github.io/urea-check/) · [جرّب الحساب بالعربية](https://omarhamdii87.github.io/urea-check/#ar) · [Discuss the public data](https://github.com/Omarhamdii87/cbam-egypt-data/discussions/5)

Two fictional orders of 100 tonnes each give a total of 214 tCO₂e by either method. Look at the individual lines and the differences are −1 and +1 tCO₂e. Double the second order. The component sum now gives 354 and the published totals give 353.

The worksheet compares two ways of reading displayed numbers in the Egyptian defaults for the EU Carbon Border Adjustment Mechanism (CBAM). It cannot determine actual emissions, explain the differences or calculate what anyone owes.

## Reproduce the comparison in Python

[Read the worked notebook](https://nbviewer.org/github/Omarhamdii87/urea-check/blob/main/order-mix.ipynb) · [Open in Colab](https://colab.research.google.com/github/Omarhamdii87/urea-check/blob/main/order-mix.ipynb) · [Notebook source](order-mix.ipynb)

Keep total mass at 200 tonnes and order 50 tonnes of 31021015 and 150 tonnes of 31021019. The component sum gives 247 tCO₂e and the published totals give 246. The notebook shows nine product mixes and checks the 220 kg outside the four detailed rows. It includes the input data and uses only the Python standard library.

## Try it offline

Download the repository ZIP, extract it and open `index.html`. The four inputs stay in the browser. No account, installation or network request is needed to calculate. Use a decimal point or the Arabic decimal separator. The CSV uses the same English column names in either language so a reader can compare the two files directly.

## Reproduce the trade example

Use the [29 November 2026 release](https://github.com/Omarhamdii87/cbam-egypt-data/tree/178c7e72fdf5fa1d4bc088908a34cd30771628c8/data). The comparison uses the Egyptian direct, indirect and total figures before mark-up. Take the four product weights from the 2025 Comext extract and divide the 100 kg units by ten to get tonnes.

| CN code | Tonnes | Direct + indirect | Published | Difference in tCO₂e |
|---|---:|---:|---:|---:|
| 31021012 | 15,534.000 | 0.44 + 0.02 | 0.46 | 0 |
| 31021015 | 298,692.346 | 0.72 + 0.02 | 0.75 | −2,986.92346 |
| 31021019 | 2,817,697.957 | 1.32 + 0.08 | 1.39 | +28,176.97957 |
| 31021090 | 165,251.209 | 1.29 + 0.07 | 1.36 | 0 |

Components give 4,397,696.76008 tCO₂e. Published totals give 4,372,506.70397 tCO₂e. The difference of +25,190.05611 tCO₂e measures sensitivity to arithmetic under those weights. This is a historical mix applied to a different year's factors. The extra decimal places let readers reproduce the calculation. They do not indicate measurement precision.

One check matters before scaling the case. These rows total 3,297,175.512 tonnes. The parent figure includes another 0.220 tonnes under 310210XX. The worksheet assigns no factor to this residual and never adds a parent to its own components.

## Check the method

Run `node test.cjs` for the three scenarios and input checks. The calculation uses integer kilograms and factors in hundredths. The interactive tool is in `app.js` and the arithmetic in `math.js`.

AI assisted with coding and tests. A repeatable prompt for the public data is “Use the four numeric eight-digit codes starting with 310210. Compare direct plus indirect with published totals by code. State the trade unit and keep full precision.” Then ask “Does the mass reproduce the parent row? Explain the residual without assigning it a factor.” Check the answer against the original rows. Rounded tonnes in a summary table cannot reproduce this comparison exactly.

## Credit

[Omar Hamdy](https://omarhamdy.com/), [data release](https://doi.org/10.5281/zenodo.23898571) of 29 November 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source data © European Union. [European Commission](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-legislation-and-guidance_en) and Eurostat Comext DS-045409 for EU imports from Egypt, updated 13 November 2026. Four product codes selected, quantities converted and comparisons calculated. Font licences are in `fonts/`.
