# Lesson 9: APIs, Frameworks and Design Patterns

> There are no separate slides for this in Moodle. It's on the exam topic list and in sample Q8. These notes use standard definitions plus the Rental framework from Ch 15. Design patterns answer sample Q5b.

## 1. API (Application Programming Interface)
An API is a **defined set of operations, or a contract, that a component exposes so other software can use it without knowing how it works inside**.
- Restaurant analogy: you order from the menu (the API), and the kitchen (the implementation) stays hidden. This is information hiding and low coupling.
- Types: library or class APIs (`ArrayList.add()`, `math.sqrt()`), web or REST APIs over HTTP (GET, POST, PUT, DELETE, returning JSON), and OS APIs.

```mermaid
sequenceDiagram
    participant App as Weather App
    participant API as OpenWeather API
    participant DB as Weather Servers
    App->>API: GET /weather?city=Halifax
    API->>DB: look up data
    DB-->>API: raw data
    API-->>App: JSON {temp: -2, sky: "snow"}
```

**Q8a example:** the ChatGPT or Stripe API. The app sends an HTTP request and gets JSON back. Both sides only agree on that format, so either side can change internally without breaking the other.

## 2. Framework vs library (Q8b)
| | Library | Framework |
|---|---|---|
| Who's in control | **You call it** | **It calls your code** |
| Role | A toolbox of functions | A skeleton you fill in |
| Examples | NumPy, `java.util`, jQuery | Django, Spring, React, JUnit/PyUnit |

This is **inversion of control**, the Hollywood principle: "Don't call us, we'll call you."
- With Django, Django calls your view function when a URL is requested. With NumPy, you decide when to call `np.mean()`.

```mermaid
flowchart LR
    subgraph Library
        Y1[Your code] -->|calls| L[math.sqrt]
    end
    subgraph Framework
        F[Django] -->|calls| Y2[Your view function]
    end
```

**From Ch 15:** in the Rental framework, `RentalItem`, `Rental` and `RentalCustomer` form the architecture, and `DVD` extends `RentalItem`. This is reuse at the architecture level.

## 3. Design patterns (reuse type 4)
- **Singleton:** exactly one instance, like one `LibraryDatabase` connection.
- **Facade:** one simple interface over a complex subsystem, like `LibraryFacade.checkoutBook()` hiding Book, Member and Loan. This gives low coupling.
- **Observer:** objects are notified of changes, like members being notified when a reserved book is returned.
- **MVC:** separates data, UI and logic. This gives high cohesion and modularity.

## Quiz with model answers (Nish scored 3.5/5)
1. **API:** a defined set of operations that a component exposes so others can use it without knowing its internals.
2. **Example:** the ChatGPT API. You send a prompt over HTTP and get JSON back, and the agreed format lets both sides communicate and change independently.
3. **Framework vs library:** you call a library, while a framework calls your code. This is inversion of control.
4. **Examples:** Django is a framework and NumPy is a library.
5. **Two patterns for a library system:** Facade gives low coupling, and Singleton gives one database connection. Observer and MVC are also good answers.
