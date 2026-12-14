# Lesson 6: Informed Search, A\* and Heuristics

**Source:** the prof's `Search – Informed (Heuristic) Strategies` deck, plus the admissibility slides from `Evolving heuristics for A\* search`. **Textbook:** AIMA 4th ed. Chapter 3 (sections 3.5–3.6).
**On the exam:** expect A\* traces, admissible vs consistent, when A\* stops, dominance, and 8-puzzle heuristics.

---

## 1. Uninformed vs informed search

Uninformed search only knows the cost *so far*, g(n). It has no idea which direction the goal is in, so it searches blindly. Informed search adds a **heuristic, h(n)**: a function that *estimates* how far a state is from the goal.

| | Uninformed | Informed |
|---|---|---|
| Knows | problem definition, g(n), goal test | all of that **plus h(n)** |
| Evaluation function | f(n) = g(n) | f(n) = g(n) + h(n) for A\* |

- A heuristic is **designed for one specific problem**. Examples from the slides are straight-line (Euclidean) distance to Bucharest, and Manhattan distance on a grid.
- Real-life version: you're driving to Halifax with no GPS. Uninformed search tries every road equally. Informed search says "Halifax is roughly south-east of here, so try roads heading that way first."

## 2. Greedy best-first search: f(n) = h(n)

Always expand the node that *looks* closest to the goal and ignore what it cost to get there.

```mermaid
graph LR
  A[Arad] -->|140| S[Sibiu h=253]
  S -->|99| F[Fagaras h=176]
  F -->|211| B[Bucharest h=0]
```

- Greedy goes Arad → Sibiu → Fagaras → Bucharest with **cost 450**, but the best route costs **418**. So greedy is fast but **not optimal**.
- **Not complete** in tree search, because it can loop or follow an infinite branch, just like DFS.
- **Worst case O(b^m)** time and space, "like a badly guided DFS". With a good heuristic it can drop a lot.

## 3. A\* search: f(n) = g(n) + h(n)

A\* combines the two ideas from before:

- **UCS** sorts by g(n), the cost *so far* (it looks backward).
- **Greedy** sorts by h(n), the estimate *to go* (it looks forward).
- **A\*** sorts by **f(n) = g(n) + h(n)**, the estimated total cost of the cheapest solution *through n*.

The idea is to avoid expanding paths that are already expensive, while still heading toward the goal.

```mermaid
graph TD
  U["UCS: f = g (cost so far)"] --> AS["A*: f = g + h"]
  G["Greedy: f = h (estimate to goal)"] --> AS
```

## 4. Worked A\* trace on Romania (written as f = g + h)

1. Fringe holds Arad 366 = 0 + 366.
2. Expand Arad, adding Sibiu **393** = 140 + 253, Timisoara 447, Zerind 449.
3. Expand Sibiu (lowest), adding Rimnicu Vilcea **413**, Fagaras 415, Arad 646, Oradea 671.
4. Expand Rimnicu Vilcea 413, adding Pitesti **417**, Craiova 526, Sibiu 553.
5. Expand Fagaras 415, adding **Bucharest 450** = 450 + 0. A goal is on the fringe, but **don't stop yet!**
6. Expand Pitesti 417, adding **Bucharest 418** = 418 + 0, Craiova 615, Rimnicu Vilcea 607.
7. Pop **Bucharest 418**. It's the lowest node on the fringe and it's the goal, so stop.

The answer is Arad → Sibiu → Rimnicu Vilcea → Pitesti → Bucharest, at **cost 418** (optimal).

```mermaid
graph LR
  A[Arad 366] --> S[Sibiu 393]
  S --> R[Rimnicu Vilcea 413]
  S --> F[Fagaras 415]
  R --> P[Pitesti 417]
  F --> B1[Bucharest 450: not popped]
  P --> B2[Bucharest 418: popped, goal]
```

## 5. When does A\* stop?

Only when a goal is **dequeued (popped)** from the fringe, never when it's first generated or added.

Small example from the slides: S→A costs 2 with h(A) = 2, S→B costs 2 with h(B) = 1, A→G costs 2, B→G costs 3.

- Expand S, giving B with f = 3 and A with f = 4.
- Expand B, giving G with f = 5. If you stopped here you'd return **cost 5**, which is wrong.
- Keep going: pop A (4), which generates G with f = 4. Pop G (4), giving **cost 4**, which is correct.

Step 5 of the Romania trace is the same trap: Bucharest 450 showed up first, but Pitesti (417) was still cheaper to look at.

**Textbook extra:** A\* is just UCS with a heuristic added. Set h(n) = 0 and A\* *becomes* UCS. Set g(n) = 0 and you get greedy.

---

## 6. A\* can fail if h is bad

The graph: S→A costs 1, A→G costs 3, S→G costs 5. The heuristic says h(S) = 7, h(A) = 6, h(G) = 0.

- Expand S, giving A with f = 1 + 6 = **7** and G with f = 5 + 0 = **5**.
- Pop G (5) and return **cost 5**. But S→A→G costs only **4**.

What went wrong is that h(A) = 6 but the real cost from A to the goal is only 3. The heuristic **overestimated**, which made the good path look expensive and trapped it on the fringe.

