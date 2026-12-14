# Lesson 5: Search Problems and Uninformed Search

**Source:** the prof's `Search Problems part 1` (37 slides) and `Uninformed Search` (41 slides). **Textbook:** AIMA 4th ed. Chapter 3 (sections 3.1–3.4).
**On the exam:** Sample Q4, Q12, Q13, Q17, Q24 and Q27 (BFS and DFS orders). Be ready for tougher ones too: UCS traces, complexity tables, and IDS.

---

## 1. Planning (problem-solving) agents

- A planning agent uses an **internal model** plus a **search algorithm** to find a **sequence of actions** that reaches a goal. It asks "what if?" and simulates outcomes *before* acting.
- What type of agent is it? A **goal-based** agent: it needs a goal test and a model of how the world changes. If it also looks for the *best* plan, that's utility-based thinking.
- **Optimal** means it finds the best (least-cost) solution. **Complete** means it finds a solution if one exists.

**The environment assumptions for search:**

| Assumption | Meaning |
|---|---|
| Fully observable | We know everything about the current state |
| Static | Nothing changes while we plan |
| Discrete | There's a finite set of distinct actions |
| Deterministic | An action fully determines the next state |

**The 4-phase process:**

```mermaid
flowchart LR
    A[1. Set a goal] --> B[2. Formulate the problem: states and actions] --> C[3. Search: simulate action sequences, pick the best = plan] --> D[4. Execute the plan]
```

## 2. What a search problem is made of

1. A **state space**: all the possible states.
2. A **transition model / successor function**: the actions, what each one leads to, and its **cost**.
3. An **initial state** and a **goal test**.
4. A **solution** is a sequence of actions (a plan) from the initial state to a goal state. An **optimal** solution has the lowest path cost.

### Example formulations to learn

**Romania:** states = cities; initial state = Arad; actions = drive to an adjacent city; transition model Result(Arad, ToSibiu) = Sibiu; cost = road distance; goal test = in Bucharest. One solution is Arad → Sibiu → Fagaras → Bucharest.

**Vacuum world:** states = robot location + dirt in each square (2 squares × 2² dirt patterns = 8 states); actions = Left, Right, Suck; goal = no dirt anywhere; cost = 1 per action.

**8-puzzle:** states = location of each tile; actions = move the **blank** left, right, up or down; goal = the given goal layout; cost = 1 per move.

