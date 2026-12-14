# Lesson 3: Inductive Decision Trees (COMP 3613)
Contents: slide notes, then textbook extras (AIMA 19.3), then a beginner study guide for AIMA 19.3.
Slides: Inductive Decision Trees (part 1 & part 2). Textbook: AIMA Section 19.3. Sample exam Q30 is a decision tree question.

## What a decision tree is
- A **representation of a function** that maps a vector of attribute values to a single output (a decision). It's an **acyclic directed graph**.
- **Decision (internal) node:** a test on **one** attribute, with one branch and subtree per possible outcome.
- **Leaf:** gives the class or value (or a distribution).
- You classify by **traversing from the root to a leaf**, following the tests.
- Focus: a model h(x) that **can be understood** (explainable).

```mermaid
flowchart TD
    A{"Attribute A? (root)"} -->|v1| B{"Attribute B?"}
    A -->|v2| L1["Leaf: Yes"]
    B -->|v3| L2["Leaf: No"]
    B -->|v4| L3["Leaf: Yes"]
```

## History (developed independently in the 60s and 70s)
- Statistics: Breiman & Friedman, **CART** (Classification and Regression Trees)
- Pattern recognition: U of Michigan **AID**; G.V. Kass **CHAID** (Chi-squared Automated Interaction Detection)
- AI / information theory: R. Quinlan, **ID3** (Iterative Dichotomiser) and **C4.5**

## Inducing a tree
- **Given:** examples with positive and negative classes. **Problem:** build a tree that classifies a separate test set with minimal error.
- **Approach: Occam's razor.** Make the simplest tree consistent with the training data, i.e. a narrow, short tree where every path is as short as possible.
- Finding the absolute simplest tree is **intractable**, so we use heuristics:
  - **Heuristic 1: grow the tree top-down (recursively).** Put the **most important attribute** at the root of each subtree, meaning the one with the strongest relationship to the output (it classifies the training set best).
    - C4.5 uses **information gain** (pick the highest).
    - CHAID/CART use a chi-squared (or F) test of independence; the lowest p-value (Bonferroni-adjusted) wins. Textbook extra: CART also uses Gini.
  - **Heuristic 2: prevent overfitting** so the tree generalizes to a validation set:
    - **Stopping:** don't split if the split isn't statistically significant or lacks support from enough training examples. **M** = min examples allowed at a leaf (default M = 2).
    - **Pruning:** after growing a complex tree, replace a subtree with a leaf if the predicted validation error is no worse.

## Stopping criteria while building
1. The node is **pure** (all observations are in one class).
2. The node has too few observations (< threshold). Predict the **majority class** in that leaf.

## Entropy
$$H(Y) = -\sum_{i=1}^{k} P_i \log_2 P_i$$
- k = number of values Y can take.
- Large entropy = spread out (mixed). Small = concentrated. **H(Y) = 0 means homogeneous (pure).**
- Examples:
  - Y values {10×4, 9×2, 6×2} out of 8 → 0.5(1) + 0.25(2) + 0.25(2) = **1.5**
  - All 8 the same → **0**
  - 2/8 vs 6/8 → **0.81**
  - Fair coin → **1**. Loaded coin (0.99/0.01) → **0.08**. Fair 4-sided die → **2**.
- Two classes with p positive and n negative examples: H = −(p/(p+n))log₂(p/(p+n)) − (n/(p+n))log₂(n/(p+n)). 50/50 → 1.

## Conditional entropy and information gain
$$H(Y|X) = \sum_{j} P(X=v_j)\, H(Y|X=v_j)$$
$$IG(Y|X) = H(Y) - H(Y|X)$$
- That's a **weighted average** of the entropy in each branch. **Choose the attribute with the greatest IG.**

## Worked example: Play Tennis (14 days, 9 Yes / 5 No)
- H(Y) = −(9/14 log₂ 9/14 + 5/14 log₂ 5/14) = **0.940**
- **Outlook:** Sunny 5 days (2 Yes, 3 No) H = 0.971. Overcast 4 days (all Yes) H = 0. Rainy 5 days (3 Yes, 2 No) H = 0.971.
  H(Y|Outlook) = (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) = 0.347 + 0 + 0.347 = **0.694** → IG = **0.246**
- **Temperature:** Hot 4 (H = 1), Mild 6 (0.918), Cool 4 (0.811) → H ≈ 0.911 → IG = **0.029**
- **Humidity:** High 7 (0.985), Normal 7 (0.591) → 0.5(0.985) + 0.5(0.591) = 0.788 → IG = **0.152**
- **Windy:** Yes 5 days (H = 0.971), No 9 days (H = 0.918) → 0.347 + 0.590 = 0.937 → IG = **0.004**