## 7. Admissible heuristic: never overestimate

**0 ≤ h(n) ≤ h\*(n)**

- h\*(n) is the *true* cheapest cost from n to a goal. An admissible heuristic is **optimistic**: it can underestimate but never overestimate.
- Straight-line distance is admissible because no road is shorter than a straight line.
- **Theorem: if h is admissible, A\* tree search is optimal.**
- An inadmissible (pessimistic) h traps good plans on the fringe. An admissible (optimistic) h only slows down bad plans and never outweighs the true costs.
- Coming up with admissible heuristics is most of the work of using A\* in practice.

## 8. Why A\* is optimal (the proof idea, in words)

Let A be the optimal goal and B a worse goal that's sitting on the fringe. Some ancestor n of A is also on the fringe (maybe A itself).

1. **f(n) ≤ f(A)**, because h never overestimates, so f(n) is an underestimate of A's true cost. At A itself, h = 0, so f(A) = g(A).
2. **f(A) < f(B)**, because B is suboptimal, so g(A) < g(B), and h = 0 at both goals.
3. So **n is expanded before B**. That holds for every ancestor of A, so A comes off the fringe before B, which means A\* returns the optimal goal.

## 9. Consistent heuristic: a stronger condition, needed for graph search

For every node n and every successor n′:

**h(n) ≤ c(n, a, n′) + h(n′)**

- In plain words, the estimate can't drop by more than the step actually costs. It's a form of the **triangle inequality**.
- The slide example: h(A) = 4, h(C) = 1, and A→C costs 1. Then 4 − 1 = 3 > 1, so h is **inconsistent**, even though it may still be admissible. Lowering h(A) to 2 fixes it.

Consistency has three consequences:

- **f never decreases along a path**, since f(n′) = g(n) + c + h(n′) ≥ g(n) + h(n) = f(n).
- **A\* graph search is optimal.**
- **Every consistent heuristic is admissible**, but not every admissible one is consistent. Heuristics that are admissible but inconsistent are rare and hard to construct.

So for the exam: **tree search needs admissible, and graph search needs consistent.**

## 10. Properties of A\*

| Property | A\* |
|---|---|
| Complete? | Yes (finite b, step costs > 0) |
| Optimal? | Yes (admissible for tree search, consistent for graph search) |
| Time | Exponential |
| Space | Exponential, because it keeps **every generated node** in memory |

- **Main con:** it usually **runs out of memory before it runs out of time**, so it isn't practical for large problems.
- **Automatic pruning:** A\* never expands a node with f greater than the optimal goal's cost. Timisoara (447 > 418) is never expanded, so its whole subtree is thrown away.
- **Optimally efficient:** with a consistent h, *no other* optimal algorithm using the same heuristic is guaranteed to expand fewer nodes.
- **UCS vs A\* contours:** UCS spreads out equally in every direction. A\* stretches toward the goal but still "hedges its bets" to stay optimal.

## 11. Fixing A\*'s memory problem

- **RBFS (recursive best-first search)** searches like DFS and only stores the current path. It remembers the **f-limit**, the best alternative path from any ancestor. If the current node's f goes above the f-limit, it unwinds back to that alternative and saves the best f value it saw on the way. It's optimal if h is admissible, uses **linear space**, and takes exponential time in the worst case.
- **SMA\*** runs like A\* until memory is full, then **drops the worst node**, the one with the highest f, and keeps going.
- **Textbook extras** (named in the outline): IDA\* is iterative deepening that uses an f-cost limit instead of a depth limit. Beam search keeps only the best k nodes, so it's fast but not complete or optimal. Weighted A\* uses f = g + W·h with W > 1, which is faster but can be suboptimal (by at most a factor of W).

## 12. Making heuristics: the 8-puzzle

The best source is a **relaxed problem**: remove a rule, solve the easier version exactly, and use that cost as h. Because the relaxed problem has more options, its answer can never be more than the real cost, so h is **admissible**.

For the slides' start state, the true optimal solution is 26 moves (the average is 22).

- **h1 = number of misplaced tiles = 8.** It's admissible because every misplaced tile has to move at least once. The relaxed rule is "a tile can jump anywhere".
- **h2 = total Manhattan distance = 18** (3 + 1 + 2 + …). It's admissible because each tile has to travel at least its grid distance. The relaxed rule is "a tile can slide in any direction, even onto other tiles".

Average nodes expanded:

| Solution depth | 4 | 8 | 12 |
|---|---|---|---|
| UCS | 112 | 6,300 | 3.6 million |
| Misplaced tiles (h1) | 13 | 39 | 227 |
| Manhattan (h2) | 12 | 25 | 73 |

- **Dominance:** h2(n) ≥ h1(n) for every n, so **h2 dominates h1** and will never expand more nodes. The rule is to use the *biggest* h you can, as long as it **doesn't overestimate** and isn't too slow to compute.
- **What if you used the true cost as h?** It's admissible, and A\* would expand only the nodes on the optimal path. But computing it means solving the whole problem, which defeats the purpose. That's the trade-off: a more accurate h means fewer nodes but more work per node.

