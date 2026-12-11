# Final Exam Sample Questions: Model Answers (Q1–Q13)

All 13 sample questions from *COMP 2663 – Final Exam Preparation (2026)*, with model answers.

---

## Q1. SDLC phases
**Question:** Describe the key phases of the Software Development Lifecycle (SDLC). For each phase, briefly explain its purpose and one primary deliverable. Provide examples to illustrate how the phases are connected.

1. **Planning (inception):** Decide whether the project is worth doing, and set its scope, budget and schedule. The deliverable is a **project plan** (SPMP). *Example:* a bank decides to build a budgeting app.
2. **Requirements analysis:** Find out *what* the customer and users need. The deliverable is the **SRS**. *Example:* "The user can add an expense with an amount and a category."
3. **Design:** Decide *how* the system will meet the requirements, covering the architecture, classes and database. The deliverable is the **design document** (SDD) with UML diagrams. *Example:* a class diagram with `Expense`, `Category` and `Account`.
4. **Implementation:** Write the code from the design. The deliverable is **working source code**. *Example:* coding the `addExpense()` method.
5. **Testing:** Check that the software meets the requirements and find defects. The deliverable is a **test plan and test report**. *Example:* test that a negative amount is rejected.
6. **Maintenance:** Fix bugs and add changes after release. The deliverable is **updates or patches** and a change log. *Example:* adding a dark mode in version 1.1.

**How they connect:** Each phase's output is the next phase's input. The SRS is what the design is based on, the design guides the code, and the testers test the code **against the SRS**. A bug found in maintenance can send you back to requirements or design.

---

## Q2. Personal finance app requirements
**Question:** A company wants to develop a mobile app for managing personal finances. (a) Identify and classify two functional requirements and two non-functional requirements for the app. (b) Why is it important to distinguish between these two types of requirements?

**(a)**
- **Functional:**
  1. The app shall let the user record income and expenses.
  2. The app shall generate a monthly spending summary by category.
- **Non-functional:**
  1. **Security:** all financial data shall be encrypted, and only the logged-in owner can view it.
  2. **Performance:** the dashboard shall load in under 2 seconds.

**(b)** Functional requirements say **what** the system does. Non-functional requirements say **how well** it does it, covering quality and constraints. The distinction matters for three reasons:
- They're tested differently. Functional ones are checked with a pass or fail feature test, and non-functional ones are measured, for example with load or security tests.
- Non-functional requirements often **drive the architecture**. Encryption, for example, shapes the whole design.
- Quality needs like speed and security don't get forgotten, because they're written down separately.

**Types of non-functional requirements (from the slides):**
1. **Quality attributes:** reliability and availability, performance, security, maintainability, portability
2. **Constraints** on the application or its development
3. **External interfaces:** hardware, other software, and communication with external agents
4. **User interfaces**

---

## Q3. Place Order sequence diagram
**Question:** Draw a UML sequence diagram for a "Place Order" feature in an e-commerce system, including the User, Web Interface, Order Service and Payment Gateway. Show the sequence of messages (requests and responses) exchanged between these components.

```mermaid
sequenceDiagram
    actor User
    participant Web as Web Interface
    participant OS as Order Service
    participant PG as Payment Gateway
    User->>Web: submitOrder(cart)
    Web->>OS: placeOrder(cart)
    OS->>PG: processPayment(amount)
    PG-->>OS: paymentResult
    alt [payment valid]
        OS-->>Web: orderConfirmed(orderId)
        Web-->>User: show confirmation & receipt
    else [payment declined]
        OS-->>Web: orderFailed()
        Web-->>User: show "payment declined"
    end
```

When you draw it by hand, keep these rules:
- Each object gets **one** lifeline, which is a dashed vertical line.
- Time runs top to bottom.
- Requests are solid arrows and returns are **dashed** arrows.
- Draw thin activation bars on a lifeline while that object is working.
- Put guards in `[ ]`.

