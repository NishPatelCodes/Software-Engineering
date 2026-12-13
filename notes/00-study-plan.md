# COMP 3613 Artificial Intelligence 1: Final Exam Study Plan

*Plan built Sunday Dec 13, 2026, 12:40 AM ADT. All times are Atlantic (ADT).*

## 1. Exam facts

| Item | Detail |
|---|---|
| Course | COMP 3613 Artificial Intelligence 1, FA01 Fall 2026 (Dr. Andrew R. McIntyre) |
| When / where | **Tuesday Dec 15, 2026, 9:00 AM, GYM** |
| Format | Closed resources, **no calculator** |
| Length | Designed for 2 hours, up to 3 hours allowed |
| Course weight | Final exam = **30%** of the course grade (syllabus §7) |
| Sample format | A: 15 MC (15) · B: 5 T/F (5) · C: 6 short answer (30) · D: 4 application (15 per header). **Total 65 marks by section headers; see note below.** |

**Mark-total note:** Q30 (decision tree) is labelled "(15 marks)" and its parts add up to 15 (8+2+1+2+2). That clashes with the "Section D – Application (15 marks)" header. If Q30 really is worth 15, Section D is 30 and the exam is 80. Either way, **the decision tree question is the single biggest application item**, so give it real practice.

**Solution-guide error:** Sample Q15 asks "Which technology was associated with expert systems of the 1980s?" The guide says **C. Generative adversarial networks**, but the right answer is **A. Rule-based reasoning**. GANs came in 2014. Learn A, and mention it to the TA only if you want to.

## 2. In scope / out of scope

### In scope (study these)
- **Ch 1 Introduction to AI**: definition, the 4 views, Turing Test (1950), history (1956 Dartmouth, 1980s expert systems), AGI, NLP, state of the art.
- **Intelligent Agents (Ch 2)**: PEAS, environment types, agent types (reflex, model-based, goal-based, utility-based, learning). *Low weight* because the sample exam has no agents question, but it was a midterm topic.
- **Intro to ML part 1 + part 2**: induction vs deduction, supervised / unsupervised / reinforcement, generalization, inductive bias, overfitting / underfitting, PAC (light).
- **Model Evaluation and Selection (Part1_Part2)**: training / validation / test, cross-validation, overfitting, regularization, loss.
- **Inductive Decision Trees (part 1 _ part 2r)**: interpreting a tree, root = highest information gain, entropy / IG concept, pros and cons, pruning.
- **Linear Regression (Definition)**, **Linear Regression and Gradient Descent**, **log-regression**: concepts, and the linear vs logistic difference.
- **1. ANN Introduction**, **2. ANN_Backprop**, **ANN Design and Evaluation**: neuron/perceptron, activations, backprop vs GD (concept), confusion-matrix metrics.
- **Search Problems part 1**, **Uninformed Search**, **Search - Informed**: problem formulation, BFS/DFS and their properties, UCS, IDS, heuristics, greedy, A*, admissible.
- **Modern-AI / ethics topics from the sample exam** (hallucinations, generative AI, narrow AI, ethics: bias, privacy, transparency). **These are not in any slide file we have.** They probably came from the Dec 9 "Review for Exam" lecture or class discussion, so use the sample solution guide.

### Out of scope (skip)
- Adversarial Search 1
- Logical Agents
- First Order Logic 1
- Bayesian Reasoning
- Uncertainty and Probabistic Agents (listed under "Extra Material")

### Low priority (only if time is left Monday night or Tuesday morning)
- **Propositional Logic** (27 slides) and **Evo_a-star_heuristics.pptx** (21 slides, "Evolutionary Search", Week 13).

### Why this scope
- The two **End Term Game Plan** docs are only a Nov 16 – Dec 9 calendar. The "(2)" copy just has X marks over the classes already held (Nov 16, 18, 20). **Neither doc says which topics are on the final**, so the exclusion list comes from the brief.
- The **sample exam** has no question on adversarial search, logic, FOL, Bayes, probability, propositional logic or evolutionary search. Its questions cover only Ch 1 / modern AI, ML types, search (BFS/DFS/A*/heuristics), decision trees and the confusion matrix. That fits the exclusions, and it supports putting PL and evolutionary search at low priority.
- The syllabus lists every topic without splitting midterm from final, so it doesn't settle scope. Its topic list does name "Propositional Logic".

## 3. Topics ranked by exam weight (tied to sample questions)