## 13. More ways to get heuristics

- **Combining heuristics:** if you have m admissible heuristics and none is clearly best, use **h = max(h1, …, hm)**. It's still admissible and dominates all of them.
- **Subproblems and pattern databases:** solve only tiles 1–4 exactly, treating the others as blanks. That cost is admissible. Store the answers for every 1–4 configuration in a database and look h up during the search.
- **ABSOLVER** is a program that generated heuristics automatically using relaxed problems. It found the best 8-puzzle heuristic and the first useful Rubik's cube heuristic.
- **Learning h:** reinforcement learning can learn h(n) from features such as the number of misplaced tiles. There's a trade-off between learning time, search time and solution cost.

**From the "Evolving heuristics for A\*" deck:** if h1 and h2 are both admissible (and non-negative), these combinations are guaranteed to stay admissible and these are not:

| Operation | Guaranteed admissible? |
|---|---|
| max(h1, h2) | Yes |
| min(h1, h2) | Yes |
| (h1 + h2)/2 | Yes |
| a·h1 + (1 − a)·h2, 0 ≤ a ≤ 1 | Yes |
| h1 + h2 | Not generally |
| 2·h1 | Not generally |
| h1 × h2 | Not generally |

The reason is that each "not generally" combination can grow bigger than the true cost.

---

## Quiz with answers (10 marks)

**1. What does each of greedy, UCS and A\* sort the fringe by? Which of them are optimal, and under what condition? (1.5)**

Greedy sorts by h(n), UCS by g(n), and A\* by f(n) = g(n) + h(n). Greedy is not optimal. UCS is optimal (step costs > 0). A\* is optimal when h is admissible (tree search) or consistent (graph search).

**2. Run A\* on S→A = 1, S→B = 4, A→B = 2, A→C = 5, B→C = 1, C→G = 3, with h(S) = 6, h(A) = 5, h(B) = 3, h(C) = 2, h(G) = 0. Show the pop order and give the path and cost. (2)**

Pop S (f = 0 + 6 = 6), adding A (1 + 5 = 6) and B (4 + 3 = 7).

Pop A (6), adding B via A (3 + 3 = 6) and C (6 + 2 = 8).

Pop B via A (6), adding C via B (4 + 2 = 6).

Pop C (6), adding G (7 + 0 = 7).

Pop G (7), which is the goal. The path is S → A → B → C → G with cost 7. The older entries B (7) and C (8) are worse copies and never matter.

**3. Why must A\* stop when a goal is dequeued and not when it's enqueued? (1)**

When a goal is first generated, a cheaper path to it might still be waiting on the fringe. Only when the goal has the lowest f on the fringe do we know nothing cheaper is left. Example: S→A = 2 (h = 2), S→B = 2 (h = 1), A→G = 2, B→G = 3. Stopping at enqueue gives G via B at cost 5, but popping properly gives G via A at cost 4. Romania shows the same thing: Bucharest 450 appears first, but Bucharest 418 is popped.

**4. h(A) = 4, h(C) = 1, A→C = 1, C→G = 3 (the only route). Is h admissible? Is it consistent? (1.5)**

The true costs are h\*(C) = 3 and h\*(A) = 4. h(C) = 1 ≤ 3 and h(A) = 4 ≤ 4, so h is **admissible**. Consistency needs h(A) ≤ c(A, C) + h(C), which is 4 ≤ 1 + 1 = 2, and that's false. So h is **not consistent**.

**5. Why are misplaced tiles and Manhattan distance both admissible for the 8-puzzle? Which is better, and what's the word for it? (1)**

Every misplaced tile must move at least once, and every tile must travel at least its Manhattan distance, so neither can overestimate. Both come from relaxed problems. Manhattan is better because h2(n) ≥ h1(n) for every n: it **dominates** misplaced tiles and never expands more nodes (for example, 73 vs 227 nodes at depth 12).

**6. h1 and h2 are admissible. Which are guaranteed admissible: max(h1, h2), h1 + h2, (h1 + h2)/2, 2·h1? (1)**

max(h1, h2) and (h1 + h2)/2 are guaranteed, because each is at most the bigger of two values that are both ≤ h\*. h1 + h2 and 2·h1 are not guaranteed, because they can exceed the true cost.

**7. h(n) = h\*(n) is a perfect heuristic. Why don't we use it? (0.5)**

Computing the true cost at every node means solving the problem itself, so each heuristic call is as expensive as the whole search. A more accurate heuristic means fewer nodes but more work per node.

**8. What is A\*'s main practical weakness, and how does RBFS fix it? (1)**

A\* keeps every generated node in memory (exponential space), so it runs out of memory before it runs out of time. RBFS searches like DFS and keeps only the current path plus an f-limit for the best alternative. When the current f goes above that limit it unwinds and remembers the best f, so it uses linear space and stays optimal with an admissible h.

**9. True or false: (a) every admissible heuristic is consistent, (b) A\* with h = 0 is UCS, (c) greedy best-first search is complete. (0.5)**

(a) False: every consistent heuristic is admissible, not the other way round.

(b) True: f = g.

(c) False: it can loop or follow an infinite branch in tree search.