---

## Q4. Unit, regression, integration and system testing
**Question:** Explain the difference between unit testing, regression testing, integration testing, and system testing. Provide an example for each, highlighting when and why it would be used during the development process.

- **Unit testing:** You test **one class or method on its own**. Developers do it **during coding**, usually as white box. *Why:* it catches bugs early, when they're cheapest to fix. *Example:* testing that `calculateTotal()` returns 30 for items costing 10 and 20.
- **Integration testing:** You test that **units work together** once they're combined, especially their interfaces. It happens **after unit testing**, as modules are joined. *Why:* units can each pass on their own and still fail when they talk to each other. *Example:* checking that the Order Service correctly sends the amount to the Payment Gateway and handles its reply.
- **System testing:** You test the **whole integrated system against the SRS**, usually black box, **before release**, and often a separate QA team does it. *Why:* it confirms that the complete product meets all the functional and non-functional requirements. *Example:* testing the whole online store end to end, from browsing to checkout, including load time.
- **Regression testing:** You **re-run existing tests after a change** to make sure nothing that used to work has broken. It happens **after every change or bug fix**, throughout the lifecycle and often automatically. *Why:* changes can have side effects. *Example:* after changing how DVD due dates are calculated, re-run the old rental and late-fee tests.

---

## Q5. Modularity and reusability in a library system
**Question:** A team is designing a library management system. (a) What is the significance of modularity and reusability in software design? (b) Suggest two design principles or patterns that could help achieve these goals, and explain how they apply to the library system.

**(a)**
- **Modularity** means splitting the system into separate parts, each with one job, such as Catalog, Members and Loans. The parts can be **built, tested and changed independently**, the system is easier to understand, and a change in one module doesn't ripple into the others.
- **Reusability** means designing parts so they can be **used again**, in this system or in future ones, which saves time and cost and uses already-tested code. *Example:* a `Search` module could be reused for books, DVDs and members.

**(b)**
1. **High cohesion and low coupling:**
   - **Cohesion:** each module's elements belong together for one purpose. For example, the `Catalog` module only handles book details and availability.
   - **Coupling:** modules depend on each other as little as possible. For example, `Loans` only calls `Catalog.isAvailable(bookId)` and doesn't touch Catalog's internal data, so Catalog can change without breaking Loans.
2. **Facade pattern:** A single `LibraryService` class gives the user interface one simple interface, such as `borrowBook()` and `returnBook()`, and hides the Catalog, Loans and Members subsystems behind it. That keeps the UI loosely coupled, and the subsystems stay reusable.

If you'd rather use a different pattern, **MVC** works too. It separates the Model (book data), the View (screens) and the Controller (logic), so each part can be reused or changed independently.

---

## Q6. Agile vs Waterfall
**Question:** Discuss the key differences between Agile and traditional (Waterfall) software development methodologies. (a) What are two advantages of using Agile in a rapidly changing project environment? (b) Name and explain two Agile tools or frameworks (e.g., User Stories, Scrum, Backlog), including their primary roles and activities.

Waterfall runs each phase **once, in order**: requirements, then design, code, test, release. Agile is **iterative and incremental**: it builds in short cycles of 1 to 6 weeks, and every cycle delivers working software.

| | Waterfall | Agile |
|---|---|---|
| Requirements | All fixed up front | Emerge and change, and changes are welcome even late |
| Delivery | One release at the end | Working software every 1 to 6 weeks |
| Customer | Involved mostly at the start and end | Works with the team daily |
| Documentation | Comprehensive | Only as much as needed |
| Problems found | Late, during testing | Early, in every cycle |
| Best for | Small, stable, well-understood projects | Fast-changing projects |

**(a)**
1. Agile **welcomes changing requirements**, even late in development, so the team can adapt without throwing away a big up-front plan.
2. **Working software is delivered and reviewed with the customer every cycle**, so misunderstandings and problems are caught early, which reduces risk.

