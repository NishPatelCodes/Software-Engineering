# Lesson 6: High-Level and Detailed Requirements (Chapters 11 & 12)

## Part A: High-level requirements (Chapter 11)
High-level requirements describe the **customer's wants and the stakeholders' overall vision**: the big picture, written for the customer. Detailed requirements (Part B) are written for the developers.

**Running example, the "Encounter" game:** a role-playing game with player characters and "foreign" characters (ones the player doesn't control). Characters have qualities like strength, speed and patience, and each has a value. Characters "encounter" each other in the same area and may "engage". The result depends on their quality values and the area. Players can reallocate their qualities, but not while a foreign character is present. Success is measured by the maximum life points reached, or by surviving the longest.

### 1. Interviewing for requirements

```mermaid
flowchart TB
    subgraph Before
      B1["1. List & prioritize interviewees<br/>(those most likely to decide success)"] --> B2["2. Schedule fixed start/end times<br/>2+ developers attend, maybe record"]
    end
    subgraph During
      D1["3. LISTEN, but don't be passive<br/>probe, explore wants & needs,<br/>walk through use cases, take notes"] --> D2["4. Schedule a follow-up<br/>meeting for validation"]
    end
    subgraph After
      A1["5. Draft high-level SRS<br/>using a standard"] --> A2["6. Contact the customer<br/>for comments"]
    end
    Before --> During --> After
```

### 2. Use cases
A **use case** is a typical interaction between an **actor** (a user role, drawn as a stick figure) and the system. A **use case diagram** shows the actors and their use cases. A **scenario** lists the steps of one use case.

```mermaid
flowchart LR
    P(("🧍 Player")) --- U1([Initialize])
    P --- U2([Travel to adjacent area])
    P --- U3([Engage foreign character])
    D(("🧍 Designer")) --- U4([Set rules])
```

The **Initialize** scenario:
1. The system displays the player's main character in the dressing room.
2. The system displays a window for setting the character's qualities.
3. The player allocates the qualities.
4. The player chooses an exit from the dressing room.
5. The system moves the character into the area on the other side of the exit.

### 3. User stories: their six qualities
A good user story is:
1. Written **from the user's perspective**.
2. **Discrete**, covering a single function, feature or expectation. It doesn't have to be precise.
3. **Estimable**, so developers can estimate the effort.
4. **Testable**.
5. **Prioritized** by the customer, in consultation.
6. Small enough to **fit in a single cycle**.

**Splitting stories:** "1.0 The vending machine will outperform all others" is *not estimable*, so it gets split into smaller stories. "Accept all kinds of payment" splits into accept coins, accept bills and accept credit cards, and keeps splitting until each piece is estimable and fits in one cycle.

### 4. Know your users (from Galitz)
Profile the users by:
- **Knowledge and experience:** computer literacy, education, reading level, typing skill
- **Tasks and jobs:** mandatory or discretionary use, how often it's used, how important it is, training
- **Psychological traits:** attitude, motivation, cognitive style
- **Physical traits:** age, handedness, disabilities

### 5. High-level security requirements
Remember **CIA** plus two more:

| Requirement | Meaning |
|---|---|
| **Confidentiality** | Data passed isn't visible to unauthorized people |
| **Integrity** | You can confirm the data wasn't altered in transit |
| **Authentication** | You can confirm the user's identity |
| **Authorization** | The user has permission to deal with the subject |
| **Non-repudiation** | The parties can prove an agreement existed |

The **HIPAA** example (US health law) ensures health information is used only for health purposes, and mandates confidentiality, integrity and availability safeguards.

### 6. Diagrams used for high-level requirements
- **Data Flow Diagram (DFD):** shows how data moves between processes, data stores and users. The ATM example: get the deposit, validate it, do the deposit transaction, update the account database, and print the summary.

```mermaid
flowchart LR
    U[/User/] -->|account # & deposit| V(Validate deposit)
    V -->|valid deposit| T(Do deposit transaction)
    T <-->|account data| DB[(Account database)]
    T -->|account summary| P[/Printer/]
    V -->|error| U
```

- **State-transition diagram:** shows the system's **states** and the **events** that move it between them. Transitions can carry **conditions** in square brackets.

```mermaid
stateDiagram-v2
    [*] --> SettingUp
    SettingUp --> Waiting : Player completes setup
    Waiting --> SettingQualities : Player requests qualities window
    SettingQualities --> Waiting : Player dismisses window
    Waiting --> Engaging : Player moves to area [foreign character present]
    Waiting --> Waiting : Player moves to area [no foreign character]
    Engaging --> Waiting : Engagement completes
```

- **GUI sketches:** rough screen layouts, like the DVD store's select, register customer, check-out and check-in screens.

## Part B: Detailed requirements (Chapter 12)
Detailed requirements give developers *everything* they need to design and code. They go in **Section 3 of the IEEE 830 SRS** (specific requirements).

### 7. Ways to organize detailed requirements
They can be organized by **feature, use case, GUI screen, class/object (OO), user class, system mode, stimulus or response**. The OO approach finds **candidate classes** (Encounter: `Game`, `GameCharacter`, `Area`, `EncounterCharacter`, `PlayerCharacter`, `ForeignCharacter` and so on) and writes each requirement under its class. That maps neatly to the design and code.

### 8. Principles of good screen design (Galitz)
- Be **consistent** across screens.
- **Anticipate where the user starts**, usually the top left.
- Make navigation simple: **align and group like elements**, and use borders.
- Use a **hierarchy** of importance.
- Make it pleasing to look at: balance, symmetry, simplicity, proportion.
- **Provide captions.**

**Menus:** provide a main menu, show only the relevant options, match the menu to the task structure, and **keep menu levels to a minimum**.

### 9. Detailed security requirements
They cover user identification rules, authentication, security logoff for unattended sessions, **audit trails** (type, outcome, date, time and source), password rules (length and composition), data integrity controls, a record of encryption methods, and the system's security attributes.

### 10. Completeness (Myers' triangle)
A good detailed requirement covers **every case, including the errors**. "Classify a triangle" isn't enough. It must also say what happens for equilateral, isosceles, *neither*, and invalid input.

### 11. Prioritizing detailed requirements

| Priority | Encounter example |
|---|---|
| **Essential** | Every game character has the same set of qualities. |
| **Desirable** | Each area has a set of preferred qualities. |
| **Optional** | The player's character ages with every encounter (the rate is set at setup, defaulting to 1 year per encounter). |

### 12. Tracing detailed requirements
Each detailed requirement is traced through its **requirement inspection, design, design inspection, code, code inspection, test plan and test report**. In code, you can link back to the SRS with a **javadoc hyperlink** above the method, like `engageForeignCharacter()`, so the method's purpose isn't repeated in the code.

### 13. Agile and detailed requirements
In Agile, **unit tests and in-code comments act as the detailed requirements**. For example, the requirement "customers can enter a DVD name of up to 20 characters, and the app says 'Sorry, we don't stock this DVD' or 'Added to your list'" becomes tests like "Gone With The Wind should be present" and "War and Peace should be absent". Agile and non-Agile methods can be **combined**, with an SRS for the big picture and tests for the details.
