# Lesson 8: Quick summary of Intelligent Agents, Propositional Logic and Evolutionary Search

**Source:** the prof's decks `Intelligent Agents – Ch. 2`, `Propositional Logic 1` and `Evolving heuristics for A* search`. **Textbook:** AIMA 4th ed. Ch. 2 (agents), plus the propositional-logic basics (quick pass only).

This is a quick exam-review summary. Every term is defined in plain words the first time it appears.

---

# Part A: Intelligent Agents

## A1. Agents, sensors, actuators and percepts

- An **agent** is anything that can be viewed as **perceiving** (sensing) its **environment** (the world around it) through **sensors** and **acting** on that environment through **actuators** (the parts that do things).
- **Human agent:** sensors are eyes, ears, nose and touch. Actuators are hands, legs and mouth.
- **Robotic agent:** sensors are cameras, laser range finders and microphones. Actuators are motors, speakers and displays.
- A **percept** is one piece of input the agent gets from its sensors at one moment. A **percept sequence** is the whole history of percepts the agent has received so far.
- **Real-life example:** a robot vacuum's percept might be "I am in room A and the floor is dirty". After moving around for a while, its percept sequence is the list of all such observations.

**The vacuum-cleaner world (slide example)**

- Percepts: location and contents, e.g. [A, Dirty] or [A, Clean].
- Actions: Left, Right, Suck, NoOp (do nothing).

| Percept sequence | Action |
| --- | --- |
| [A, Clean] | Right |
| [A, Dirty] | Suck |
| [B, Clean] | Left |
| [B, Dirty] | Suck |
| [A, Clean], [A, Clean] | Right |
| [A, Clean], [A, Dirty] | Suck |

The slide's program for this:

```
function Reflex-Vacuum-Agent([location, status]) returns an action
  if status = Dirty then return Suck
  else if location = A then return Right
  else if location = B then return Left
```

## A2. Agent function vs agent program

