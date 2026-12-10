---
title: "A rolling average beat all six of my maize price models"
date: 2026-06-15
summary: "Predicting monthly maize prices at Owino market, Kampala. A three-month average won, and my best-looking model was leaking future data."
---

I set out to predict next month's retail maize price at Owino market in Kampala and serve it as an API. Six model versions and a Prophet experiment later, the best result came from three lines of code: the average of the last three months.

This note covers what each model tried, why the best-looking one was cheating, and why simple baselines win on data like this.

## The setup

- **Data:** World Food Programme monthly retail prices for Owino, January 2010 to April 2025. 177 rows, one price per month.
- **Target:** next month's price in UGX/kg.
- **Metric:** mean absolute error (MAE) on 2024.
- **Baseline:** the mean of the last three months. MAE **196 UGX/kg**.

Every model below had to beat 196 to be worth deploying.

## What each version tried

**v1–v2, Random Forest on lags (MAE ~700).** Lag features, rolling means, month and year. The 2022–2023 spike, with maize at 3,500 UGX/kg, was in training. The 2024 fall back to 1,700–2,000 was in the test set. A Random Forest can't predict below the range it was trained on, so it kept forecasting high prices after they had dropped.

**v3, maize CPI (MAE 224, but fake).** Adding Uganda's maize-specific consumer price index dropped the error to 224. Then I noticed the model was using the *same month's* CPI to predict the same month's price. In production nobody has that number: UBOS publishes it weeks later. With last month's CPI, the value actually available at prediction time, the error rose to **268**.

There was a second cost. Maize-specific CPI only exists from the 2017 rebasing, so using it cut training data from 177 rows to 65.

**v4, global maize price and exchange rate (MAE 223).** I swapped CPI for the World Bank's global maize price and the UGX/USD rate. Both go back far enough to restore training data from 2010. The error barely moved. Feature importances showed why: last month's price (38%) and the three-month mean (18%) did most of the work. The model was mostly saying "next month will look like last month." Uganda trades maize with its neighbours, not Chicago, and the detrended correlation with the global price was only 0.275.

**v5, inflation-adjusted prices (MAE 263).** I deflated prices by CPI, trained on real prices and re-inflated the predictions. It got worse. The CPI signal the model had been using was genuine context, not just noise.

**v6, regional prices and seasonality (MAE 216).** I used Kenyan and Tanzanian maize prices in place of the global price, and added 6- and 12-month lags, a momentum feature and cyclical month encoding. That gave the best honest model. One caveat: WFP's Kenya series ends in 2022 and Tanzania's in 2020, so for the 2024 test period the model fell back to the global price. The regional signal helped training more than it helped the test.

**Prophet (MAE 1,169).** It fitted the 2017–2023 upward trend and carried it into 2024, predicting 3,000–3,500 when prices were under 2,000. That's six times worse than the baseline.

## Results

| Model | MAE (UGX/kg) |
|---|---|
| **3-month rolling mean** | **196** |
| v6: regional prices + seasonality | 216 |
| v4: global price + exchange rate | 223 |
| v3: same-month CPI (leaky) | 224 |
| v5: inflation-adjusted | 263 |
| v3: last month's CPI (honest) | 268 |
| Prophet | 1,169 |

## Why the baseline wins

This isn't peculiar to maize. The Makridakis forecasting competitions found the same thing decades ago: on short, strongly autocorrelated series, simple methods are hard to beat.

Here, three things worked against the models:

- **Too little data.** 177 monthly points are not enough for a model to learn anything that last month's price doesn't already tell it.
- **A regime change in the test period.** The 2024 correction followed a spike that dominated training. Every model learned "prices are high." The rolling mean simply followed the price down.
- **Little signal outside the series itself.** Global prices and exchange rates contributed a few percent each.

## What I'd do the same way next time

- **Ask of every feature: would I have this value at prediction time?** That question turned a 224 into a 268, and it's the bug most likely to cost money in production.
- **Set the dumb baseline first** and report every model against it, including the ones that lose.
- **Keep the honest number even when it's worse.** I deployed v6 at 216 as the best honest model, and the project README leads with the fact that the rolling mean beats it.

## What exists

- A data pipeline from WFP, World Bank and UBOS sources to features and trained models.
- A FastAPI service that fetches live regional prices, global prices and exchange rates, with fallbacks when a source is missing.
- The datasets and the v6 model published on Hugging Face.

Code and notebooks: [github.com/byabasaija/east-africa-food-prices](https://github.com/byabasaija/east-africa-food-prices)
