# Lesson 7: UML, the Unified Modeling Language (Chapter 16)

UML is the standard picture language for designs. The exam topics are **class relationships, state transition diagrams, and sequence diagrams** (plus sample Q12: sequence vs class diagrams).

## 1. A class box (Canister example)
A class is drawn as a box with **three compartments**: the name, the attributes, and the operations. An optional fourth compartment holds responsibilities.

```mermaid
classDiagram
    class Canister {
        +numCanisters : int
        -numWafers : int
        -size : float
        +display()
        -getNumOpenSlots()
        +setStatus()
    }
    note for Canister "Responsibilities: describes each canister undergoing fabrication"
```
- `+` means **public (visible)**, and `-` means **private (hidden)**.
- An attribute is written `name : type`, for example `size : float`.
- An **abstract class** has its name in *italics*.
- A **package** (a group of related classes) is a folder shape, which becomes `package myPackage;` in Java. Packages can hold sub-packages, and a class can be «visible» (public) or «hidden» outside its package.

## 2. The class relationships (the big one)

```mermaid
classDiagram
    direction LR
    Person <|-- Employee : Inheritance (is-a)
    MyInterface <|.. MyClass : Realization (implements)
    Employer "1..3" -- "1..*" Employee : Association (employs)
    Company o-- Employee : Aggregation (has-a, part can live alone)
    Company *-- EmployeeDirectory : Composition (owns, part dies with whole)
    MyClass ..> MyReferencedClass : Dependence (uses)
```

| Relationship | Drawn as | Meaning | Java |
|---|---|---|---|
| **Inheritance** | solid line, **hollow triangle** at the parent | "**is-a**": the child takes on the parent's attributes and operations (an Employee *is a* Person) | `class MyDerivedClass extends MyAbstractClass` |
| **Realization** | **dashed** line, hollow triangle at the interface | the class implements an interface | `class MyClass implements MyInterface` |
| **Association** | plain solid line, optional name and arrow ("employs ▶") | a structural relationship between classes | each class has a field of the other, e.g. `Employee[] employees;` |
| **Aggregation** | **hollow diamond** at the whole | "**whole–part**": one object structurally includes another, but the part can exist alone | `class Company { Employee emp; }` |
| **Composition** | **filled diamond** at the whole | a **stronger aggregation**: the part is created and destroyed **with** the whole | `class Company { class EmployeeDirectory {…} }` |
| **Dependence** | **dashed arrow** | one class **uses** another, so changes to the depended-on class affect the dependent class | the other class is only a **parameter, return type, or local variable** |

**Multiplicity** gives the numbers at each end of a line: `1..3 Employer —employs▶— 1..* Employee`. Each employee is employed by 1 to 3 employers, and each employer employs one or more employees. `*` means many, and `1` means exactly one.

Memory trick: **the diamond is on the "whole" side.** A hollow diamond means the part *could leave* (an employee can leave a company). A filled diamond means the part is *glued in* (the directory dies with the company).

## 3. Class model vs object model
A **class model** shows the general classes and multiplicities (Employer 1..3 to 1..* Employee). An **object model** shows one particular moment, with real objects written `objectName:ClassName` and underlined, for example `ajaxCorp:Employer` linked to `sue:Employee` and `joe:Employee`.

The **Customer Mail Application** example: `CustomerMailApplication` has an association to the abstract class *Customer*, which has an abstract `createMail()`. `DelinquentCustomer`, `MountainCustomer` and `RegularCustomer` inherit from it and each override `createMail()`. That's inheritance plus polymorphism in one picture.

## 4. Sequence diagrams
A sequence diagram shows **objects exchanging messages over time** for **one use case**. Objects run across the top, and time runs **down**.

