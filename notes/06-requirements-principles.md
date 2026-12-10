# Lesson 5: Principles of Requirements Analysis (Chapter 10)

## 1. What requirements analysis is
It's the process of understanding what's *wanted and needed* in an application. The slide's example: you may know you want a colonial house in New England, but not that you'll probably *need* a basement. We write requirements down to complete our understanding and to create a **contract between developer and customer**.

## 2. Where requirements come from
It depends on how constrained the application is. Unconstrained apps get most of their requirements from **people**. Highly constrained apps get most of theirs from physics, regulations and other systems.

```mermaid
flowchart LR
    A["Highly constrained<br/>missile guidance,<br/>airliner flight control"] --> B["Middle<br/>factory control,<br/>corporate payroll"] --> C["Unconstrained<br/>video game,<br/>military decision support"]
    A -.- L["Few requirements<br/>from people"]
    C -.- H["Most requirements<br/>from people"]
```

## 3. Functional vs non-functional requirements
This one is examinable for sure.

| | Functional | Non-functional |
|---|---|---|
| Says | **What** the system must do | **How well** the system performs, and its limits |
| Ramen app example | "The system shall display the currently available items." | "The system shall load a client's order within 3 seconds." |
| Another example | "The system shall allow customers to register for an account." | "The app shall be accessible to users with visual impairments." |

Non-functional requirements break down into these types:

```mermaid
mindmap
  root((Non-functional))
    Quality attributes
      Reliability & availability
      Performance
      Security
      Maintainability
      Portability
    Constraints
      Platform: runs on any 1GHz Linux PC
      Development media: must use Java
    External interfaces
      Hardware: bar code reader
      Software: company payroll system
      Communications: intranet, XML format
    User interfaces
    Error handling
```

**Error handling options** from the slides: ignore, warn the user, allow unlimited retries, log and proceed anyway, substitute default values, or shut down.

## 4. The user interface
There are 11 steps (from Galitz). The ones to remember are **know your user**, understand the business function, apply good screen design, and then menus, controls, layout, colours, icons, and effective messages and feedback.

## 5. Documenting requirements: the IEEE 830-1998 SRS
SRS stands for Software Requirements Specification. Its outline has three parts:
- Introduction: purpose, scope, definitions, references, overview
- Overall description: product perspective and interfaces, product functions, user characteristics, constraints, assumptions
- Specific requirements: external interfaces, functional requirements, performance, logical database, design constraints, and attributes (reliability, availability, security, maintainability, portability). These can be organized by system mode, user class, object, feature, stimulus or response.

## 6. Traceability
Each requirement gets a **unique ID**, so you can trace it through design, code, inspections and tests. That way every requirement is addressed and tested, and you can do **impact analysis** when something changes.

```mermaid
flowchart LR
    R["Requirement<br/>REQ-12"] -->|accommodated by| D["Design element"]
    D -->|implemented by| C["Code"]
    T["Test"] -->|validates| C
    I["Inspection"] -.->|verifies| R & D & C
```
The DVD example: if the requirement changes from "1–15 English characters" to "1–15 characters in English, French and Russian", the design changes too (`String title` becomes a `Title` class). So does the code, and new inspections and tests are needed. **One requirement change ripples through every artifact.**

## 7. The key requirements skills
They are elicitation, analysis, modeling, specification, prioritization and validation. Use the order **E-A-M-S-P-V**:
- **Elicitation:** gathering information with interviews and workshops
- **Analysis:** refining requirements and checking they're complete, clear and feasible
- **Modeling:** drawing diagrams of the requirements
- **Specification:** writing them clearly and unambiguously
- **Prioritization:** ranking them by value
- **Validation:** confirming with stakeholders that they're correct

## 8. Tips for writing requirements
Statements should be clear, concise and unambiguous, and also **valuable, feasible and testable**. In addition:
- Focus on **what, not how**.
- Use **simple, consistent** language.
- Be **specific and quantifiable**: say "within 3 seconds", not "fast".
- Keep each one **atomic**, so one requirement says one thing.
- **Add a rationale** for complex or high-risk requirements.
- **Maintain traceability** with unique IDs.

## 9. Agile requirements
Develop a common vision first. Then, at the **beginning of each cycle**, specify user stories and acceptance tests. During the cycle, write the tests for each detailed requirement and then code it, which is test-first. Requirements are discovered cycle by cycle, not all up front.

## 10. The midterm stakeholder question
In the online shop, **customers** usually give the most valuable input during requirements gathering. They're the main users, the site exists to serve them, and their wants and needs define quality (Lesson 4). Shop staff and shipping personnel still matter for back-end and fulfilment requirements.
