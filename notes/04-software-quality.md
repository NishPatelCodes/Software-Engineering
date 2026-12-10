# Lesson 4: Software Quality (Chapter 2)

## 1. What "quality" means
The slides define it in one sentence worth memorizing: *the more closely a software product meets its specified requirements, and those requirements meet the wants and needs of its customers, the higher its quality.* There are two halves to it. The product has to match the requirements, and the requirements have to match what the customer actually needs. Requirements can be **explicit** (written down) or **implicit** (expected but never stated, like "don't crash").

## 2. Defects
Software *will* contain defects. A **defect** is a deviation from a requirement. Quality is about how severe defects are and how many there are.

## 3. The two quality goals
1. Remove as many defects as reasonably possible **before the project is completed**.
2. Remove them as **early** in development as possible, because the cost to repair a defect goes up the later it's found.

```mermaid
xychart-beta
    title "Defect repair cost rises the later it's found"
    x-axis [Requirements, Design, Implementation, Test, Maintenance]
    y-axis "Relative cost" 0 --> 100
    bar [2, 5, 10, 25, 100]
```
*(The bar heights only show the shape of the curve. They aren't real numbers from the slides.)* The slide's moral of the story: **finding defects early is easier and saves $$$.**

## 4. Quality runs through the whole lifecycle
In the slide's diagram, "Quality and Metrics" sits in the middle and touches every phase.

```mermaid
flowchart LR
    Q(("Quality &<br/>Metrics"))
    P[Planning] --- Q
    R[Requirements analysis] --- Q
    D[Design] --- Q
    I[Implementation &<br/>unit testing] --- Q
    T[Integration &<br/>system testing] --- Q
    M[Maintenance] --- Q
```

## 5. Verification vs Validation (V&V)
This is the most examinable part.

| | Verification | Validation |
|---|---|---|
| Definition | Ensuring each artifact is built **in accordance with its specifications** | Checking that each **completed** artifact satisfies its specifications |
| Key question | "Are we building the product **right**?" | "Are we building the **right product**?" |
| Mostly done by | **Inspections and reviews** | **Testing** |
| When | On partially completed work | On completed artifacts |

```mermaid
flowchart LR
    A["Artifact under<br/>construction"] -->|creation| B["Partially completed<br/>artifact"]
    B -->|verification<br/>reviews, inspections| C["Completed<br/>artifact"]
    C -->|validation<br/>testing| D(("Meets the<br/>specs?"))
```
Memory trick: **V**erification is about the process being done ri**ght**, and v**A**lidation is about whether the product is **A**ctually what's wanted.

## 6. Quality documentation (two IEEE standards)
- **SQAP**, the Software Quality Assurance Plan (IEEE Std 730-2002), covers the *overall approach* to quality.
- **SVVP**, the Software Verification and Validation Plan (IEEE Std 1012-2004), covers the *V&V practices*.

## 7. Metrics
Metrics are numerical measures that quantify how much software or a process has a certain attribute, for example **defects per KLOC** (defects per thousand lines of code) or **average module size**. They're collected and analyzed throughout the project.

They're used to:
- measure the quality level
- estimate schedules
- track schedule progress
- measure size and complexity
- determine cost
- improve the process

The four **quality metrics** on the slides are:
- **Defect density** (for example, defects/KLOC)
- **Mean time to failure (MTTF)**, the average time the software runs before it fails
- **Customer problems**
- **Customer satisfaction**

## 8. For sample Q7 (QA vs testing)
This part goes slightly beyond the slides, but the question needs it. **Quality Assurance** is *process-focused* and *preventive*. It runs through the whole lifecycle to stop defects from being made, using things like the SQAP, standards, reviews and inspections. **Testing** is *product-focused* and *detective*. It runs the software to find defects that already exist, so it's one *part* of QA. A good practice example is **peer review or code inspection**: teammates read the code or design before it's merged, which catches defects early, when they're cheapest to fix (goal 2), and so improves reliability.

## Quiz model answers (6/6)
1. **Software quality:** The more closely the software meets its specified requirements, and those requirements meet the customer's wants and needs, the higher its quality. Quality is a degree, not a single check.
2. **Defect:** A deviation from a requirement. Quality depends on how severe the defects are and how many there are.
3. **Design review = verification** ("are we building the product right?", done mostly by inspections and reviews). **Customer running the finished app = validation** ("are we building the right product?", done mostly by testing).
4. **Find defects early:** The cost to repair a defect increases the later it's discovered. Finding defects early is easier and saves money.
5. **Quality metrics:** Defect density is measured as defects/KLOC, the number of defects per thousand lines of code. Mean Time To Failure (MTTF) is the average time the software runs before it fails. The other two are customer problems and customer satisfaction.
6. **QA vs testing:** QA is process-focused and preventive. It stops defects from being made across the whole lifecycle, using reviews, inspections and standards. Testing is product-focused and detective. It runs the software to find defects that already exist, so testing is one part of QA.