**8-queens:** states = any arrangement of 0–8 queens; initial state = empty board; action = add a queen to an empty square; goal = 8 queens on the board with **none attacking another**; cost = 1 per move. (The slide's goal-test line was copied from the 8-puzzle by mistake, so use this one.)

**Robotic assembly:** states = real-valued joint angles plus object parts; actions = continuous joint motions; goal = assembly complete; cost = time.

**Real-world uses:** route finding (airlines), VLSI chip layout, robot navigation, assembly sequencing, web search.

## 3. State space graph vs search tree

| State space graph | Search tree |
|---|---|
| Each state appears **once** | The same state can appear **many times**, once for every path that reaches it |
| Nodes = world configurations, arcs = action results | Root = start state, children = successors. Each node stands for a **plan** (the path to it) |
| Usually too big to build fully | Usually infinite, so we build it on demand, as little as possible |

A tiny 4-state graph (S, a, b, G with a ↔ b loop) already gives an **infinite** search tree, because S→a→b→a→b… repeats. That's the "lots of repeated structure" warning.

## 4. General tree search

- The **fringe (frontier)** is the set of partial plans waiting to be expanded.
- **Expanding** a node means generating its children (successors).
- The **strategy** is just the rule for *which fringe node to expand next*. Every algorithm in this lesson is the same loop with a different fringe.

```
function TREE-SEARCH(problem, fringe):
    fringe ← INSERT(MAKE-NODE(initial state))
    loop:
        if fringe is empty: return failure
        node ← REMOVE-FRONT(fringe)
        if GOAL-TEST(node.state): return node
        fringe ← INSERT-ALL(EXPAND(node), fringe)
```

**A node has 4 parts:** STATE, PARENT, ACTION (the one applied to the parent), and PATH-COST **g(node)**. It also stores its depth.
**State vs node:** a state is a physical configuration. A node is a data structure in the tree. *States don't have parents, depth or path cost; nodes do.*

**The fringe's queue type decides the algorithm:**

| Queue | Algorithm |
|---|---|
| FIFO (first in, first out) | Breadth-first search |
| LIFO stack (last in, first out) | Depth-first search |
| Priority queue on f(node) | Best-first: UCS (f = g), and later greedy and A* |

## 5. How we judge a strategy

- **Complete:** does it always find a solution if one exists?
- **Optimal:** does it always find the least-cost solution?
- **Time complexity:** the number of nodes generated or expanded.
- **Space complexity:** the maximum number of nodes in memory.

Measured with **b** = branching factor, **d** = depth of the shallowest (least-cost) solution, **m** = maximum depth (may be ∞).
A full tree has 1 + b + b² + … + bᵐ = **O(bᵐ)** nodes.

## 6. Uninformed (blind) search

"Uninformed" means it uses **only the problem definition**. It has **no idea how close a state is to the goal**. It can only generate successors and check whether a state is a goal.

### Practice tree (from the slides)

```mermaid
flowchart TD
    A --> B
    A --> C
    B --> D
    B --> E
    C --> F
    C --> G
    D --> H
    D --> I
    E --> J
    E --> K
    F --> L
    F --> M
    G --> N
    G --> O
```

### 6.1 Breadth-first search (BFS)

- Expand the **shallowest** node first, level by level. The fringe is a **FIFO queue**: new children go to the **back**.
- **Order on the tree:** A, B, C, D, E, F, G, H, I, J, K, L, M, N, O.
- **Complete?** Yes, if b is finite.
- **Optimal?** Yes, **only if all step costs are equal**. BFS finds the fewest-*actions* path, not the cheapest path when costs differ.
- **Time and space:** O(b^(d+1)) on the slides; the textbook says O(b^d) because it tests for the goal when a node is generated. Either way it's **exponential**, and **memory is the big problem**, because BFS keeps the whole last level in memory.

### 6.2 Depth-first search (DFS)

- Expand the **deepest** node first. The fringe is a **LIFO stack**: new children go to the **front**.
- **Order on the tree:** A, B, D, H, I, E, J, K, C, F, L, M, G, N, O.
- It only stores the current path plus the unexplored siblings along it, and it can forget a branch once it's fully explored.
- **Complete?** No. It can go down forever in an infinite tree or loop. It's complete only in finite spaces where cycles are prevented.
- **Optimal?** No. It returns the "leftmost" solution it reaches, regardless of depth or cost.
- **Time:** O(bᵐ), which is terrible if m is much bigger than d. **Space:** O(bm), which is **linear**. That's its big advantage.

**When is BFS better?** When the solution is shallow, or when the tree is very deep or infinite.
**When is DFS better?** When memory is tight, or when there are many solutions deep in the tree.

### 6.3 Depth-limited search (DLS)

- DFS that **stops at depth l**. It fixes DFS's infinite-path problem. DFS is DLS with l = ∞.
- Choosing l: Romania has 20 cities, so a path is at most 19 roads long. Better still, any two cities are at most **9** roads apart (the **diameter**), so l = 9 is a good choice.
- Time is O(b^l) and space is O(bl). It's **incomplete if l < d**, and it isn't optimal.

### 6.4 Iterative deepening search (IDS)

- Run DLS with l = 0, then l = 1, then l = 2, and so on, until a solution is found.
- It gets **DFS's low memory** together with **BFS's completeness and shallow-solution guarantee**.
- "Isn't repeating the top levels wasteful?" Not much. With b = 10 and d = 5:
  - DLS once: 1 + 10 + 100 + 1,000 + 10,000 + 100,000 = **111,111** nodes
  - IDS: 6(1) + 5(10) + 4(100) + 3(1,000) + 2(10,000) + 1(100,000) = **123,456** nodes
  - The overhead is only **about 11%**, because most nodes are in the bottom level anyway.
- **Complete:** yes. **Optimal:** yes, if every step costs 1. **Time:** O(b^d). **Space:** O(bd), linear.
- **IDS is the preferred uninformed method when the search space is large and the solution depth is unknown.**

```mermaid
flowchart LR
    L0["Limit 0: A"] --> L1["Limit 1: A B C"] --> L2["Limit 2: A B D E C F G"] --> L3["Limit 3: ... goes deeper each round"]
```

### 6.5 Uniform-cost search (UCS), also called Dijkstra's algorithm

- Expand the node with the **lowest total path cost g(n)** so far. The fringe is a **priority queue** ordered by g.
- It's cost-sensitive. BFS finds the fewest actions, and UCS finds the **cheapest** path.
- **Worked example:** edges S→A = 1, S→B = 5, A→B = 2, A→G = 10, B→G = 3.

```mermaid
flowchart LR
    S -- 1 --> A
    S -- 5 --> B
    A -- 2 --> B
    A -- 10 --> G
    B -- 3 --> G
```

| Step | Pop (cheapest) | Add to fringe | Fringe after (cost) |
|---|---|---|---|
| 1 | S (0) | A via S = 1, B via S = 5 | A1, B5 |
| 2 | A (1) | B via A = 3, G via A = 11 | B3, B5, G11 |
| 3 | B (3) | G via B = 6 | B5, G6, G11 |
| 4 | B (5): already expanded more cheaply, so skip | | G6, G11 |
| 5 | **G (6): goal** | | |

The answer is **S → A → B → G with cost 6**. BFS would return S → A → G (cost 11), the fewest edges but not the cheapest. That's exactly why BFS isn't optimal when costs differ.

- **Important:** UCS tests for the goal when it **pops** a node, not when it generates one. G11 was generated first, but it wasn't popped until a cheaper G6 showed up.
- **Complete:** yes, if every step cost is at least some small ε > 0 and the best solution has a finite cost.
- **Optimal:** **yes**.
- **Time and space:** O(b^(1+⌊C*/ε⌋)), where C* is the optimal cost. With equal costs this becomes O(b^(d+1)), just like BFS.
- **The bad part:** it explores in **every direction** in growing cost "contours", because it doesn't use any information about where the goal is. That's what A* fixes in Lesson 6.

### 6.6 Bidirectional search

- Run one BFS forward from the start and one backward from the goal at the same time, and stop when they **meet in the middle** (a state is in both fringes).
- *Textbook extra:* the time drops to about O(b^(d/2)) + O(b^(d/2)), which is far less than O(b^d).
- **Problem:** you have to be able to search backward, which is hard when there are thousands of goal states, as in chess.

## 7. Summary table (memorise this)

| Strategy | Fringe | Complete? | Optimal? | Time | Space |
|---|---|---|---|---|---|
| BFS | FIFO queue | Yes (b finite) | Yes if step costs equal | O(b^d) to O(b^(d+1)) | Same, exponential |
| DFS | LIFO stack | No (only if finite and no cycles) | No | O(bᵐ) | **O(bm)** linear |
| Depth-limited | LIFO, stop at l | No if l < d | No | O(b^l) | O(bl) |
| Iterative deepening | DLS with l = 0, 1, 2, … | Yes | Yes if step cost = 1 | O(b^d) | **O(bd)** linear |
| Uniform-cost | Priority queue on g(n) | Yes (costs ≥ ε) | **Yes** | O(b^(1+⌊C*/ε⌋)) | Same |
| Bidirectional | Two BFS | Yes | Yes if costs equal | O(b^(d/2)) | O(b^(d/2)) |

---

## Textbook extras (AIMA Ch 3)

- **Formal problem pieces:** ACTIONS(s), RESULT(s, a), ACTION-COST(s, a, s′), IS-GOAL(s). The **path cost** is the sum of the action costs.
- **Abstraction:** remove details that don't matter (the weather, the radio) so the problem is small enough to solve. An abstraction is valid if every abstract solution can be expanded into a real one.
- **Tree search vs graph search:** tree search can revisit the same state through many paths, which wastes time and can loop forever. **Graph search** keeps a **reached** (explored) table and skips states it has already seen with an equal or cheaper path. This is what makes DFS complete in finite spaces.
- **Redundant paths:** a **cycle** (loopy path) is a special case of a redundant path. Removing them can turn an exponential search into a linear one.
- **Early vs late goal test:** BFS can stop as soon as it *generates* a goal, because the first goal it finds is the shallowest. UCS must wait until it *pops* the goal, because a cheaper path might still show up (as in the worked example).
- **Best-first search** is the general form: choose the node with the smallest f(n). BFS is f = depth, UCS is f = g(n), and A* (next lesson) is f = g(n) + h(n).
- **Typo watch on slide 36:** the IDS pseudocode says "if result = cutoff then return". It should be "if result **≠** cutoff then return result".

---

## Quiz with answers (10 marks)

**1. Name the four components of a search problem, using Romania as the example. (1)**

State space (the cities), successor function with costs (drive to an adjacent city, cost = distance), initial state (Arad), and goal test (in Bucharest?).

**2. Which data structure does each one use for the fringe: BFS, DFS, UCS? (1.5)**


BFS uses a FIFO queue, DFS uses a LIFO stack, and UCS uses a priority queue ordered by path cost g(n).

**3. Give the BFS and DFS orders for the A–O tree above. (2)**


BFS: A, B, C, D, E, F, G, H, I, J, K, L, M, N, O.

DFS: A, B, D, H, I, E, J, K, C, F, L, M, G, N, O.

**4. Why is BFS optimal when all steps cost 1, but not when costs differ? (1)**


BFS finds the path with the fewest actions. When every action costs 1, that's also the cheapest path. When costs differ, a longer path can be cheaper, so BFS can return a more expensive one.

**5. Why is DFS not complete, and what's its big advantage? (1)**

It can go down an infinite path or loop forever and never come back to explore the branch with the solution. Its advantage is linear memory, O(bm).

**6. What does iterative deepening combine, and why is the repeated work acceptable? (1)**

It combines DFS's linear memory with BFS's completeness and optimality (for unit costs). Most nodes are in the deepest level, so redoing the upper levels adds only about 11% (123,456 vs 111,111 for b = 10, d = 5).

**7. Run UCS on S→A = 1, S→B = 5, A→B = 2, A→G = 10, B→G = 3. What path and cost does it return? (1.5)**

S → A → B → G with cost 6. The pop order is S(0), A(1), B(3), then the stale B(5) is skipped, then G(6). G(11) was generated earlier, but G(6) is popped first.

**8. What is the difference between a state and a node? (1)**

A state is a configuration of the world. A node is a data structure in the search tree that holds a state plus its parent, the action that led to it, its path cost g and its depth. Many nodes can hold the same state.