**(b)**
1. **User stories:** short descriptions of a feature from the user's point of view, written as "As a [user], I want [feature] so that [benefit]." The customer writes and prioritizes them, and developers estimate them. A good story is user-perspective, discrete, estimable, testable, prioritized, and fits in one cycle.
2. **Scrum:** work is done in **sprints** of a fixed length, usually 2 to 4 weeks.
   - **Product backlog:** every feature the customer wants, prioritized by the product owner.
   - **Sprint backlog:** the features picked for this sprint.
   - **15-minute daily Scrum:** each person answers three questions. What did I do? Are there any obstacles? What will I do next?
   - **Sprint review:** the team shows the working increment to the customer.

**Examples of Agile processes:** Scrum, Extreme Programming (XP) and Crystal.
**Not Agile:** Waterfall, the spiral model and the Unified Process. The spiral model and the Unified Process are *iterative* but not Agile. The spiral model is plan-driven and risk-driven, with heavy documentation.

---

## Q7. QA vs testing
**Question:** Explain the role of Quality Assurance (QA) in software development. (a) How does QA differ from Software Testing? (b) Describe one method or practice (e.g., peer review, automated testing) that supports quality assurance and how it can improve software reliability.

**Quality Assurance (QA)** makes sure quality is built in **throughout the whole lifecycle**. It sets standards and plans, such as the **SQAP** (Software Quality Assurance Plan, IEEE 730), and checks every artifact, including requirements, design and code, so the final product meets its requirements.

**(a)** **QA is process-focused and preventive.** It works across every phase to **stop defects from being made**, through standards, reviews and inspections. **Testing is product-focused and detective.** It **runs the software to find defects that already exist**. Testing is just **one part of QA**. QA covers verification ("are we building the product right?", mostly through reviews and inspections) as well as validation ("are we building the right product?", mostly through testing).

**(b)** **Peer review, or code inspection:** before code or a design is merged, teammates read it carefully against a checklist to find defects, unclear logic and standards violations. This catches defects **early, when they're cheapest to fix**, before they reach testing or the customer. Fewer defects get into the product, which **improves reliability**. *Example:* a reviewer spots that `withdraw()` doesn't check for a negative balance.

---

## Q8. APIs and frameworks
**Question:** What is the role of APIs and frameworks in modern software development? (a) Provide an example of an API and describe how it facilitates communication between software components. (b) What is a framework, and how does it differ from a library? Explain with an example.

APIs and frameworks let developers **reuse existing, tested components** instead of building everything from scratch, which saves time and cost and makes systems more reliable and easier to maintain.

An **API (Application Programming Interface)** is a defined set of operations that a component exposes so other software can use it **without knowing how it works inside**. Think of a restaurant menu: you order from it without going into the kitchen.

**(a)** *Example:* a **weather API**. A mobile app sends the request `GET /weather?city=Halifax` to the weather service. The service returns the data as **JSON**, for example `{"temp": 3, "condition": "snow"}`, and the app displays it. The two components only agree on the request and response format. Either side can change its internals without breaking the other, which is **low coupling**.

**(b)** A **framework** is a reusable, semi-complete application structure. It provides the architecture and the overall flow of control, and you fill in your own code. The key difference is **who calls whom**, which is called **inversion of control**:
- **Your code calls a library** when it needs something. *Example:* you call `numpy.mean(data)`.
- **A framework calls your code.** "Don't call us, we'll call you." *Example:* in **Django**, you write a view function, and Django decides when to call it once a request arrives at a URL.

The Rental framework from the Ch 15 slides works the same way. The framework's `RentalItem` class sets the architecture, and your `DVD` class extends it.

---

## Q9. Black-box vs white-box testing
**Question:** Define black-box testing and white-box testing. (a) Provide an example of each testing approach in practice. (b) What are the advantages and limitations of combining these strategies in a test plan?

