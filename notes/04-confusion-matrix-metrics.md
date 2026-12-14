# Lesson 4: Confusion Matrix and Evaluation Metrics

**Source:** the evaluation slides (18–22) and the "Network Training" slides 8–11 in `ANN Design and Evaluation`, plus the class image `CM (3613-FA01).png`.
**On the exam:** Sample Q29 (5 marks) gives a confusion matrix and asks for accuracy, precision and recall, plus what false positives and false negatives mean. There's no calculator, so practise the fractions by hand.

---

## 1. The big idea

A model has been trained. Now we want to know **how good it is**. Accuracy alone can fool you. Say 99 of 100 emails are normal. A "model" that always says *not spam* scores 99% accuracy and never catches a single spam. So we split the results into **four boxes** and measure different things from them.

## 2. The confusion matrix (binary)

Each test example lands in exactly one box, depending on **what it really is** (actual) and **what the model said** (predicted).

| | **Predicted Positive** | **Predicted Negative** |
|---|---|---|
| **Actually Positive** | **TP** (true positive): caught it ✅ | **FN** (false negative): missed it ❌ |
| **Actually Negative** | **FP** (false positive): false alarm ❌ | **TN** (true negative): correctly ignored ✅ |

How to remember the names:
- The **second word** is what the model *said* (Positive or Negative).
- The **first word** says whether the model was *right* (True or False).
- So a **false positive** means the model said "positive" and was wrong. That's a false alarm.

```mermaid
flowchart TD
    E[Test example] --> A{Actually positive?}
    A -- yes --> P1{Model said positive?}
    A -- no --> P2{Model said positive?}
    P1 -- yes --> TP[TP: hit]
    P1 -- no --> FN[FN: miss]
    P2 -- yes --> FP[FP: false alarm]
    P2 -- no --> TN[TN: correct reject]
```

## 3. The five binary metrics (slide 19)

