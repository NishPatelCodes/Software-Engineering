# Lesson 2: ML Types, Overfitting & Model Evaluation (COMP 3613)
Slides: Intro to ML part 1 & 2, Model Evaluation and Selection. Textbook: Chapter 19, sections 19.1–19.2.

## What is learning?
- An agent **learns** if it improves its performance on future tasks after making observations of the world.
- Needed for unknown environments (the designer isn't omniscient). It's also a way to build systems: expose the agent to reality instead of hand-coding rules.
- Learning changes the agent's decision mechanisms to improve performance.
- **Deduction** = top-down (general rule → examples). **Induction** = bottom-up (examples → general rule). **ML uses induction.**

## Types of learning (by feedback)
```mermaid
flowchart TD
    L[Learning type depends on feedback] --> S[Supervised: correct answer given for each example]
    L --> U[Unsupervised: no answers, no critic]
    L --> R[Reinforcement: occasional rewards or a final outcome]
    S --> S1[ANN, decision trees, k-NN, Bayesian nets, SVM]
    U --> U1[K-Means, self-organizing maps: finds clusters]
    R --> R1[TD-learning, Q-learning, related to MDPs]
```
- Supervised = labelled data. Unsupervised = patterns in unlabelled data. Reinforcement = actions + rewards. (Sample Q23)
- Unsupervised learning needs labelled data: **False**. (Sample Q19)
- Textbook extra: semi-supervised = a few labelled examples plus many unlabelled.

## Supervised inductive learning
- Data Dₙ = {(x⁽¹⁾, y⁽¹⁾) … (x⁽ⁿ⁾, y⁽ⁿ⁾)} from an unknown true f. Find a hypothesis **h ≈ f** to predict new x's. It's a problem of **representation and search** for the best h.
- **Regression** = numeric y (curve fitting). **Classification** = categorical y. Two values ({+1, −1}) = **binary classification**.
- 7 steps: get data, extract features, define the solution space, characterize the objective, find an algorithm, run it, validate.
- Linear problems (linear functions / linearly separable) vs non-linear problems.

```mermaid
flowchart LR
    T["Training examples (x, f(x))"] --> I[Inductive learning system]
    I --> H["Hypothesis h(x) ≈ f(x)"]
    E[Testing examples] --> H
    H --> O["Output classification (x, h(x))"]
```

## Generalization & inductive bias
- **Generalization** = good performance on new cases (otherwise just use a lookup table). Validate with a previously unseen test set.
- h is **consistent** if it agrees with f on all training examples.
- **Inductive bias** = an algorithm's assumptions about how inputs relate to the output. **Ockham's razor:** prefer the simplest hypothesis consistent with the data.
- Sources (Mitchell, 1980): universal heuristics (Ockham), knowledge of intended use (medical diagnosis), knowledge of the source (teacher), analogy with previously learned tasks. There's no one best bias.

## Overfitting / underfitting / bias–variance
```mermaid
flowchart LR
    A["Underfitting: too simple. High bias, low variance. Poor on training AND test"] --> B["Just right: good on both"] --> C["Overfitting: too complex. Low bias, high variance. Great on training, poor on test"]
```
- **Overfitting:** good on training data, poor generalization. It pays too much attention to the particular dataset (and its noise). (Sample Q7 = B)
- **Underfitting:** fails to find the pattern. Poor on training AND other data.
- **Bias:** error from approximating a complex problem with a too-simple model → underfit.
- **Variance:** error from sensitivity to small fluctuations in the training data → overfit.
- Tradeoff: low bias/high variance = complex, overfits. High bias/low variance = simple, underfits.

## Computational learning theory
- Questions it asks: how close h is to f when f is unknown, how complex h should be, how many examples are needed, how to avoid overfitting, how long training takes.
- The answers depend on the complexity of the true function, the desired **accuracy** (e.g. 75%) and the desired **confidence** (19/20 = 95%). Accuracy = correctness. Confidence = certainty.
- **PAC (Probably Approximately Correct), Leslie Valiant 1984:** any h consistent with a sufficiently large training set is unlikely to be seriously wrong.
- True error: err(h) = P[c(x) ≠ h(x)].
- Textbook extra: m ≥ (1/ε)(ln(1/δ) + ln|H|). More hypotheses → more examples needed.
- Typing example: classify person A vs B using features M (mistakes) and T (typing time). Fit logistic regression, an ANN or a decision tree, then test on independent samples.
- Applications: medicine, manufacturing, marketing, finance, banking, fraud detection, web mining, user modelling, spam filtering, robotics, defense.

## Model evaluation
- Goal: choose the h that best fits **future** examples.
- **Stationarity:** future examples are like past ones and independent, i.e. **i.i.d.** (independent and identically distributed).
- **Training error:** P(training example misclassified). **Test error:** P(independent test example misclassified). **True error:** P(any example in the population X misclassified). It's rarely measurable, so estimate it with the test error.
- **Learning curve:** % error/correct on the test set vs training set size.

## Train / validation / test
```mermaid
flowchart LR
    D[Available examples] -->|"~70%"| TR[Training set: builds the model]
    D --> V[Validation set: compares models and tunes hyperparameters]
    D -->|"~30%"| TE[Test set: final test error only]
```
- The validation set ≠ the test set. It's used to select the best model or hyperparameters on unseen data.
- Hypothesis space choices: by kind (DT, polynomial, ANN) or by amount (polynomial degree, number of nodes).
- **Model selection:** as complexity rises, training error keeps falling while validation error falls and then rises. **Pick the lowest validation error, just before overfitting.**
- Textbook extra: don't "peek" (use the test set while choosing a model).

## Cross-validation (small data)
```mermaid
flowchart TD
    A[Split data into k=5 folds] --> B[Round 1: train on 4 folds, validate on fold 1]
    B --> C[Repeat 5 times, each fold validates once]
    C --> D[Average the error, then get the std dev and confidence interval]
```
- Gets the most use out of the data, with several models on different train/validation splits. Textbook extra: LOOCV = k = n. Common k is 5 or 10.

## Confidence interval
- **95% CI = P ± 1.96 × √(P(1−P)/n)**, where P = error rate = incorrect / n and z = 1.96.
- Example: P = 0.25, n = 100 → √(0.001875) ≈ 0.043 → 1.96 × 0.043 ≈ 0.085 → **[0.165, 0.335]**.
- 85% accuracy on 1,000 examples (850 correct) with a 95% CI of [82%, 88%] = a measure of uncertainty in the estimate.
- Comparing h1 vs h2: overlapping error bars is a quick, imprecise check. The models count as different if their mean error rates are statistically different.

## Loss functions & regularization
- L1 absolute = |y − ŷ|. L2 squared = (y − ŷ)². Both are for continuous outputs. L0/1 = 0 if y = ŷ, else 1 (discrete).
- Empirical loss = average loss over the N examples in E. **ĥ\* = argmin over h ∈ H of EmpLoss(h)**.
- Finding f isn't obvious: f may not be in H, the data has variance, and H may be complex.
- **Regularization:** Cost(h) = EmpLoss + λ·Complexity(h), with 0 ≤ λ ≤ 1 as a hyperparameter. For regression, penalize the sum of squared coefficients.

## Hyperparameter tuning (decision trees)
- **M** = max features to consider per split. **C** = min samples per leaf.
- Hand-tuning, **grid search** (all combinations, best on validation), random search.
- Strategy: wide range first, then narrow and fine-tune (best in the slide grid: 81%).
- Steps: set a max acceptable error, train with overfitting prevention, test on a separate test set.
- 6 guidelines: start with DTs, get a suitable training set, code inputs sensibly, build the simplest tree by tuning, prevent overfitting, check generalization with cross-validation.

---

## Quiz with answers (10 marks)

**1. Give the slide definition of learning for a machine. Does ML use induction or deduction? (1)**

An agent learns if it improves its performance on future tasks after making observations of the world. ML uses **induction**, building a general rule from specific examples.

**2. Which learning type fits each case? (1.5)**


(a) Grouping customers with no labels: **unsupervised**.

(b) A robot that only learns whether it won at the end: **reinforcement**.

(c) Predicting house prices from past sales: **supervised** (regression).

**3. What's the difference between overfitting and underfitting? Which goes with high variance? (1.5)**

Overfitting means the model is too complex and fits the training data, noise included, so it's great on training but poor on test. Underfitting means the model is too simple, so it's poor on both. **Overfitting** goes with high variance; underfitting goes with high bias.

**4. What is Ockham's razor, and what kind of thing is it? (1)**

Prefer the simplest hypothesis that is consistent with the data. It's an **inductive bias**, specifically a preference bias.

**5. Name the 3 types of error. Which one can we rarely measure, and how do we estimate it? (1.5)**

Training error, test error and true error. The **true error** (over the whole population) can rarely be measured, so we **estimate it with the test error** from an independent test set.

**6. What's the validation set for, and why isn't it the same as the test set? (1)**

It's for comparing model variations and tuning hyperparameters (model selection) on data the model hasn't trained on. The test set is kept untouched for one final, honest estimate. Using it during selection is "peeking" and makes the score look better than it really is.

**7. When would you use k-fold cross-validation? For k = 5, how many times do you train? (1)**

When the dataset is small, so you can't afford to set aside a large separate set. With k = 5 you train **5 times**, each time holding out a different fold.

**8. A model gets 20 of 100 test examples wrong. Work out the 95% CI for its error rate. (1.5)**


P = 20/100 = 0.2. sd = √(0.2 × 0.8 / 100) = √0.0016 = 0.04. 1.96 × 0.04 = 0.0784.

CI = 0.2 ± 0.0784 = **[0.1216, 0.2784]**.