| Attribute | H(Y\|X) | IG |
|---|---|---|
| **Outlook** | 0.694 | **0.246** (root) |
| Temperature | 0.911 | 0.029 |
| Humidity | 0.788 | 0.152 |
| Windy | 0.937 | 0.004 |

- **Overcast** branch: all Yes, H = 0 → **leaf "Yes"**.
- **Sunny** branch (H = 0.971): IG(Temp) = 0.574, **IG(Humidity) = 0.971**, IG(Windy) = 0.02 → split on **Humidity**: High → **No**, Normal → **Yes** (both pure).
- **Rainy** branch (H = 0.971): IG(Humidity) = 0.02, **IG(Windy) = 0.322** → split on **Windy**: Windy = Yes → **No** (1 example). Windy = No → 3 Yes / 1 No, so stop and make a **majority leaf "Yes"**.

```mermaid
flowchart TD
    O{Outlook} -->|Sunny| H{Humidity}
    O -->|Overcast| Y1[Yes]
    O -->|Rainy| W{Windy}
    H -->|High| N1[No]
    H -->|Normal| Y2[Yes]
    W -->|Yes| N2[No]
    W -->|No| Y3[Yes]
```
- Slide typos to ignore: Humidity's probabilities are 7/14 each (not 4/14 and 6/14), Temperature's H(Y|X) is 0.911 (written as both 0.945 and 0.91), and the loaded coin is 0.99/0.01.

## Restaurant example (AIMA, textbook)
- Decide whether to wait for a table. 10 attributes: Alternate, Bar, Fri/Sat, Hungry, **Patrons** (None/Some/Full), Price, Raining, Reservation, **Type** (French/Italian/Thai/Burger), WaitEstimate.
- 12 examples, 6 positive / 6 negative → H = 1.
- IG(Patrons) = 1 − [2/12·H(0,1) + 4/12·H(1,0) + 6/12·H(2/6, 4/6)] ≈ **0.541**. IG(Type) = **0** (every type is 50/50).
- **Patrons is the root.** A good attribute splits examples into subsets that are ideally all positive or all negative. The learned tree is substantially simpler than the "true" tree.
- **Expressiveness:** a DT can express **any function** of the inputs (each truth table row becomes a path). A tree with one path per example is always consistent but won't generalize, so prefer **compact** trees.
- **Hypothesis space:** with n Boolean attributes there are **2^(2^n)** distinct trees. With n = 6 that's 18,446,744,073,709,551,616.

## Overfitting and pruning
- Trees can overfit: the slide's 22-node tree fits training data better but has **higher test error** than a 12-node tree.
- Pruning makes training error go up on purpose, because training error isn't a useful estimate of future error. Use a **validation set** to reduce complexity.
- Common methods:
  1. **Minimum impurity reduction:** remove branches that don't reduce impurity enough (threshold).
  2. **Reduced error pruning:** prune a branch if that lowers the error on the validation set.
  3. **Min samples per leaf / max depth.**
- **C4.5 post-pruning:** bottom-up. At each non-leaf node, merge its subtree into a leaf if that improves accuracy. Method 1 measures accuracy on a validation set; method 2 uses only the training set (not recommended).

| Early stopping | Pruning |
|---|---|
| On-the-fly, while building | Post-processing, after building |
| Use when simplicity and speed matter, or data/resources for validation are limited | More flexible, better generalization; use when there's a validation set and more compute |
| Conditions: max depth, min samples per leaf, IG no longer improves | Conditions: error rates, complexity |
| Both aim to balance bias and variance | |

## Pros and cons
- **Pros:** proven for 20+ years, gives **explanation and prediction**, can learn arbitrary functions, handles multiple class values, fast training and recognition, and inspired many other algorithms.
- **Cons:** only **one response variable** at a time, and has difficulty with **noisy data** (plus overfitting, sample Q30d).

## Algorithms
- **C4.5 (Quinlan, 1993):** classification trees, **information gain ratio**, multiway splits, handles continuous data and missing values.
- **CART (Breiman et al., 1986):** **binary** trees for classification (**Gini**) and regression (**variance reduction**).

## Sample exam Q30 (Attendance tree)
- a) A Pass, B Fail, C Fail, D Pass. b) Root = Attendance ≥ 75%, three leaves. c) Pass rule: Attendance ≥ 75% AND study hours ≥ 5. d) Advantage: easy to interpret. Disadvantage: may overfit. e) Attendance is the root because it gives the most information gain.