| Rank | Topic | Slide files (slides) | Sample-exam questions it feeds | Approx. marks on sample |
|---|---|---|---|---|
| 1 | **Intro to AI + modern AI + ethics** (definition, narrow vs AGI, Turing 1950, expert systems, NLP, generative AI, hallucinations, ethics) | `Chapter_1_Intro to AI.pdf` (33) + sample solution guide | A1, A2, A3, A9, A10, A14, A15 · B16, B18, B20 · C21, C22, C25, C26 | **~19** |
| 2 | **Decision trees** (read a tree, predict, root/leaves, decision rule, root = most information gain, pros/cons; entropy/IG concept) | `Inductive Decision Trees (part 1 _ part 2r).pdf` (67) | D30 (a–e) | **~8–15** (depends on the mark-total note) |
| 3 | **Search**: BFS vs DFS, visit orders, FIFO, shortest path, heuristics, A* = g + h | `Search Problems part 1.pdf` (37), `Uninformed Search.pdf` (55), `Search - Informed.pdf` (54) | A4, A12, A13 · B17 · C24 · D27 | **~14** |
| 4 | **ML types + generalization** (supervised/unsupervised/RL, labelled data, overfitting, supervised scenario) | `Intro to ML (part1).pdf` (13), `Intro to ML part 2.pdf` (35), `Model Evaluation and Selection (Part1_Part2).pdf` (36) | A5, A6, A7, A8 · B19 · C23 · D28 | **~15** |
| 5 | **Model evaluation metrics**: confusion matrix, accuracy / precision / recall, FP/FN, (F1, specificity) | `ANN Design and Evaluation.pdf` (23), slides 18–21 + `img/CM (3613-FA01).png` | D29 | **5** |
| 6 | **Neural networks basics** (inspired by the brain; perceptron, activations) | `1. ANN Introduction.pdf` (25), `2. ANN_Backprop.pdf` (36) | A11 | **1** |
| 7 | **Regression** (linear vs logistic, GD vs closed form, BP vs GD) | `1. Linear Regression (Definition).pdf` (12), `2. Linear Regression and Gradient Descent.pdf` (17), `3. log-regression.pdf` (30) | none in sample, but midterm Q3–Q4 style | 0 on sample |
| 8 | **Intelligent agents** (PEAS, environments, agent types) | `Intelligent Agents.pdf` (54) | none in sample (midterm Q2) | 0 on sample |
| 9 | Propositional Logic, Evolutionary Search | `Propositional Logic.pdf` (27), `Evo_a-star_heuristics.pptx` (21) | none | 0 on sample |

Ranks 1, 3 and 4 are mostly quick recall worth about 14–19 marks each. Rank 2 is the biggest single question.

## 4. Schedule

Lesson style: mermaid visuals → quick-check quiz (marked with a score) → lesson notes saved.

### Sunday Dec 13, optional light block, 9:00–11:00 PM (only if you're not too tired)
| Time | Block |
|---|---|
| 9:00–9:15 | Read this plan and skim the sample exam questions (no answers yet) |
| 9:15–10:30 | **Lesson 1: Intro to AI + modern AI + ethics.** `Chapter_1_Intro to AI.pdf` + sample Q1–3, 9, 10, 14, 15, 21, 22, 25, 26 answers → quiz |
| 10:30–11:00 | Review the quiz mistakes, then sleep |

If you skip Sunday, Lesson 1 moves to Monday 9:00 and everything after it shifts about 1 hour later. The sample-exam run stays at 7:30 PM.