- The **agent function** maps percept sequences to actions, written **f: P\* → A**. Here P is the set of percepts, P\* means all possible sequences of percepts, and A is the set of actions. It is the abstract "table" saying what the agent does after every possible history.
- The **agent program** is the software that runs on the physical **architecture** to produce that function.
- **Agent = architecture (hardware) + program (software).** The architecture is the computer, sensors and actuators.
- An agent is completely specified by its agent function. We want that function to be **rational** (see A3).
- **Table-lookup agents** store the whole function as a huge table indexed by percepts. The table is huge and takes a long time to build. The slide compares this with square roots: before 1970 people used look-up tables, and now a short program (Newton's method) does the same job.

**The challenge for AI is to find concise (short) programs that produce rational behaviour.**

## A3. Rationality and the performance measure

- A **rational agent** should strive to "do the right thing", based on what it can perceive and the actions it can perform. The right action is the one that will cause the agent to be most successful.
- A **performance measure** is an objective criterion (a clear, outside standard) for the success of an agent's behaviour.
- For the vacuum cleaner, the performance measure could be the amount of dirt cleaned up, the time taken, the electricity consumed, the noise generated, or a combination of several.
- **Definition of rationality:** for each possible percept sequence, a rational agent should select an action that is **expected to maximize its performance measure**, given the evidence from the percept sequence and whatever built-in or learned knowledge it has.
- **"Expected"** matters: the agent picks what is likely to be best, not what is guaranteed to be best.

**Rationality is not omniscience**

- **Omniscience** means being all-knowing, with infinite knowledge, and knowing the actual outcome of your actions.
- A rational agent is **not** omniscient. It only uses the information it has. **Real-life example:** if you cross the street after looking both ways and then a meteor falls on you, crossing was still rational. You could not have known.

According to the slides, rational agents:

- can explore the world and seek new information,
- learn from data and information,
- act **autonomously**. **Autonomy** means acting on its own experience instead of relying only on what its designer built in.

## A4. PEAS: describing a task environment

**PEAS** is a way to describe an agent's task with four things:

- **P** = **Performance measure**: how success is judged.
- **E** = **Environment**: what the agent works in.
- **A** = **Actuators**: what the agent uses to act.
- **S** = **Sensors**: what the agent uses to perceive.

**The environment type largely determines the agent design.**

| Agent | Performance measure | Environment | Actuators | Sensors |
| --- | --- | --- | --- | --- |
| Automated taxi driver | Safe, fast, legal, comfortable trip, maximize profits | Roads, other traffic, pedestrians, customers | Steering wheel, accelerator, brake, signal, horn | Cameras, sonar, speedometer, GPS, odometer, engine sensors, keyboard |
| Medical diagnosis system | Healthy patient, minimize costs, lawsuits | Patient, hospital, staff | Screen display (questions, tests, diagnoses, treatments, referrals) | Keyboard (entry of symptoms, findings, patient's answers) |
| Part-picking robot in a factory | Percentage of parts in correct bins | Conveyor belt with parts, bins | Jointed arm and hand | Camera, joint angle sensors |
| Interactive language tutor | Maximize student's score on test | Set of students | Screen display (exercises, suggestions, corrections) | Keyboard, microphone |

**Exam tip:** a screen is an **actuator** for software agents, because showing something on it is how the agent acts on its world.

## A5. Environment types

The slides give six pairs of environment properties.

1. **Fully observable vs partially observable.** Fully observable means the agent's sensors give it access to the complete state of the environment at each point in time. Example: chess (you see the whole board). Partially observable: a taxi driver cannot see around corners.
2. **Deterministic vs stochastic.** Deterministic means the next state is completely determined by the current state and the action executed by the agent. Stochastic means there is randomness. Example: backgammon is stochastic because of the dice.
3. **Episodic vs sequential.** Episodic means the agent's experience is divided into atomic "episodes" (each episode is perceiving and then performing a single action), and the choice of action in each episode depends only on that episode itself. Sequential means current decisions affect future ones. Example: image analysis is episodic, because each image is judged on its own.
4. **Static vs dynamic.** Static means the environment is unchanged while the agent is deliberating (thinking about what to do). Dynamic means it can change. Example: solitaire is static, taxi driving is dynamic.
5. **Discrete vs continuous.** Discrete means a limited number of distinct, clearly defined percepts and actions. Continuous means values vary smoothly. Example: chess is discrete, taxi driving is continuous.
6. **Single agent vs multi-agent.** Single agent means the agent operates by itself. A second agent can be an opponent in a game or a collaborator. Example: solitaire is single agent, backgammon is multi-agent (an opponent).

Note: AIMA's textbook also lists a seventh pair, **known vs unknown**, but it does not appear in the prof's slides.

**Slide classification table**

| Property | Solitaire | Backgammon | Internet shopping | Taxi |
| --- | --- | --- | --- | --- |
| Observable? | Yes | Yes | No | No |
| Deterministic? | Yes | No | Partly | No |
| Episodic? | No | No | No | No |
| Static? | Yes | Semi | Semi | No |
| Discrete? | Yes | Yes | Yes | No |
| Single-agent? | Yes | No | Yes (except auctions) | No |

**Other slide examples**

- **Taxi driving:** partially observable, multi-agent, stochastic, sequential, dynamic, continuous.
- **Image analysis:** fully observable, single agent, deterministic, episodic, semi, continuous.
- **IET** (interactive English tutor): partially observable, multi-agent, stochastic, sequential, dynamic, discrete.
- **The real world** is partially observable, stochastic, sequential, dynamic, continuous and multi-agent.

## A6. Agent types

The four basic types, in order of increasing complexity (intelligence):

1. **Simple reflex agents** (no internal state)
2. **Model-based agents** (with internal state)
3. **Goal-based agents**
4. **Utility-based agents**

Plus **learning agents**, which can be built on top of any of these. "All these can be turned into learning agents!"

**1. Simple reflex agents**

- Choose actions using **condition-action rules** (if-then rules), like "if dirty, then Suck". These rules are like a table and can have default actions.
- Decisions are based on the **current percept only**. They have limited intelligence and need a **fully observable** environment.
- **Infinite loops of actions are possible.**
- Example: the vacuum program in A1.

**2. Model-based reflex agents**

- Use internal memory and the percept history to keep an internal **"model" of the world**. They maintain a sense of state (what the world is like now, including parts they cannot see).
- Can deal with a **partially observable** world.
- The world model must be maintained. The agent makes its best guess about the state of the world, and therefore about the action.
- Suboptimal, but often does well. Sometimes it fails.

**3. Goal-based agents**

- The action is a function of the percepts, the state of the world and the **long-term goals**.
- Consider a long-term goal (such as survival) and some or all possible actions. They can consider a **sequence** of future actions (this is where search and planning come in).
- More flexible, because goals can vary.
- Make decisions that move closer to a defined goal, and ask how to reach that goal.

**4. Utility-based agents**

- Goals are replaced by a sense of "happiness", called **utility** (a number saying how good an outcome is).
- The action is a function of the percepts, the state of the world and the utility of the action.
- Consider the long-term utility of actions. Under uncertainty they consider the **expected utility** of actions.
- A utility function can combine many long-term goals. Example: a taxi may pick a slower route because it is safer and more comfortable.

**5. Learning agents**

A learning agent considers how its models, tables and functions might be acquired over its lifetime. It has four parts:

- **Performance element:** selects external actions. It is the whole agent from the earlier types (performance element = all of the prior agent models).
- **Learning element:** makes improvements. It uses feedback from the critic to update the performance element.
- **Critic:** tells how well the agent is doing.
- **Problem generator:** suggests new actions to try, so the agent can explore new solutions.

**Real-life example:** a student learning to cook. The cooking itself is the performance element. Tasting the food is the critic. Changing the recipe is the learning element. Trying a new spice is the problem generator.

## A7. Slide summary (agents)

- An agent is something that perceives and acts in an environment.
- The performance measure evaluates the behaviour of the agent.
- A task environment includes the performance measure, external environment, sensors and actuators (PEAS).
- There are different environment types.
- The agent program implements the agent's function.
- Agent types: simple reflex, model-based, goal-based and utility-based agents.
- All agents can improve their performance through learning.

---

# Part B: Propositional Logic (quick pass)

## B1. Why logic?

- A **language** is a mechanism for expression. **Natural languages** (English, German) are informal. **Programming languages** (Python, C++) and **logical languages** (first-order logic) are formal.
- A logic language has **two goals**: to **represent knowledge** about the world, and to **reason** with that knowledge.
- **Propositional logic** (also called Boolean logic) is the simplest logic. It illustrates the basic ideas.

## B2. Syntax: how sentences are built

**Syntax** means the rules for writing correct sentences.

- **Proposition symbols** such as P1, P2 are the simplest sentences, called **atomic sentences**. A sentence is either TRUE or FALSE.
- **Complex sentences** are built from simpler sentences using parentheses and **logical connectives** (operators that join or change sentences):

| Connective | Symbol | Name | Plain meaning |
| --- | --- | --- | --- |
| not | **¬S** | negation | "S is not true" |
| and | **S1 ∧ S2** | conjunction | "both are true" |
| or | **S1 ∨ S2** | disjunction | "at least one is true" |
| if…then | **S1 ⇒ S2** | implication | "if S1 then S2". S1 is the **antecedent**, S2 the conclusion |
| if and only if | **S1 ⇔ S2** | biconditional | "both are true or both are false" |

## B3. Semantics and truth tables

**Semantics** means what sentences mean, i.e. whether they are true or false.

- A **model** is one possible assignment of true or false to every proposition symbol. Example: P1,2 = false, P2,2 = true, P3,1 = false. With these 3 symbols there are **8 possible models** (2³). With n symbols there are 2ⁿ models.
- Rules for evaluating a sentence in a model m:
  - **¬S** is true iff (if and only if) S is false.
  - **S1 ∧ S2** is true iff S1 is true **and** S2 is true.
  - **S1 ∨ S2** is true iff S1 is true **or** S2 is true.
  - **S1 ⇒ S2** is true iff S1 is false **or** S2 is true. It is false iff S1 is true and S2 is false.
  - **S1 ⇔ S2** is true iff **S1 ⇒ S2** and **S2 ⇒ S1** are both true.
- Slide example: **¬P1,2 ∧ (P2,2 ∨ P3,1)** = true ∧ (true ∨ false) = true ∧ true = **true**.

**Truth table from the slide**

| P | Q | ¬P | P ∧ Q | P ∨ Q | P ⇒ Q | P ⇔ Q |
| --- | --- | --- | --- | --- | --- | --- |
| false | false | true | false | false | true | true |
| false | true | true | false | true | true | false |
| true | false | false | false | true | false | false |
| true | true | false | true | true | true | true |

**Note: any implication is true whenever its antecedent is false.** So "5 is even ⇒ Sam is smart" is TRUE.

## B4. Knowledge base, models and entailment

- A **knowledge base (KB)** is the set of sentences the agent knows (rules plus observations).
- **Entailment:** **KB ⊨ α** means the KB **entails** α, i.e. α must be true whenever the KB is true. In every model where the KB is true, α is also true.
- **Inference** is the process of working out new sentences from known ones.

**Wumpus world example.** The Wumpus world is a grid game where the agent walks around squares, some of which hide pits. Pi,j is true if there is a pit in square [i, j]. Bi,j is true if there is a breeze in [i, j]. Pits cause breezes in adjacent squares.

- Observations: **¬P1,1**, **¬B1,1**, **B2,1**
- Rules: **B1,1 ⇔ (P1,2 ∨ P2,1)** and **B2,1 ⇔ (P1,1 ∨ P2,2 ∨ P3,1)**
- Question: is α1 = **¬P1,2** ("[1,2] is safe")? And α2 = **¬P2,2**?

**Model checking:** list (enumerate) all the models and check that α is true in every model in which the KB is true.

- **¬P1,2 is true in all three models where the KB is true**, so [1,2] is not a pit.
- **¬P2,2 is mixed** in the three models where the KB is true (true in some, false in others), so [2,2] may still be a pit.

## B5. Inference by enumeration

- Depth-first enumeration of all models is **sound and complete**.
- For n symbols, time complexity is **O(2ⁿ)** and space complexity is **O(n)**.
- In general, all enumeration/assignment algorithms for propositional logic are **NP-complete** (intractable, meaning they can take impractically long).

## B6. Proof methods

Proof methods are of two kinds:

1. **Model checking:** truth-table enumeration (always exponential in n), improved backtracking such as **DPLL** (Davis–Putnam–Logemann–Loveland), and heuristic search in model space such as min-conflicts-style hill climbing (sound but **incomplete**).
2. **Application of inference rules:** legitimately generating new sentences from old ones. A **proof** is a sequence of inference-rule applications. Inference rules can be used as operators (actions) in a standard search algorithm. This typically needs sentences in a **normal form**.

Finding a proof can be more efficient because it does not need to enumerate models and can ignore irrelevant propositions.

## B7. Derivation, soundness and completeness

- **KB ⊢ᵢ α** means sentence α can be **derived** from the KB by procedure i.
- **Soundness:** i is sound if whenever KB ⊢ᵢ α, it is also true that KB ⊨ α. In plain words, everything the procedure derives really does follow.
- **Completeness:** i is complete if whenever KB ⊨ α, it is also true that KB ⊢ᵢ α. In plain words, the procedure can derive everything that follows.

## B8. Equivalence, validity and satisfiability

- **Logical equivalence:** two sentences are logically equivalent iff they are true in the same models: **α ≡ β iff α ⊨ β and β ⊨ α**.
- **Valid:** a sentence is valid if it is true in **all** models, e.g. True, **A ∨ ¬A**, **A ⇒ A**, **(A ∧ (A ⇒ B)) ⇒ B**. A valid sentence is also called a **tautology**.
- **Deduction theorem:** KB ⊨ α if and only if **(KB ⇒ α)** is valid.
- **Satisfiable:** a sentence is satisfiable if it is true in **some** model, e.g. **A ∨ B**, C.
- **Unsatisfiable:** a sentence is unsatisfiable if it is true in **no** models, e.g. **A ∧ ¬A**.
- **Inference by contradiction:** KB ⊨ α if and only if **(KB ∧ ¬α)** is unsatisfiable. This is the idea behind resolution.

## B9. Inference rules for proofs

- **Modus Ponens** ("the mode that affirms"): from **α ⇒ β** and **α**, conclude **β**. Example: from "if it rains, the road is wet" and "it rains", conclude "the road is wet".
- **And-Elimination:** from **α ∧ β**, conclude **α** (or β).
- All logical equivalences can be used as inference rules. Examples from the slide:
  - from **α ⇔ β**, conclude **(α ⇒ β) ∧ (β ⇒ α)**
  - from **(α ⇒ β) ∧ (β ⇒ α)**, conclude **α ⇔ β**

**Wumpus proof from the slide** (show that [1,2] has no pit)

1. Start with R1: **B1,1 ⇔ (P1,2 ∨ P2,1)** and R5: **¬B1,1**.
2. Biconditional elimination on R1 gives R6: **(B1,1 ⇒ (P1,2 ∨ P2,1)) ∧ ((P1,2 ∨ P2,1) ⇒ B1,1)**.
3. And-Elimination gives R7: **(P1,2 ∨ P2,1) ⇒ B1,1**.
4. Logical equivalence (contrapositive, "flip and negate") gives R8: **¬B1,1 ⇒ ¬(P1,2 ∨ P2,1)**.
5. Modus Ponens with R8 and R5 gives R9: **¬(P1,2 ∨ P2,1)**.
6. De Morgan's rule (push the ¬ inside and turn ∨ into ∧) gives R10: **¬P1,2 ∧ ¬P2,1**.

So neither [1,2] nor [2,1] contains a pit.

## B10. CNF and resolution

- A **literal** is a proposition symbol or its negation (A or ¬A).
- A **clause** is a disjunction (OR) of literals, e.g. **B ∨ ¬C ∨ ¬D**.
- **CNF (Conjunctive Normal Form)** is a conjunction (AND) of clauses, e.g. **(A ∨ ¬B) ∧ (B ∨ ¬C ∨ ¬D)**.

**Conversion to CNF** (slide example **B1,1 ⇔ (P1,2 ∨ P2,1)**)

1. Eliminate ⇔, replacing **α ⇔ β** with **(α ⇒ β) ∧ (β ⇒ α)**: **(B1,1 ⇒ (P1,2 ∨ P2,1)) ∧ ((P1,2 ∨ P2,1) ⇒ B1,1)**
2. Eliminate ⇒, replacing **α ⇒ β** with **¬α ∨ β**: **(¬B1,1 ∨ P1,2 ∨ P2,1) ∧ (¬(P1,2 ∨ P2,1) ∨ B1,1)**
3. Move ¬ inwards using **De Morgan's rules** and double negation: **(¬B1,1 ∨ P1,2 ∨ P2,1) ∧ ((¬P1,2 ∧ ¬P2,1) ∨ B1,1)**
4. Apply the **distributivity** law (∧ over ∨) and flatten: **(¬B1,1 ∨ P1,2 ∨ P2,1) ∧ (¬P1,2 ∨ B1,1) ∧ (¬P2,1 ∨ B1,1)**

**Resolution inference rule** (works on CNF clauses): take two clauses that contain **complementary literals** (one is the negation of the other, like li and mj). Remove that pair and OR the rest together.

- Example: **P1,3 ∨ P2,2** and **¬P2,2** give **P1,3**.
- Example 1: **P1,1 ∨ P3,1** and **¬P1,1 ∨ ¬P2,2** give **P3,1 ∨ ¬P2,2**.
- **Resolve only one pair of complementary literals at a time.** Example 2: **P1,1 ∨ P2,2 ∨ W1,3** and **¬P1,1 ∨ ¬P2,2** give **P2,2 ∨ ¬P2,2 ∨ W1,3**, which is always true.
- **Factoring:** **(A ∨ B)** and **(A ∨ ¬B)** give **(A ∨ A)**, and **(A ∨ A) = A**.
- **Resolution is sound and complete** for inference in propositional logic.

**Resolution algorithm: proof by contradiction.** To show KB ⊨ α, show that **(KB ∧ ¬α)** is unsatisfiable.

1. Convert **KB ∧ ¬α** to CNF.
2. Keep resolving pairs of clauses and adding any new clauses.
3. If a resolution step produces the **empty clause** (a clause with nothing in it, which is always false), then **(KB ∧ ¬α)** is unsatisfiable, so **KB ⊨ α**.
4. If no new clauses can be generated, then **(KB ∧ ¬α)** is satisfiable, so **KB ⊭ α** (the KB does not entail α).

**Slide example:** KB: **(m ⇒ p ∨ q)**, **(p ⇒ q)**, and α: **m ⇒ q**. Assume **¬(m ⇒ q)**.

- LHS in CNF: **(¬m ∨ p ∨ q) ∧ (¬p ∨ q)**
- Resolve **(¬m ∨ p ∨ q)** with **(¬p ∨ q)**: **(¬m ∨ q ∨ q)**
- Factoring: **(¬m ∨ q)**, which equals **(m ⇒ q)**
- Resolve with **¬(m ⇒ q)**: the **empty clause**. So KB ⊨ α.

Note: the deck's outline lists forward chaining and backward chaining, but the slides themselves do not explain them, and they do not mention Horn clauses.

---

# Part C: Evolutionary Search (quick pass)

A\* and heuristics (admissible, consistent, Manhattan distance) are covered in **Lesson 6**. The rest of this part is only about the evolutionary side.

## C1. The central idea

- **A\*** ranks nodes using **f(n) = g(n) + h(n)**. g(n) is the cost already incurred, and h(n) estimates the cost remaining.
- **Evolution** copies how nature improves species: keep many candidates, keep the better ones, mix and slightly change them, and repeat over generations.
- **Evolutionary search** searches a space of **heuristic functions** instead of requiring humans to design them by hand.
- **The challenge:** reduce search effort without sacrificing solution quality or spending too much time evaluating h.

## C2. Four evolutionary approaches (slide 3)

- **Genetic programming (GP):** evolves **symbolic expressions** (formulas written as trees).
- **Genetic algorithms (GA):** optimize the **weights** of existing heuristic components.
- **Evolutionary neural networks:** evolve cost-estimation networks.
- **Evolutionary hyper-heuristics:** evolve **rules** to construct, select or combine heuristics. A **hyper-heuristic** is a method that builds or chooses other heuristics.

## C3. Vocabulary

The deck uses these ideas without defining each one, so here are plain definitions:

- **Population:** the whole group of candidate solutions alive at one time.
- **Individual** (also called a **chromosome**): one candidate solution. Here, one candidate heuristic function, often stored as an expression tree.
- **Fitness function:** a score saying how good an individual is. Higher fitness means a better chance of surviving.
- **Selection:** choosing the fitter individuals to become parents, like choosing the best seeds to plant.
- **Crossover:** combining parts of two parents to make a child, like mixing the recipes of two good dishes.
- **Mutation:** a small random change to a child, which keeps variety and lets new ideas appear.
- **Generation:** one full round of evaluate, select, crossover and mutate.

## C4. The evolutionary workflow (the generational loop)

From slide 11:

1. Generate a **population** of heuristic functions.
2. Run **A\*** with each candidate.
3. **Evaluate** search effort and solution quality (compute fitness).
4. Apply **selection, crossover and mutation** to make the next generation.
5. Repeat evaluation and variation across generations.
6. Return the **best evolved heuristic**.

```mermaid
flowchart LR
  A["Generate population of heuristic functions"] --> B["Run A* with each candidate"]
  B --> C["Evaluate search effort and solution quality"]
  C --> D["Selection, crossover and mutation"]
  D --> B
  C --> E["Return best evolved heuristic"]
```

## C5. Fitness: reward efficient, accurate search

**F(h) = (1/N) Σᵢ [Eᵢ(h) + λ(Cᵢ(h) − Cᵢ\*)] + β|h|**

- **N:** number of test instances. Σᵢ means "add up over all instances i".
- **Eᵢ(h):** number of nodes expanded on instance i.
- **Cᵢ(h):** solution cost obtained. **Cᵢ\*:** the known optimal cost.
- **|h|:** expression-tree size (how big the heuristic formula is).
- **λ:** suboptimality penalty. **β:** complexity penalty.
- Because this F is a **cost**, a lower value is better (more fitness in the "goodness" sense).
- Alternatives: **multi-objective optimization** (balance several goals at once), and penalize failed or timed-out runs.

## C6. GP building blocks (slide examples)

**Example GP terminal set** (terminals are the leaves of the expression tree):

| Terminal | Meaning |
| --- | --- |
| M | Manhattan distance |
| T | Number of misplaced tiles |
| L | Number of linear conflicts |
| E | Distance of empty tile from goal |
| C | Numerical constants |

- **Function set** (the inner nodes): +, −, ×, protected division, min, max, conditionals.
- **Illustrative GP expression tree:** **h(n) = max(M(n) + L(n), 2T(n))**. This is an illustrative candidate only. Its admissibility is **not** established.

## C7. Keeping evolved heuristics safe

- **Admissibility:** **0 ≤ h(n) ≤ h\*(n)**, where h\* is the optimal remaining cost.
- **Consistency:** **h(n) ≤ c(n, n′) + h(n′)** for every edge, and h(goal) = 0.
- Inconsistent heuristics may require **reopening** nodes.
- **Grammar-guided** or **strongly typed GP** can restrict candidates to safe constructions.

**Which operations preserve admissibility?** (assuming h1 and h2 are nonnegative admissible heuristics)

| Operation | Guaranteed admissible? |
| --- | --- |
| max(h1, h2) | Yes |
| min(h1, h2) | Yes |
| (h1 + h2)/2 | Yes |
| a·h1 + (1 − a)·h2, 0 ≤ a ≤ 1 | Yes |
| h1 + h2 | Not generally |
| 2·h1 | Not generally |
| h1 × h2 | Not generally |

- The maximum of fixed admissible heuristics dominates (is at least as large as) their minimum. So GP must offer something beyond recombining fixed bounds to improve on that value.

## C8. Selected research from the slides

| Publication | Method | Domain |
| --- | --- | --- |
| 2009, GP-Rush | GP | Rush Hour, IDA\* |
| 2009, Hauptman dissertation | GP | Chess, Rush Hour, FreeCell |
| 2016, Generative hyper-heuristic (Pillay) | GP | 8-puzzle, Towers of Hanoi |
| 2018, Evolutionary Heuristic A\* (EHA\*) | GA | Blocks World, sliding tiles |

- **GP-Rush:** evolved search guidance for 6×6 and 8×8 Rush Hour boards. Individual hand-designed heuristics had inconsistent effects, and GP combined heuristic components into more effective policies for IDA\*. This shows the value of evolving combinations and rules, not just numerical weights.
- **Pillay (2016):** reported at least one admissible heuristic for each of 25 instances (20 of the 8-puzzle, 5 of Towers of Hanoi). Instance-level success is **not** a proof of universal admissibility.
- **EHA\* (2018):** uses a GA to optimize multi-weighted heuristics, with automatic selection and elimination of heuristic components. The paper claims completeness and optimality, but arbitrary weighted sums do not inherit these guarantees.

Note: the deck has no 8-queens example.

---

## Quiz with answers

**1. (MCQ) Which of these is the correct definition of a rational agent?**

A) It always achieves the best actual outcome. B) It knows the outcome of every action. C) For each percept sequence, it selects the action expected to maximize its performance measure. D) It uses condition-action rules only.