- **Black-box testing:** You test the software **from the outside**, using only the requirements or specification, with **no knowledge of the code inside**. You give inputs and check the outputs against what's expected.
- **White-box testing (glass-box):** You test **with knowledge of the internal code**, and design the tests to cover its statements, branches and paths.

The difference is **how much you know about the internals**, not how much of the system you test. Both can be used at any level.

**(a)**
- *Black box:* on a login screen, enter a wrong password and check that "Invalid password" appears. Then enter a correct one and check that the dashboard opens. You never look at the code.
- *White box:* `calculateFine(daysLate)` contains `if daysLate <= 0: return 0 else: return daysLate * 0.5`. You write one test for **each branch**, using `daysLate = 0` and `daysLate = 4`, so every line runs at least once.

**(b)**
- **Advantages:**
  - Black box checks that the software does what the **user and requirements** expect.
  - White box finds **hidden logic errors and untested code paths**.
  - Together they give much **better coverage**, since each one finds defects the other misses.
- **Limitations:**
  - Doing both takes **more time, effort and cost**.
  - White box needs testers who **can read the code**, and its tests may need to change whenever the code changes.
  - Even combined, testing **can't prove there are no defects**.

---

## Q10. Software metrics
**Question:** Why are software metrics important in evaluating the success of a software project? (a) Define two software metrics (e.g., defect density, code coverage) and explain their relevance. (b) How can these metrics inform decision-making during the development lifecycle?

**Metrics** are numerical measures of how much software or a process has a certain attribute, such as defects per KLOC (thousand lines of code). They matter because they turn quality and progress into **objective numbers** instead of guesses. Per the slides, they're used to:
- measure the quality level
- estimate schedules and track progress
- measure size and complexity
- determine cost
- improve the process

**(a)**
1. **Defect density:** the number of defects per thousand lines of code (**defects/KLOC**). *Relevance:* it shows how buggy a module or release is and lets you compare modules. *Example:* a module with 50 defects in 5 KLOC has a density of 10/KLOC, which marks it as a problem area.
2. **Mean Time To Failure (MTTF):** the **average time the software runs before it fails**. *Relevance:* it measures **reliability** directly. A higher MTTF means more reliable software.

Code coverage and customer satisfaction also count. The other two quality metrics on the slides are **customer problems** and **customer satisfaction**.

**(b)**
- A module with **high defect density** can be **redesigned, reviewed or tested more**.
- If **MTTF is too low**, the team can **delay the release** until reliability meets the requirement.
- Comparing metrics from past projects helps you **estimate the schedule and cost** of new ones.
- Watching defect counts during testing shows **when testing is done enough to release**.
- Trends across iterations show whether **process changes**, like adding peer reviews, are actually working.

---

## Q11. Cohesion and coupling in a library system
**Question:** Define cohesion and coupling in the context of software design. (a) Why is high cohesion and low coupling desirable in software systems? (b) Provide an example of a highly cohesive module and a loosely coupled relationship between modules in a library management system.

- **Cohesion** is how closely the elements **inside one module belong together** for a single, clear purpose. You want it **high**. Think of a cutlery drawer, not a junk drawer.
- **Coupling** is how much modules **depend on each other** when they interact. You want it **low**, like a few clean connections between modules, not a tangle of wires.

**(a)** High cohesion and low coupling make the software **easier to understand, test, debug, maintain and reuse**. Each module does one job, so it's easy to understand and reuse somewhere else. Modules depend on each other only through small interfaces, so a **change or bug in one module doesn't ripple into the others**, which makes the system easier to change. In bridge terms, a few strong, clear connections are easier to repair than lots of tangled ones.

**(b)**
- **Highly cohesive module:** a `Catalog` module that **only** manages books. It has `addBook()`, `removeBook()`, `searchByTitle()` and `isAvailable(bookId)`, plus the book's title, author, ISBN and status. It has nothing to do with fines or members.
- **Loosely coupled relationship:** the `Loans` module needs to know whether a book is available, so it **only calls `Catalog.isAvailable(bookId)`** through that public interface. It never reads Catalog's internal data or database tables. If Catalog later switches from a list to a database, **Loans doesn't need to change at all**.

