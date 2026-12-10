# Lesson 8: Principles of Software Design (Ch 15)

## 1. The 11 goals of software design
| Goal | Meaning |
|---|---|
| **Sufficiency** | Handles the requirements |
| **Understandability** | Can be understood by the intended audience |
| **Modularity** | Divided into well-defined parts |
| **Cohesion** | Like-minded elements grouped together |
| **Coupling** | Dependence between elements is kept low |
| **Robustness** | Can deal with a wide variety of input |
| **Flexibility** | Can easily be changed when requirements change |
| **Reusability** | Parts can be used in other applications |
| **Information hiding** | Module internals are hidden from other modules |
| **Efficiency** | Runs within acceptable time and space limits |
| **Reliability** | Runs with an acceptable failure rate |

Memory trick: *Sad Unicorns Make Cute Cookies, Really Fluffy Rainbow Ice-cream Every Raining day.*
The three "safety" goals that are easy to forget: Robustness, Information hiding, Reliability.

## 2. Cohesion and coupling: we want high cohesion and low coupling
- **Cohesion** is the degree to which the elements *inside one module* belong together, serving one clear purpose. Higher is better.
- **Coupling** is how much modules *depend on each other* when they interact. Lower is better.
- Bridge analogy from the slides: solid components that touch only at a few points are good. A truss, where everything is tied to everything, has high coupling.
- Kitchen analogy: a cutlery drawer has high cohesion; a junk drawer has low cohesion.
- "Discrete, well-defined modules" describes **modularity**, which is a separate goal.

```mermaid
flowchart LR
    subgraph M1[Member module]
        a1[addMember] --- a2[findMember]
    end
    subgraph B1[Book module]
        b1[addBook] --- b2[searchBook]
    end
    subgraph L1[Loan module]
        l1[checkout] --- l2[returnBook]
    end
    L1 -->|getBook id| B1
    L1 -->|getMember id| M1
```

### Library system example (sample Q11)
- **High cohesion:** a `Book` class holds only book data and behaviour, like title, ISBN, author and `isAvailable()`. It doesn't send emails or calculate fines.
- **Low coupling:** `Loan` uses `Book` only through a public method like `book.isAvailable()` and never touches its private fields. If Book changes how it stores data, Loan doesn't break.
- **Bad design:** one `LibraryManager` class that handles books, members, fines and emails has low cohesion. Classes that read each other's fields directly have high coupling.
- **Why it matters:** the system is easier to understand, test, change and reuse, and changes don't spread.

## 3. Two aspects of flexibility
- More or less of what's already there, like handling more kinds of accounts without changing the design.
- New kinds of functionality, like adding withdraw next to deposit.

## 4. The 4 types of reuse
1. **Object code**, like DLLs shared by a word processor and a spreadsheet
2. **Classes** in source code form, like a `Customer` class used by several apps. This is why we write generic code.
3. **Assemblies of related classes**, like the `java.awt` package
4. **Patterns** of class assemblies, which are design patterns

## 5. The four models of the target application
| Model | Says... | Encounter example |
|---|---|---|
| Use-case | "Do this..." | Engage foreign character |
| Class | "...with objects of these classes" | The Engagement classes |
| Data flow | "...in this way" | Character scores flow |
| State | "...reacting to these events" | The game's states |

- Use cases are elaborated by scenarios and sequence diagrams.
- A class model consists of packages, which contain classes, which have methods.
- A data flow model has processing elements, data types and data stores.
- A state model decomposes into states, substates and transitions.

## 6. Frameworks (Rental example)
- **Framework classes** like `RentalItem`, `Rental` and `RentalCustomer` make up the **architecture**.
- **Design classes** make up the **detailed design**.
- **Domain classes** like `DVD` (extends `RentalItem`) come from the problem itself.

## 7. Design comparison
Score each candidate **0 to 2 on all 11 goals**, add the scores up, and the highest total wins. In the slides: Al Pruitt's scored 6, Parallel Communicating Processes 8, Event Systems 13, and **Layered won with 18**.

## C.R.A.P. (UI and visual design)
- **Contrast:** different things look different.
- **Repetition:** consistent styles.
- **Alignment:** everything lines up.
- **Proximity:** related items are grouped.

## Quiz with model answers (Nish scored 4.2/6)
1. **The 11 goals:** see the table. Nish missed Robustness, Information hiding and Reliability.
2. **Cohesion** is how much the elements inside a module belong together (want high). **Coupling** is dependence between modules (want low).
3. **Cohesion:** Book holds title, ISBN, author and `isAvailable()`. **Low coupling:** Loan uses only `book.isAvailable()`, never Book's private fields.
4. **Reuse types:** object code, classes, assemblies of related classes, patterns.
5. **The state model** says "...reacting to these events."
6. **Comparing designs:** score each candidate 0 to 2 per goal, total the scores, and the highest wins.