```mermaid
sequenceDiagram
    actor Clerk
    participant MS as :MainScreen
    participant BCR as :BarCodeReader
    participant CO as :Checkout
    participant ACC as :Account
    Clerk->>MS: doCheckout()
    MS->>BCR: 1. read()
    BCR->>CO: 2.1 initiate()
    CO->>CO: 2.2 create()
    CO->>MS: 2.3 show()
    Clerk->>CO: 3. setDuration()
    CO->>ACC: 4. store()
    ACC->>MS: 5. print()
```
*(This follows the slides' Check Out use case for the DVD store. The use case steps are: the user swipes the bar code, the app prompts for the rental duration, the user enters the duration, the app stores the record, and the app prints the customer's account status.)*

**Building a sequence diagram, steps 1–9:**
1. Identify the **use case** it comes from.
2. Identify who **initiates** it, the user or an object.
3. If it's an object, draw a rectangle at the top left in `object:Class` notation.
4. Draw an elongated rectangle (the **activation bar**) beneath it to show the operation executing.
5. Draw an arrow pointing right from it.
6. Identify which object handles that operation.
7. Label the arrow with the **name of the operation**.
8. Show the receiving object's process beginning with a new activation bar.
9. Continue with each new statement of the use case.

Each object has a dashed vertical **lifeline**. Sequence diagrams can also show **concurrency**, like `EncounterGame` creating and moving `mainPlayerCharacter` and the foreign character `freddie` at the same time.

## 5. State-transition diagrams (OnlineShopper example)
A state-transition diagram shows the **states** an object can be in and the **events** (with optional **[conditions]**) that move it between states. A filled circle is the start, and a bullseye is the end. A **superstate** (the large rounded box, *CheckingOut*) groups states inside it.

```mermaid
stateDiagram-v2
    [*] --> Browsing
    Browsing --> ItemsChosen : select item
    ItemsChosen --> ItemsChosen : select item
    ItemsChosen --> Browsing : put back last item
    ItemsChosen --> CheckingOut : hit checkout button
    state CheckingOut {
        [*] --> Incomplete
        Incomplete --> CreditUnderValidation : hit submit [credit card data complete]
        Incomplete --> Incomplete : hit submit [credit card data incomplete]
        CreditUnderValidation --> CreditDenied : denial received
        CreditUnderValidation --> Complete : validation received
        CreditDenied --> Incomplete : hit OK
        Complete --> [*]
    }
    CheckingOut --> [*] : hit Quit
```

## 6. Exam answer for sample Q12: sequence vs class diagrams

| | Class diagram | Sequence diagram |
|---|---|---|
| View | **Static** structure | **Dynamic** behaviour |
| Shows | Classes, attributes, operations, relationships, multiplicity | Objects sending messages **in time order** |
| Scope | The whole system, at all times | **One use case** or scenario |
| Answers | "What exists and how is it connected?" | "Who calls whom, and in what order?" |

The purpose of a sequence diagram is to show how objects collaborate to carry out a use case, which helps you find the operations each class needs. A class diagram shows *what* the classes are, and a sequence diagram shows *how they interact over time*.

## UML quiz with model answers (Nish scored 3.75/6)
1. **Relationships:** Car and Engine is composition (filled diamond at Car, solid line). Library and Book is aggregation (hollow diamond at Library). Student and Person is inheritance (hollow triangle at Person). Printer and Document is dependence (dashed arrow from Printer to Document). Shapes give the relationship type; numbers give the multiplicity.
2. **+** is public, **−** is private, and **#** is protected.
3. **`1..*`** means one or more.
4. **Time runs top to bottom** in a sequence diagram, and one diagram usually shows one use case.
5. **`[condition]` is a guard:** the message is sent only if the condition is true, for example `[balance >= amount] dispenseCash()`.
6. **A class diagram** is the static structure of the whole system. **A sequence diagram** is the dynamic behaviour of one use case, showing messages over time.

**Multiplicity exercise:** Course with 10 to 40 Students, and a Student takes 0 or more Courses. Write `10..40` next to Student and `0..*` next to Course.