---

## Q12. Sequence diagrams vs class diagrams
**Question:** What is the purpose of sequence diagrams in UML, and how do they differ from class diagrams?

**Purpose:** A sequence diagram shows **how objects interact over time** to carry out one use case or scenario. It shows the messages passed between objects and their order. You read it **top to bottom**, since time runs downward. It uses lifelines (dashed vertical lines), solid arrows for requests, dashed arrows for returns, activation bars, and `[guard]` conditions. It helps designers check that the objects can actually carry out a use case, and it shows the order of method calls.

**Difference:**

| | Sequence diagram | Class diagram |
|---|---|---|
| View | **Dynamic**, showing behaviour over time | **Static**, showing structure |
| Shows | Objects and the **messages between them, in order** | Classes, their **attributes and methods**, and **relationships** (inheritance, aggregation, composition, dependence, multiplicity) |
| Scope | One scenario or use case | The whole system's structure |
| Answers | "**How** and **when** do objects work together?" | "**What** classes exist and how are they related?" |

*Example:* a class diagram shows that `Order` has `Payment`. A sequence diagram shows `OrderService` calling `processPayment()` on the `PaymentGateway`, followed by the reply.

---

## Q13. Course registration use case diagram
**Question:** A university wants to develop an online course registration system. (a) Explain how use cases contribute to understanding and documenting system requirements. (b) Create a use case diagram for the "Register for a Course" functionality, including use case names, actors, and the relations between actors and use cases. Describe the flow of events and error conditions.

**(a)** A **use case** is a typical interaction between an **actor** (a user role or an external system) and the system that achieves a goal. Use cases help in four ways:
- They capture requirements **from the user's point of view** in plain language, so customers can understand and confirm them. These are the high-level, or C, requirements.
- They identify **who** uses the system (actors) and **what** each actor needs (goals), which sets the system's **scope**.
- Their step-by-step **flows and error conditions** uncover detailed requirements and missing cases.
- They feed later phases: they become **sequence diagrams** in design and **test cases** in testing.

**(b) Use case diagram:**

```mermaid
flowchart LR
    S(("👤 Student"))
    A(("👤 Registrar"))
    P(("👤 Payment System"))
    subgraph SYS["Course Registration System"]
        L([Log In])
        R([Register for a Course])
        C([Check Prerequisites])
        W([Join Waitlist])
        F([Pay Tuition])
        M([Manage Course Offerings])
    end
    S --- L
    S --- R
    S --- F
    F --- P
    A --- M
    R -. "«include»" .-> C
    R -. "«include»" .-> L
    W -. "«extend»" .-> R
```

When you draw it by hand:
- Draw actors as **stick figures outside** the system box, and use cases as **ovals inside** it.
- Use plain lines for the associations between actors and use cases.
- `«include»` means the step is **always** done. `«extend»` means it's **optional** and happens only under a condition, here when the course is full.

**Flow of events for Register for a Course (main success scenario):**
1. The student logs in to the system.
2. The student searches for a course and selects a section.
3. The system checks the prerequisites and any time conflicts.
4. The system checks that a seat is available.
5. The system adds the student to the course and updates the seat count.
6. The system shows a confirmation and emails it to the student.

**Error conditions (alternative flows):**
- **Invalid login:** the system shows an error and asks the student to try again.
- **Prerequisites not met:** registration is refused, with the message "Missing prerequisite: COMP 1113."
- **Course full:** the system offers to **join the waitlist** (the «extend» case).
- **Time conflict** with another registered course: the system refuses and shows the clash.
- **Registration deadline passed, or a hold on the account** (such as unpaid fees): registration is blocked and the student is told to contact the Registrar.