## Textbook extras (AIMA 19.3, the PDF Nish sent)
- **Expressiveness:** a Boolean DT is equivalent to Output ⇔ (Path1 ∨ Path2 ∨ …), where each path is a conjunction (AND) of attribute tests leading to a true leaf. That's **disjunctive normal form (DNF)**, so **any propositional logic function can be expressed as a DT**.
- **Not every function is concise as a tree:** the **majority** function and the **parity** function need exponentially large trees. **y > A1 + A2** is hard because the boundary is diagonal, while DT tests make **rectangular, axis-aligned boxes**. No representation is efficient for all functions: with n Boolean attributes there are 2^(2^n) functions (n = 20 → about 10^300,000).
- **LEARN-DECISION-TREE** is a **greedy divide-and-conquer** algorithm: test the most important attribute first, then recurse. Finding the guaranteed smallest consistent tree is intractable.
- **The 4 recursive cases:**
  1. All remaining examples are positive (or all negative) → answer Yes or No.
  2. A mix of positive and negative → choose the best attribute and split.
  3. **No examples left** → return the most common output of the **parent's** examples (PLURALITY-VALUE(parent examples)).
  4. **No attributes left** but mixed classes (same description, different labels, due to **noise**, nondeterminism or an unobserved attribute) → return the most common output of the remaining examples.
```
function LEARN-DECISION-TREE(examples, attributes, parent_examples) returns a tree
  if examples is empty then return PLURALITY-VALUE(parent_examples)
  else if all examples have the same classification then return the classification
  else if attributes is empty then return PLURALITY-VALUE(examples)
  else
    A ← argmax over a in attributes of IMPORTANCE(a, examples)
    tree ← a new decision tree with root test A
    for each value v of A do
      exs ← {e : e in examples and e.A = v}
      subtree ← LEARN-DECISION-TREE(exs, attributes − A, examples)
      add a branch to tree with label (A = v) and subtree subtree
    return tree
```
- PLURALITY-VALUE = the most common output value, with ties broken randomly. The examples themselves don't appear in the returned tree.
- The restaurant tree learned from 12 examples (Patrons → Hungry → Type → Fri/Sat) is **consistent and simpler than the true tree**. It skips Raining and Reservation because it doesn't need them, and it found a pattern: the person waits for Thai food on weekends.
- **Learning curve ("happy graph"):** accuracy on the test set vs training set size. It rises as the training set grows (reaches 95% on 100 restaurant examples, averaged over 20 random trials).
- **Entropy** = a measure of the uncertainty of a random variable (Shannon & Weaver, 1949). More information means less entropy. **B(q) = −(q log₂ q + (1−q) log₂(1−q))** is the entropy of a Boolean variable that is true with probability q. With p positive and n negative examples, H(Output) = B(p/(p+n)).
- **Remainder(A) = Σ (pₖ+nₖ)/(p+n) × B(pₖ/(pₖ+nₖ))**. **Gain(A) = B(p/(p+n)) − Remainder(A)**. Gain is what implements IMPORTANCE.
- **Overfitting** is more likely with **more attributes** and less likely with **more training examples**. Larger hypothesis spaces (more nodes, higher degree) have more capacity to both fit and overfit.
- **Decision tree pruning:** start with the full tree, look at a test node whose children are all leaves, and replace it with a leaf if the test looks irrelevant (detecting only noise). Repeat. An irrelevant attribute gives an information gain near zero.
- **χ² pruning:** a significance test. The **null hypothesis** says the attribute is irrelevant. Expected counts: p̂ₖ = p × (pₖ+nₖ)/(p+n) and n̂ₖ = n × (pₖ+nₖ)/(p+n). Deviation Δ = Σ [(pₖ−p̂ₖ)²/p̂ₖ + (nₖ−n̂ₖ)²/n̂ₖ] follows a χ² distribution with d − 1 degrees of freedom. If the deviation is unlikely (5% level), keep the split, otherwise prune. For Type (4 values, 3 degrees of freedom), Δ ≥ 7.82 rejects at 5% and Δ ≥ 11.35 rejects at 1%.
- Pruning lets trees **tolerate noise**: pruned trees do much better on noisy data and are smaller, easier to understand and faster.
- **Why not just early stopping?** It misses cases where no single attribute is informative but a **combination** is, like **XOR**. Generate-then-prune handles that correctly.
- **Broadening decision trees:**
  - **Missing data:** how to classify examples with missing test attributes, and how to adjust the gain formula.
  - **Continuous inputs:** use a **split point** test (e.g. Weight > 160). Sort the values and only consider points between examples with different classes. Splitting is the most expensive part of real-world DT learning.
  - **Many-valued attributes** (Zipcode, credit card number): use the **information gain ratio** to avoid lots of single-example subtrees, or an equality test (Zipcode = 10002 vs "other").
  - **Continuous output:** a **regression tree** has a linear function of some numeric attributes at each leaf. **CART** covers both classification and regression trees.
