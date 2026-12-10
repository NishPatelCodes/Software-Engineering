# Lesson 2: Software Process (Chapter 3)

## What a process is
A software process does three things: it **prescribes the order and frequency of the phases**, it **sets the criteria for moving from one phase to the next**, and it **defines the deliverables**. The slides stress that process isn't overhead or extra paperwork. Done right, it helps you meet schedules and get higher quality, more maintainable software.

**Umbrella activities** run through the whole project, not just one phase: **project management, configuration management, quality management and risk management**.

## The 7 phases, with deliverables, using the slides' video store example

| Phase | Answers | Video store example |
|---|---|---|
| Inception | Conceive and define the product | "We need an app to track video rentals" |
| Planning | Schedule, resources, cost | Project plan: 12 months, 10 people, $2M |
| Requirements | **What?** | SRS: "The clerk shall enter title, renter name and date" |
| Design | **How?** | Design document: classes DVD and VideoStore |
| Implementation | Write the code | `class DVD { String title; }` |
| Testing | Run with test data | Test cases and results: "rent The Matrix on Oct 3…" |
| Maintenance | Fix defects, add features | Fix a crash at a $10 balance; add search by director |

This table is a ready-made answer to sample question 1, and the example shows how each phase's output feeds the next.

## Waterfall versus iterative and incremental

```mermaid
flowchart LR
    subgraph W["Waterfall: each phase once, in order"]
    direction LR
    R1[Requirements] --> D1[Design] --> I1[Implementation] --> T1[Testing] --> M1[Maintenance]
    end
```

```mermaid
flowchart LR
    subgraph IT["Iterative and incremental: repeat the phases, delivering a working subset each time"]
    direction LR
    A1["Iteration 1<br/>Req, Design, Code, Test"] --> S1([Software subset 1])
    S1 --> A2["Iteration 2<br/>Req, Design, Code, Test"] --> S2([Software subset 2])
    S2 --> A3["Iteration 3<br/>Req, Design, Code, Test"] --> F([Final version])
    end
```

**Waterfall advantages:** simple, easy to manage, easy to assign resources, and works well for small projects whose requirements are well understood.
**Waterfall disadvantages:** requirements must be known up front, it's hard to estimate, stakeholders see nothing until after testing, major problems aren't discovered until late in the process, and there's no parallelism.

**Iterative versus incremental, a common exam trap:** **iterative** means repeating the phases to *refine* the requirements, design and code. **Incremental** means each iteration ends with *working code* that covers a subset of the final features.

**Prototyping:** build the risky parts first, such as a GUI mock-up or a transaction security test, to learn early. It's only worth it when the prototype's value is high relative to its cost.

## Iterative and incremental: activity path

```mermaid
flowchart TD
    Start([Project start]) --> R1
    subgraph I1["Iteration 1"]
    R1[Requirements analysis 1] --> D1[Design 1] --> C1[Coding 1] --> T1[Testing 1]
    end
    T1 --> S1([Software subset 1<br/>Milestone: first iteration completed])
    S1 -->|feedback refines requirements| R2
    subgraph I2["Iteration 2"]
    R2[Requirements analysis 2] --> D2[Design 2] --> C2[Coding 2] --> T2[Testing 2]
    end
    T2 --> S2([Software subset 2<br/>more features])
    S2 -->|feedback refines requirements| R3
    subgraph I3["Iteration 3"]
    R3[Requirements analysis 3] --> D3[Design 3] --> C3[Coding 3] --> T3[Testing 3]
    end
    T3 --> F([Final version<br/>Milestone: product released])
```

The arrows going back to requirements are the **iterative** part, since each pass refines the earlier work. The growing software subsets are the **incremental** part, since each iteration delivers working code with more features. On the original slide the iterations also overlap a little in time: requirements for iteration 2 can start while iteration 1 is still being coded.

**Nuance:** The slide defines iterative as "repeated execution of the waterfall phases, **in whole or in part**, resulting in a refinement of the requirements, design and implementation." So an iteration usually runs the full sequence again, but it can also repeat just some phases. Just going back one step when you find a problem has its own name on your slides: **waterfall with feedback**. What makes a process truly iterative is planned, repeated cycles that each refine the product.

**Exam answer, "What is an iterative process?":**
"An **iterative process** is the repeated execution of the waterfall phases (requirements, design, implementation and testing), in whole or in part, where each iteration refines the requirements, design and implementation. Artifacts evolve with each iteration and are only considered complete when the software is released. It is often combined with **incremental** development, where each iteration produces operational code that supports a subset of the final product's features. The spiral model and the Unified Process are examples."
Example: "In a video rental app, iteration 1 delivers renting and returning DVDs, and iteration 2 adds late fees and search by director, while refining the earlier features based on user feedback."

## Spiral model
(Barry Boehm, 1988): an iterative process **driven by risk**. Each loop of the spiral is one iteration that adds more of the system and reduces risk. Each loop goes: identify objectives, evaluate alternatives, **identify and resolve risks** (with prototypes and models), build the deliverables, plan the next cycle, then a stakeholder review.

```mermaid
flowchart LR
    O[1. Objectives and constraints] --> E[2. Evaluate alternatives] --> R[3. Identify and resolve risks] --> B[4. Build deliverables] --> P[5. Plan next cycle] --> S[6. Stakeholder review]
    S -->|next loop, less risk| O
```

Its advantages are that risks get handled early and planning is built in. Its disadvantages are that it's complicated, needs risk analysis experts, and is overkill for small projects.

## Unified Process (UP)
By Jacobson, Rumbaugh and Booch: a refinement of the spiral that's **use-case driven**. The commercial version is RUP. It has 4 phases:

```mermaid
pie title Typical UP time split
    "Inception 10%" : 10
    "Elaboration 25%" : 25
    "Construction 55%" : 55
    "Transition 10%" : 10
```

- **Inception:** feasibility, business case, vision and scope, cost estimates, critical risks.
- **Elaboration:** detailed requirements, the **architectural baseline**, resolving the highest risks.
- **Construction:** finish the requirements, build the rest, test thoroughly.
- **Transition:** beta tests, fix defects, user manuals, training, delivery.

To remember the order, use "**I E**at **C**ake **T**oday."

**The Agile Manifesto** values: **individuals and interactions** over processes and tools, **working software** over comprehensive documentation, **customer collaboration** over contract negotiation, and **responding to change** over following a plan.
