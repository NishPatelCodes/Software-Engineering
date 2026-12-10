# Lesson 1: Chapter 1, Introduction

## The SDLC (sample question 1)
Every software project moves through these phases, and each one produces something the next phase uses:
1. **Planning:** decide if the project is worth doing, plus scope, budget and schedule. Deliverable: a project plan.
2. **Requirements:** find out what users need. Deliverable: a software requirements specification (SRS).
3. **Design:** decide how the system will meet those requirements, its architecture, classes and data. Deliverable: design documents and UML diagrams.
4. **Implementation:** write the code. Deliverable: working source code.
5. **Testing:** check the code meets the requirements. Deliverable: test plans and test reports.
6. **Deployment:** release it to users. Deliverable: the released system and user docs.
7. **Maintenance:** fix bugs and add features after release. Deliverable: patches and updates.

How they connect: the SRS from requirements is what designers design against, and later it's what testers test against. For example, if the SRS says "the user can reset their password", the design adds a reset flow and the testers write a test case for it.

**Inception vs Planning:** The Chapter 1 SDLC diagram starts at **Planning** (6 activities), while the Software Process slides list **Inception** first (7 phases). Inception is just the step where the product idea is conceived and defined, like "we need an app to track video rentals", and most diagrams fold it into planning. For the exam, start your SDLC answer with planning and add one line saying it begins with inception, when the idea is defined and its feasibility checked. Don't confuse it with **Inception in the Unified Process**, which is a whole UP phase (feasibility, business case, scope, cost estimates, risks).

## What software engineering is
The IEEE definition, which is worth memorizing: "the application of a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software." Its goal is software that's **reliable, efficient, maintainable and meets customer needs**, delivered **on schedule and within budget**.

## Why it matters: the three disasters
- **Ariane 5 (1996):** a 64-bit number was converted into a 16-bit integer, it overflowed, and the rocket self-destructed 37 seconds after launch. The code was reused from Ariane 4 without being revalidated. Losses were about $370 million.
- **AT&T (1990):** one switch crashed and sent a restart message, and a bug made the neighboring switches crash too. The cascade took down the long-distance network for 9 hours.
- **Therac-25 (1985–87):** a radiation machine had race conditions in its software, and the hardware safety backups had been removed because engineers trusted the code. Patients got massive overdoses.

The common theme on the slides is that the software did what it was written to do, not what was intended, because of hidden assumptions and too little real-world testing.

**Full-marks Ariane answer:** the code was **reused from Ariane 4 without being revalidated** for Ariane 5's higher speeds, a **64-bit floating-point velocity value was converted into a 16-bit signed integer**, that conversion overflowed, and the rocket self-destructed 37 seconds after launch. The loss was about **$370M**.

## The 4 P's of software engineering

```mermaid
flowchart LR
    People["People<br/>stakeholders: business mgmt,<br/>project mgmt, dev team,<br/>customers, end users"] --> Project
    Process["Process<br/>the framework the team<br/>follows (waterfall, iterative)"] --> Project
    Project["Project<br/>the activities carried out"] --> Product["Product<br/>software + documents:<br/>code, project docs, test docs,<br/>customer docs, productivity metrics"]
```

One line each: **people** are the stakeholders, **process** is the framework the team follows, **project** is the activities carried out, and **product** is the software plus its documents.

## The project activities (this is the SDLC)

```mermaid
flowchart LR
    A[Planning<br/>plan, monitor, control] --> B[Requirements analysis<br/>WHAT to build]
    B --> C[Design<br/>HOW to build it]
    C --> D[Implementation<br/>program it]
    D --> E[Testing<br/>validate it meets requirements]
    E --> F[Maintenance<br/>fix problems, adapt to new needs]
    F -.new requirements.-> B
```

Requirements is **what** to build and design is **how** to build it.

**Waterfall versus iterative.** Waterfall runs each phase once, in order. It's the simplest process and the basis for the others. Real projects rarely work that way, so iterative processes loop between specification, design, implementation and testing, which takes discipline, for example updating the specs whenever the design changes.

## Two lists the slides give you
Alan Davis's **7 software engineering principles**: make quality number one, high-quality software is possible, give products to customers early, use an appropriate software process, minimize intellectual distance (the software should mirror the real world, like Customer and Account objects), inspect code, and people are the key to success.

The ACM/IEEE **code of ethics has 8 principles**: Public, Client and Employer, Product, Judgment, Management, Profession, Colleagues, and Self (lifelong learning). One way to remember them is "**P**eople **C**an **P**roduce **J**ust **M**anagement, **P**lus **C**olleagues and **S**elf."

**Why projects fail** (the slides list these): unclear goals, poor project management, bad estimates, badly defined requirements, unmanaged risks, poor communication, inadequate testing, and the wrong process or none at all.