- **Pros (textbook):** easy to understand, scale to large data, handle discrete and continuous inputs, do classification and regression. **Cons:** suboptimal accuracy (greedy search), deep trees are slow to predict, and they're **unstable** (one new example can change the root test and the whole tree). **Random forests** fix some of these issues.

# Beginner study guide: AIMA 19.3, Learning Decision Trees (from zero)
Book only. Running example: the restaurant problem (should we wait for a table?).

## 1. What a decision tree is
A tree is a **function**: attributes in, one decision out. **Internal node** = a question about one attribute (Patrons?). **Branch** = one possible answer (None/Some/Full). **Leaf** = the final answer (Yes/No).
To classify, **start at the root and follow the matching branches to a leaf**. Example: Patrons = Full and WaitEstimate = 0–10 → **Yes, wait**. True/false output = **Boolean classification** (positive/negative examples).
```mermaid
flowchart TD
    P{Patrons?} -->|None| N1[No]
    P -->|Some| Y1[Yes]
    P -->|Full| H{Hungry?}
    H -->|No| N2[No]
    H -->|Yes| T["...more tests"]
```

## 2. What a tree can and can't express
- Each path to a Yes leaf is an **AND** of tests, and the tree is the **OR** of those paths: Output ⇔ (Path1 ∨ Path2 ∨ …). That's **disjunctive normal form**, so **any propositional logic function can be a decision tree**.
- Some need huge trees: **majority** and **parity** grow exponentially. **y > A1 + A2** has a diagonal boundary, but tests make axis-aligned boxes.
- No representation suits everything: 2^(2^n) functions of n Boolean attributes (n = 20 → about 10^300,000).

## 3. How a tree is learned
The goal is the **smallest tree consistent with all examples**. The exact smallest is **intractable**, so the algorithm is **greedy divide-and-conquer**: test the most important attribute first, then repeat on each branch.
**The 4 cases at every node:**
1. **All examples agree** → leaf with that answer (Patrons = Some: all 4 Yes).
2. **Mixed** → split on the best attribute (Patrons = Full: 2 Yes / 4 No → split on Hungry).
3. **No examples left** → the most common answer among the **parent's** examples.
4. **No attributes left, still mixed** (noise, randomness, or a hidden attribute) → the most common answer here.
"Most common answer" = **PLURALITY-VALUE** (ties broken randomly). The examples never appear in the finished tree.
The learned 12-example tree (Patrons → Hungry → Type → Fri/Sat) is **consistent and simpler than the true tree**, skips Raining and Reservation, and found a pattern: waits for Thai food on weekends.
**Learning curve ("happy graph"):** test accuracy rises with training set size (about 95% on restaurant data).

## 4. Entropy: measuring uncertainty
More information = less entropy. Always-heads coin = **0**. Fair coin = **1 bit**. Fair 4-sided die = **2 bits**. 99%-heads coin ≈ **0.08 bits**.
$$H(V) = -\sum_k P(v_k)\log_2 P(v_k)$$
**B(q) = −(q log₂q + (1−q) log₂(1−q))**. A set with p positive and n negative examples has entropy B(p/(p+n)). Restaurant (6/6) = B(0.5) = **1 bit**.

## 5. Information gain: picking the best attribute
$$\text{Remainder}(A) = \sum_k \frac{p_k+n_k}{p+n}\,B\!\left(\frac{p_k}{p_k+n_k}\right) \qquad \text{Gain}(A) = B\!\left(\frac{p}{p+n}\right) - \text{Remainder}(A)$$
Gain = how much uncertainty the test removes. **The highest gain wins.**
- **Patrons:** None 2 (0 Yes) B = 0. Some 4 (all Yes) B = 0. Full 6 (2 Yes / 4 No) B ≈ 0.918. Remainder = (6/12)(0.918) ≈ 0.459 → **Gain ≈ 0.541 bits**.
- **Type:** French 1/1, Italian 1/1, Thai 2/2, Burger 2/2 → all 50/50, so B = 1 everywhere → **Gain = 0**.
- **Patrons is the root.**