| Metric | Formula | Plain English | Use it when… |
|---|---|---|---|
| **Accuracy** | (TP+TN) / (TP+TN+FP+FN) | Out of everything, how much did it get right? | Classes are balanced |
| **Precision** (positive predictive value) | TP / (TP+FP) | When it says "positive", how often is it right? | False positives are costly (spam filter, so you don't lose real email) |
| **Recall** (sensitivity, true positive rate) | TP / (TP+FN) | Of the real positives, how many did it catch? | False negatives are costly (disease screening, so you don't miss a sick patient) |
| **F1-score** | 2·P·R / (P+R) | Harmonic mean, a balance of P and R | You care about both FP and FN |
| **Specificity** (true negative rate) | TN / (TN+FP) | Of the real negatives, how many did it correctly reject? | The "recall" of the negative class |

Memory trick: **Precision** looks along the *predicted* column, and **Recall** looks along the *actual* (real) row.

```mermaid
flowchart LR
    subgraph Row["Actual-positive row: Recall = TP/(TP+FN)"]
      TP1[TP] --- FN1[FN]
    end
    subgraph Col["Predicted-positive column: Precision = TP/(TP+FP)"]
      TP2[TP] --- FP1[FP]
    end
```

**Why the harmonic mean for F1?** It punishes imbalance. If P = 1.0 and R = 0.0, the plain average is 0.5, but F1 = 0. To get a high F1, a model has to be decent at **both**.

## 4. Worked example: Sample exam Q29 (spam)

| Actual \ Predicted | Spam | Not spam |
|---|---|---|
| **Spam** | 40 (TP) | 5 (FN) |
| **Not spam** | 10 (FP) | 45 (TN) |

Total = 100.
- **Accuracy** = (40+45)/100 = **85%**
- **Precision** = 40/(40+10) = 40/50 = **80%**
- **Recall** = 40/(40+5) = 40/45 = **88.89%** (8/9)
- *Extra:* **F1** = 2(0.8)(0.889)/(0.8+0.889) = 1.422/1.689 ≈ **0.842**
- *Extra:* **Specificity** = 45/(45+10) = 45/55 ≈ **81.8%**
- **False positive** here: a legitimate email gets flagged as spam, so you might miss an important message.
- **False negative** here: a spam email gets through to the inbox.

Hand-calculation tips (no calculator): 40/45 = 8/9 = 0.888…, 45/55 = 9/11 = 0.8181…, 1/9 = 0.111…, 1/11 = 0.0909…

## 5. Multiclass confusion matrix (slide 21 and the class image)

With more than two classes, the matrix is N×N. The **diagonal** holds the correct predictions. A row is what each example really was, and a column is what the model said.

| Actual ↓ / Predicted → | Cat | Dog | Rabbit | Row total |
|---|---|---|---|---|
| **Cat** | **30** | 5 | 5 | 40 |
| **Dog** | 4 | **31** | 5 | 40 |
| **Rabbit** | 2 | 3 | **15** | 20 |
| **Column total** | 36 | 39 | 25 | 100 |

- **Accuracy** = diagonal / total = (30+31+15)/100 = **76%**
- **Per-class (one-vs-rest):** treat one class as "positive" and lump the rest together as "negative".
  - **Cat:** precision = 30/36 ≈ **83.3%** (its column); recall = 30/40 = **75%** (its row)
  - **Dog:** precision = 31/39 ≈ **79.5%**; recall = 31/40 = **77.5%**
  - **Rabbit:** precision = 15/25 = **60%**; recall = 15/20 = **75%**
- What it tells you: when the model says "Rabbit", it's right only 60% of the time. Ten cats and dogs got called rabbits.
- *Extra:* the **macro average** is the plain mean over the classes, for example macro precision = (83.3+79.5+60)/3 ≈ 74.3%.

```mermaid
flowchart LR
    M[3x3 matrix] --> D[Diagonal = correct]
    M --> R[Row of class k = actual k, used for recall]
    M --> C[Column of class k = predicted k, used for precision]
```

## 6. Regression metrics (slide 20)

When the output is a **number** (a price or a temperature), there are no TP/FP boxes. We measure how far off the predictions are.

- **MAE** (mean absolute error) = (1/n) Σ |actual − predicted|, the average size of an error.
- **MSE** (mean squared error) = (1/n) Σ (actual − predicted)², which **punishes big errors more**, because squaring makes them grow fast.

Example: actual = 3, 5, 2 and predicted = 2, 5, 4. The errors are 1, 0 and 2.
- MAE = (1+0+2)/3 = **1.0**
- MSE = (1+0+4)/3 = 5/3 ≈ **1.67** (the error of 2 counted as 4)

## 7. Image metrics: IoU and Dice (slide 22)

- **Object detection** uses **IoU** (Intersection over Union) = area of overlap ÷ area of union, comparing the predicted box with the true box. A detection usually counts as **correct if IoU > 0.5**.
- **Segmentation** uses IoU (also called the **Jaccard index**) and the **Dice coefficient** = 2 × intersection ÷ (predicted area + true area).

Example: the predicted box has area 40, the true box has area 50, and the overlap is 20.
- Union = 40 + 50 − 20 = 70, so **IoU** = 20/70 ≈ **0.29**, which isn't a correct detection.
- **Dice** = 2(20)/(40+50) = 40/90 ≈ **0.44**. Dice is always ≥ IoU.

```mermaid
flowchart LR
    P[Predicted area 40] --> I[Overlap 20]
    T[True area 50] --> I
    I --> IoU["IoU = 20 / (40+50-20) = 0.29"]
    I --> Dice["Dice = 2x20 / (40+50) = 0.44"]
```

## 8. Measuring error properly and comparing two models (slides 8–11, kept light)

**How to estimate generalization error:**
- **Large sample** (plenty of data): one random split into 70% for development (the training set plus a validation set) and 30% for the **test set**. The test error is the generalization error, and you get **one** model.
- **Cross-validation** (small data): use 90% for training and validation and 10% for testing, and **repeat 10 times** (10-fold). That builds **10 models**, and the generalization error is the **mean test error ± the standard deviation**.

**Which of two ANN designs is better?** A slightly lower error might just be luck, so you need a **statistical test of hypothesis** to show the difference is significant.
- If you used the large-sample method, use **McNemar's test**.
- If you used cross-validation, use a **paired t-test** (for the difference of two proportions in classification, or the difference of means for function approximation).

**McNemar statistic = (|b − c|)² / (b + c)**
- **b** = the test examples model A got right but model B got wrong.
- **c** = the test examples model A got wrong but model B got right.
- Examples both models got right, or both got wrong, tell you nothing about which model is better, so the test ignores them.
- *Example:* b = 15 and c = 5 gives (10)²/20 = **5**. *(Textbook/stats extra: compare it with 3.84, the χ² value for 1 degree of freedom at 5%. Since 5 > 3.84, the difference is significant.)*

```mermaid
flowchart TD
    Q{How much data?} -- large --> L[70/30 split, 1 model] --> MN["McNemar: (abs(b-c))^2/(b+c)"]
    Q -- small --> CV[10-fold CV, 10 models, mean +/- sd] --> PT[Paired t-test]
```

---

## Textbook extra (AIMA Ch 19, loss functions and evaluation)

The textbook describes evaluation with **loss functions**, which say how bad each kind of mistake is:
- **0/1 loss:** a cost of 1 for every wrong answer and 0 for a right one. The average 0/1 loss is just the **error rate = 1 − accuracy**.
- **Absolute-value loss (L1)** = |y − ŷ|. Averaging it gives **MAE**.
- **Squared loss (L2)** = (y − ŷ)². Averaging it gives **MSE**.
- **Not all mistakes cost the same.** In the book's spam example, sending a real email to the spam folder (a false positive) is far worse than letting one spam through (a false negative), so the loss for an FP is set much higher. That's the reason we look at precision vs recall rather than only accuracy.
- **Precision/recall trade-off:** most classifiers output a score or probability. Raising the threshold for saying "positive" means fewer FPs (higher precision) but more FNs (lower recall), and lowering it does the opposite. An ROC curve plots the true positive rate against the false positive rate across all thresholds, and the **AUC** (area under the curve) sums it up in one number, where 1.0 is perfect and 0.5 is random guessing.

---

## Exam cheat sheet

- Accuracy = (TP+TN)/all
- Precision = TP/(TP+FP), the predicted column. Ask "when it says yes, is it right?"
- Recall = TP/(TP+FN), the actual row. Ask "did it find all the real yeses?"
- F1 = 2PR/(P+R)
- Specificity = TN/(TN+FP)
- FP = false alarm. FN = a miss.
- Multiclass: accuracy = diagonal/total; precision uses the column, recall uses the row.
- MAE = mean |error|; MSE = mean error², which punishes big errors.
- IoU = overlap/union, correct if > 0.5; Dice = 2·overlap/(A+B).
- Comparing models: large sample uses McNemar (|b−c|)²/(b+c); cross-validation uses a paired t-test.

---

## Quiz with answers (10 marks)

**1. Difference between a false positive and a false negative, with a medical example of each. (1)**

A false positive is actually negative but predicted positive, which is a false alarm. A false negative is actually positive but predicted negative, which is a miss.
- Medical FP: a healthy patient is told "cancer", which causes stress and unneeded tests.
- Medical FN: a cancer patient is told "no cancer", which is more dangerous because treatment is missed.

**2. A covid test gives TP = 18, FN = 2, FP = 6, TN = 74. Calculate the accuracy, precision and recall. (3)**

- Accuracy = (18+74)/100 = **92%**
- Precision = 18/(18+6) = 18/24 = **75%**
- Recall = 18/(18+2) = 18/20 = **90%**

**3. For cancer screening, which matters more, precision or recall? Why? (1)**

**Recall.** Missing a real cancer (a false negative) can cost a life, while a false alarm only means an extra test. So we accept lower precision to get high recall.

**4. Why can 99% accuracy be misleading? (1)**

Class imbalance. If 99% of the examples are negative, a model that always says "negative" scores 99% but catches 0 positives, so its recall is 0. Also, if the 99% is *training* accuracy, it may signal overfitting.

**5. In the Cat/Dog/Rabbit matrix, what's Dog's recall, and which row or column did you use? (1)**

31/40 = **77.5%**, using the **Dog row** (the actual dogs). Precision would use the Dog column: 31/39 ≈ 79.5%.

**6. Actual 4, 6, 10 and predicted 5, 6, 7. Find the MAE and MSE. (1)**

The errors are 1, 0 and 3. MAE = 4/3 ≈ **1.33**. MSE = (1+0+9)/3 = 10/3 ≈ **3.33**.

**7. What does IoU measure, and what threshold usually counts as a correct detection? (1)**

The overlap between the predicted box and the true box, as area of intersection ÷ area of union. IoU **> 0.5** usually counts as a correct detection.

**8. You trained two networks with a 70/30 split. Which test tells you if one is really better, and what are b and c? (1)**

**McNemar's test**: (|b − c|)² / (b + c). b is the number of test examples model A got right and model B got wrong, and c is the reverse. With 10-fold cross-validation you'd use a paired t-test instead.
