# Lesson 3: Agile Processes (Chapter 4)

## Where Agile came from
Before 2001, several methods shared the same ideas: close collaboration between programmers and business experts, face-to-face communication instead of documentation, frequent delivery of working software, self-organizing teams, and ways of working so that constantly changing requirements weren't a crisis. In 2001 these were written down as the Agile Manifesto.

## The Agile Manifesto
Values the left side *more*, while still seeing value on the right:
1. **Individuals and interactions** over processes and tools
2. **Working software** over comprehensive documentation
3. **Customer collaboration** over contract negotiation
4. **Responding to change** over following a plan

Memory trick: "**I W**ant **C**ake **R**ight now" (Individuals, Working software, Customer collaboration, Responding to change).

## Key Agile principles
- The top priority is satisfying the customer through **early and continuous delivery**.
- **Welcome changing requirements**, even late in development.
- Deliver working software **frequently**, every few weeks to few months, preferring shorter.
- Business people and developers **work together daily**.
- **Face-to-face conversation** is the best way to share information.
- **Working software is the main measure of progress.**
- Keep a **sustainable pace**, keep it **simple**, use **self-organizing teams**, and **reflect regularly** and adjust.

## Agile is a family, not one process
Agile is a **philosophy, or family of processes**, not a single process. It's defined by the Manifesto's 4 values and 12 principles, and **Scrum, XP and Crystal** are concrete processes that put those values into practice in different ways. Think of it like "object-oriented programming" versus Java and Python.
Exam sentence: "Agile is a family of iterative, incremental methodologies based on the Agile Manifesto; examples include Scrum, Extreme Programming (XP) and Crystal."

## The Agile cycle (each cycle is typically 1–6 weeks)

```mermaid
flowchart LR
    H[Get high-level requirements] --> N[Get requirements for<br/>the next 1-6 week segment]
    N --> RF[Refactor to make room<br/>for new requirements]
    RF --> M[Modify and test code<br/>for the new requirements]
    M --> C[Refactor to clean up]
    C -->|next cycle| N
```

## Refactoring
**Refactoring** means restructuring existing code to make it cleaner or easier to change, **without changing what it does**.
- **Refactor to accommodate new requirements:** before adding a feature, reshape the existing code so the feature fits cleanly. For example, before adding "search by director," you pull the title-search logic out into a general `search()` method that both features can use.
- **Refactor to clean up:** after adding the feature, tidy up what got messy, like renaming unclear variables, removing duplicate code, or splitting a long method into smaller ones.

Agile needs this because it doesn't design everything up front. The automated tests confirm that nothing broke after each refactor.
One-line exam answer: "Refactoring is improving the internal structure of code without changing its external behaviour."

## Scrum
(early 1990s) assumes development is unpredictable and complicated, so the team is empowered to decide and carry out its own tasks.

```mermaid
flowchart LR
    PB["Product backlog<br/>all features the customer wants,<br/>prioritized"] --> SB["Sprint backlog<br/>features picked for<br/>this sprint"]
    SB --> SP["Sprint<br/>(about 2-4 weeks)"]
    SP --> DS["15-minute daily Scrum:<br/>1. What did you do since the last meeting?<br/>2. Any obstacles?<br/>3. What will you do before the next one?"]
    DS --> SP
    SP --> DEMO([New functionality<br/>demonstrated at end of sprint])
    DEMO -->|next sprint| SB
```

**Product backlog vs sprint backlog:** the product backlog is the list of all features the customer wants, **prioritized by the customer** (product owner); the sprint backlog is the subset picked for this sprint.

## Extreme Programming (XP)
(Kent Beck, 1996, at DaimlerChrysler) has **4 values**: **communication** (customer on site, pair programming, coding standards), **simplicity** (simplest design that works, refactoring), **feedback** (continual testing, continuous integration at least daily, small releases), and **courage** (planning with customer **user stories**, collective code ownership, sustainable pace). Its key practices include **test-driven development, pair programming, refactoring, small releases, continuous integration and an on-site customer**.

## Crystal
(Alistair Cockburn) is a family of methods sized by team size and how serious a failure would be, from loss of comfort up to loss of life. Its properties are frequent delivery, reflective improvement and close communication.

## User stories
Short feature descriptions in the customer's words, usually written as "As a [user], I want [goal] so that [reason]." For example: "As a renter, I want to search videos by director so I can find films I like."

## Agile versus waterfall (sample question 6)

| | Waterfall | Agile |
|---|---|---|
| Requirements | All fixed up front | Emerge and change, welcomed even late |
| Delivery | One release at the end | Working software every 1–6 weeks |
| Customer | Involved mainly at the start and end | Works with the team daily |
| Documentation | Comprehensive | Only as needed |
| Problems found | Late, in testing | Early, every cycle |
| Best for | Small, well-understood, stable projects | Fast-changing projects |

**Two advantages of Agile in a rapidly changing environment:** "(1) Agile welcomes changing requirements even late in development, so the team can adapt without redoing a big up-front plan. (2) Working software is delivered every 1–6 weeks and reviewed with the customer, so problems and misunderstandings are caught early, reducing risk."

## Benefits and costs of Agile
Benefits: it motivates developers, the software is thoroughly tested, each cycle is easier to estimate, it responds to the customer, and there's always software to demonstrate. Costs: it's hard for new people to join, it depends heavily on individuals, the full job is hard to estimate, it limits team size, and security can be questionable. That's why large projects often **combine** Agile with non-Agile methods, such as high-level requirements and design documents plus Agile coding cycles.