## 6. Overfitting and pruning
Overfitting = memorizing noise. It's more likely with **more attributes** and less likely with **more examples**. Bigger trees have more room to overfit.
**Pruning:** grow the full tree, then take a test node whose children are all leaves. If the test is irrelevant (gain near 0, only noise), replace it with a leaf. Repeat.
**χ² pruning:** null hypothesis = the attribute is irrelevant. Expected counts p̂ₖ = p(pₖ+nₖ)/(p+n) and n̂ₖ = n(pₖ+nₖ)/(p+n). Δ = Σ[(pₖ−p̂ₖ)²/p̂ₖ + (nₖ−n̂ₖ)²/n̂ₖ] ~ χ² with d − 1 degrees of freedom. If the deviation is unlikely at 5%, keep the split, otherwise prune. For Type (3 df): Δ ≥ 7.82 at 5%, ≥ 11.35 at 1%.
Pruned trees handle noise better and are smaller, clearer and faster.

## 7. Why prune instead of stopping early? (XOR)
Output = Yes when exactly one of A or B is true. Splitting on A alone or B alone leaves 50/50 groups, so the gain is 0 and **early stopping quits**. Growing the full tree (A, then B) gives pure leaves, and pruning keeps them. **A combination of attributes can matter when no single one does.**

## 8. Real-world extensions
- **Missing data:** how to classify, and how to adjust the gain.
- **Continuous inputs:** **split point** (Weight > 160). Sort the values and only try points between examples of different classes. Splitting is the most expensive step.
- **Many-valued attributes** (Zipcode): use the **gain ratio**, or an equality test (Zipcode = 10002 vs other).
- **Numeric output:** **regression tree**, with a linear function at each leaf. **CART** = Classification And Regression Trees.

## 9. Pros and cons
- **Pros:** easy to understand, scalable, handle discrete and continuous inputs, do classification and regression, often the first method tried.
- **Cons:** suboptimal accuracy (greedy), deep trees are slow to predict, and **unstable** (one new example can change the root and the whole tree). **Random forests** help.

## Most likely on the exam
Classify with a tree. Expressiveness and its limits (majority, parity, diagonal). The 4 cases. Entropy/gain calculation. Pruning vs early stopping (XOR). Instability.

---

## Quiz with answers (10 marks)

**1. What does each part of a decision tree represent: internal node, branch, leaf? (1)**

An internal node tests one attribute, a branch is one value (outcome) of that test, and a leaf gives the predicted class.

**2. Write the formula for entropy of a Boolean variable that is true with probability q. What is the entropy of a 50/50 split, and of a pure node? (1.5)**

B(q) = −(q log₂ q + (1−q) log₂(1−q)). A 50/50 split has entropy **1 bit**, and a pure node has entropy **0**.

**3. What is information gain, and how is it used to choose the root? (1.5)**

Gain(A) = entropy before the split − remainder(A), where the remainder is the weighted average entropy of the child nodes. The attribute with the **highest gain** goes at the root, because it reduces uncertainty the most.

**4. In Play Tennis, H(S) = 0.940, and the gains are Outlook 0.246, Humidity 0.152, Temp 0.029 and Windy 0.004. Which is the root, and why? (1)**

**Outlook**, because it has the highest information gain.

**5. In the textbook restaurant example, why is Patrons a better first split than Type? (1)**

Gain(Patrons) ≈ 0.541 bits, but Gain(Type) = 0. Type leaves every branch at 50/50 Yes/No, so it tells you nothing, while Patrons makes the None and Some branches pure.

**6. What does the learner do when no examples are left for a branch, or no attributes are left? (1)**

In both cases it returns PLURALITY-VALUE, the majority class. With no examples left it uses the parent's examples; with no attributes left (the remaining examples are noisy or mixed) it uses the remaining examples.

**7. Why is overfitting more likely with more attributes and less likely with more examples? (1)**

Attributes are columns fixed by the problem design, and examples are rows. More columns with the same rows give more chances for coincidental patterns that the tree will learn. More rows wash those coincidences out.

**8. Explain how pruning works on a validation set (or with χ² in the textbook). (1)**

Work bottom-up. Replace a subtree with a majority leaf, and if validation accuracy stays the same or improves, keep the cut; otherwise put the subtree back. The textbook's χ² pruning keeps a split only if it's statistically significant compared with a random split (for example, χ² > 7.82 with 3 degrees of freedom at 5%).

**9. Sample Q30: students A (80%, 6 hrs), B (60%, 8), C (90%, 3), D (75%, 5). The root is Attendance ≥ 75%. Predict each, give the Pass rule, and name one advantage and one disadvantage of trees. (1)**


A Pass, B Fail, C Fail, D Pass. Pass rule: Attendance ≥ 75% **AND** study hours ≥ 5. The tree has 3 leaves. Advantage: easy to interpret. Disadvantage: can overfit, or is unstable. Attendance matters most because it's the root, the split with the highest information gain.