### Monday Dec 14
| Time | Block | Slides | Ends with |
|---|---|---|---|
| 9:00–9:30 | Warm-up: if Lesson 1 was done Sunday, redo its quiz. If not, start Lesson 1 (9:00–10:15) | — | quiz |
| 9:30–10:45 | **Lesson 2: ML types, generalization, overfitting, model evaluation** | `Intro to ML (part1).pdf`, `Intro to ML part 2.pdf`, `Model Evaluation and Selection (Part1_Part2).pdf` | quiz incl. a D28-style scenario |
| 10:45–11:00 | Break | | |
| 11:00–12:15 | **Lesson 3: Decision trees interpretation + entropy / information gain idea** | `Inductive Decision Trees (part 1 _ part 2r).pdf` | quiz incl. a D30-style tree |
| 12:15–1:00 | Lunch | | |
| 1:00–2:00 | **Lesson 4: Confusion matrix and metrics (hand calculation)** | `ANN Design and Evaluation.pdf` (slides 18–21) + `CM (3613-FA01).png` | quiz: 3 matrices by hand |
| 2:00–3:15 | **Lesson 5: Search problems + uninformed search** (BFS, DFS, depth-limited, IDS, UCS; properties; visit-order tracing) | `Search Problems part 1.pdf`, `Uninformed Search.pdf` | quiz incl. 2 BFS/DFS tree traces |
| 3:15–3:30 | Break | | |
| 3:30–4:30 | **Lesson 6: Informed search** (heuristic, greedy, A* = g + h, admissible/consistent, 8-puzzle heuristics) | `Search - Informed.pdf` | quiz |
| 4:30–4:45 | Break / snack | | |
| 4:45–5:45 | **Lesson 7: Regression + ANNs + backprop (concepts)** + midterm-style "linear vs logistic", "BP vs GD" | `1. Linear Regression (Definition).pdf`, `2. Linear Regression and Gradient Descent.pdf`, `3. log-regression.pdf`, `1. ANN Introduction.pdf`, `2. ANN_Backprop.pdf` | quiz |
| 5:45–6:30 | Dinner | | |
| 6:30–7:15 | **Lesson 8 (short): Intelligent agents recap** (PEAS, environments, agent types). If behind, swap this for low-priority PL | `Intelligent Agents.pdf` | quiz |
| 7:15–7:30 | Break, set up for the exam | | |
| **7:30–9:30** | **Full sample exam under timed, closed-book, no-calculator conditions** (2 h) | `Sample Exam Questions (F2026).docx` | — |
| 9:30–10:00 | Mark it against the solution guide (watch the Q15 key error), list weak spots | | |
| 10:00–10:30 | Optional: fix the top 2 weak spots, or skim PL / evolutionary search if everything is solid | | |

### Tuesday Dec 15, 7:00–8:15 AM review
| Time | Block |
|---|---|
| 7:00–7:20 | Formula sheet from memory: accuracy, precision, recall, F1, specificity; BFS = FIFO / level order / shortest in unweighted; DFS = stack / deep first; A* f = g + h; entropy H = −Σ p log2 p; root = highest IG |
| 7:20–7:45 | Redo the mistakes from Monday's sample exam and lesson quizzes |
| 7:45–8:05 | Quick recall: Ch 1 facts (Turing 1950, Dartmouth 1956, expert systems = rule-based), ethics trio (bias, privacy, transparency), hallucination definition, learning-type table |
| 8:05–8:15 | One fresh BFS/DFS trace + one confusion matrix + one decision-tree read, then leave for the GYM |

## 5. Priority order if time runs short
1. Intro to AI + modern AI + ethics (≈19 sample marks, easy recall)
2. Decision trees interpretation (biggest application question)
3. ML types + overfitting + supervised scenario
4. Search: BFS/DFS tracing and comparison, A*/heuristic definitions
5. Confusion matrix by hand
6. ANNs basics + regression concepts
7. Intelligent agents recap
8. Propositional Logic / Evolutionary Search (only if all of the above is solid)

## 6. No-calculator hand practice
The sample exam's only arithmetic is the confusion matrix: 85/100, 40/50, 40/45 = 88.89%. Still, practise these by hand in case the real exam asks:
- **Confusion matrix:** accuracy, precision, recall, F1 = 2PR/(P+R), specificity. Also the **3×3 matrix** in `CM (3613-FA01).png` (Cat/Dog/Rabbit; accuracy = 76/100 = 76%; per-class recall, e.g. Cat 30/40 = 75%).
- **Entropy / information gain:** log2 of fractions without a calculator is painful. Memorize log2(1)=0, log2(0.5)=−1, and approximate log2(2/5)≈−1.32, log2(3/5)≈−0.74, log2(2/3)≈−0.585. Focus on the concept: lower entropy = purer, the root has the highest IG. The sample only asks "why is the root most important".
- **Gradient descent one-step update:** w ← w − α · gradient. Practise one numeric step with simple numbers.
- **A\***: f = g + h additions, and admissibility checks h(n) ≤ h*(n).
- **Regression line** prediction ŷ = w0 + w1x, and a sigmoid output read as a probability.

## 7. Source files
- Originals copied to `/workspace/comp3613/pdf/` (PDFs + pptx), `/workspace/comp3613/docx/`, `/workspace/comp3613/img/` (CM png, sample-exam decision-tree image).
- Extracted text: `/workspace/comp3613/text/*.txt` (pdftotext -layout; python-docx for docx; python-pptx for pptx).
- Decision-tree image from sample Q30: `/workspace/comp3613/img/sample_exam/image1.png`