**Answer: C.** Rationality is about the expected best action given the available evidence, not guaranteed success or omniscience.

**2. True or false: a rational agent must be omniscient.**

**Answer: False.** The slides say rationality is distinct from omniscience. A rational agent acts on the information it has.

**3. (MCQ) In the PEAS description of a medical diagnosis system, what are the actuators?**

A) Keyboard B) Screen display (questions, tests, diagnoses, treatments, referrals) C) Patient, hospital, staff D) Healthy patient

**Answer: B.** The system acts by showing things on the screen. The keyboard is its sensor, C is the environment and D is the performance measure.

**4. (MCQ) Which agent type can handle a partially observable environment by keeping an internal model of the world?**

A) Simple reflex agent B) Model-based reflex agent C) Table-lookup agent D) None

**Answer: B.** A model-based agent maintains a sense of state from memory and percept history, while a simple reflex agent uses only the current percept and needs full observability.

**5. (MCQ) Which is a part of a learning agent that suggests new actions so the agent can explore?**

A) Critic B) Performance element C) Learning element D) Problem generator

**Answer: D.** The problem generator allows the agent to explore new solutions. The critic says how well it is doing, and the learning element makes improvements.

**6. True or false: the implication P ⇒ Q is true when P is false and Q is false.**

**Answer: True.** An implication is true whenever its antecedent is false, so "5 is even ⇒ Sam is smart" is true.

