---
titre: Why treated patients seem to live longer than they do
resume: Immortal time bias can create a survival benefit out of nothing. Here is how to spot it.
sujet: Methods
date: 2027-01-03
image: barres
---
Suppose we follow patients from diagnosis and compare those who received a drug with those who never did. To count as treated, a patient must live long enough to start the drug. Anyone who dies early lands in the untreated group.

The treated group is therefore given a period during which nobody can die. That guaranteed survival is called immortal time, and it flatters the drug even when the drug does nothing.

![Two patients followed from diagnosis. Patient A survives until treatment starts. Patient B dies before treatment could start.](images/temps-immortel-en.svg "Schematic. Classifying patients by what happens later gives Patient A guaranteed survival.")

## How much it can matter

An English registry study looked at surgery for early-stage lung cancer in patients aged 70 to 89. Comparing operated and non-operated patients directly gave a large survival advantage at one year. After emulating a target trial, that advantage was halved. A benefit remained, but much of the first estimate came from the way patients were compared.

::: barres
Direct comparison | 22 | 22 points
Target trial emulation | 11 | 11 points
:::

Difference in one-year survival. Source: [Maringe et al., Int J Epidemiol, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7823243).

## What to look for in a paper

Check three dates: when patients become eligible, when they are assigned to a group, and when follow-up starts. In a randomised trial the three coincide. When they do not, ask what happened in between.

## The main ways to handle it

The bias is common. In a [review of 162 cohort studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC12801502/), about one in five was at high risk. Several methods exist, and they do not all answer the same question.

| Method | How it works | Watch out for |
|---|---|---|
| **Active comparator, new users** | Compare patients starting drug A with patients starting drug B. Follow-up starts at the first dose for everyone. | You need a credible comparator. It does not answer "treat or not treat". |
| **Sequential trials** | Start a new small trial at each possible start date, then pool them. | The same patients are used several times, which the variance must reflect. |
| **Clone, censor, weight** | Place each patient in both strategies, censor when they deviate, and weight to correct for that censoring. Variant: draw one strategy at random per patient. | The factors that explain deviation must be measured. Estimates the effect of following the strategy. |
| **Parametric g-formula** | Model how patients evolve, then simulate their outcomes under [each strategy](https://arxiv.org/html/2212.11398v2). | Relies on several models, all of which must be well specified. |
| **Time-dependent Cox model** | Count patients as untreated until the day they start. | Gives a hazard ratio, harder to turn into a decision. Confounding that changes over time needs more work. |
| **Landmark analysis** | Choose a date, keep patients still followed at that point, and classify them on what they have received so far. | Early deaths are left out and the choice of date matters. Results apply only to those who reach it. |
| **Prescription time-distribution matching** | Give untreated patients a start date drawn from the treated group. | Bias can remain: a [simulation study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4983651) found it did not adequately solve the problem. |
| **Multiple imputation** | Treat the missing start date of untreated patients as missing data and impute it. | A [recent proposal](https://pmc.ncbi.nlm.nih.gov/articles/PMC11782076/), resting on an assumption that cannot be tested. |

One shortcut to avoid: simply deleting the time before treatment. In the same simulation study, the results stayed biased.

Specialists do not all rank these methods the same way. One [simulation comparison](https://arxiv.org/pdf/2202.02369) found the most reliable results with the time-dependent model and sequential trials. The other methods it tested, cloning included, could stay biased. Showing two methods side by side is therefore a good habit.

## How to choose

- **Two drugs to compare?** Start with an active comparator and new users.
- **Treat or not, with many possible start dates?** Consider sequential trials.
- **A strategy with a time window, such as "start within three months"?** Clone, censor and weight.
- **A quick check of an existing result?** A time-dependent Cox model shows whether the benefit survives.

Whichever you choose, the first step is the same. [Define the trial you would have run](https://pmc.ncbi.nlm.nih.gov/articles/PMC5124536), then align the three dates. No method removes the need to measure the right confounders.

::: retenir
If "treated" was defined using information from after the start of follow-up, do not rely on the survival gain until it has been re-analysed.
:::