**7. (MCQ) A sentence is unsatisfiable if it is:**

A) true in all models B) true in some model C) true in no models D) false in some model

**Answer: C.** Unsatisfiable means true in no models, e.g. A ∧ ¬A. True in all models is valid, and true in some model is satisfiable.

**8. True or false: KB ⊨ α if and only if (KB ∧ ¬α) is unsatisfiable.**

**Answer: True.** This is the slide's link between satisfiability and inference, and it is the basis of resolution's proof by contradiction.

**9. (MCQ) Resolve the clauses (P1,1 ∨ P3,1) and (¬P1,1 ∨ ¬P2,2). What is the result?**

A) P3,1 ∨ ¬P2,2 B) P1,1 ∨ ¬P2,2 C) P3,1 ∧ ¬P2,2 D) empty clause

**Answer: A.** P1,1 and ¬P1,1 are complementary, so they are removed and the rest are joined with ∨.

**10. (MCQ) In evolutionary heuristic design, which approach evolves the weights of existing heuristic components?**

A) Genetic programming B) Genetic algorithms C) Evolutionary neural networks D) Evolutionary hyper-heuristics

**Answer: B.** The slides say GP evolves symbolic expressions, GA optimizes weights of existing heuristic components, and hyper-heuristics evolve rules to construct, select or combine heuristics.
