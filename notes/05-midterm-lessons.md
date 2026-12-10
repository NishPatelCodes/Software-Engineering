# Sample Midterm (F2026) with Answers

COMP 2663 FA01 Software Engineering 1  - Sample Midterm  
This midterm is to be completed by each student individually, without assistance of notes or electronic devices.  This is not a group exercise.

## Section I - Multiple Choice (1 point, each) – Choose the best answer for each.

1. Which of the following is NOT a software development lifecycle model?  
A) Waterfall  
B) Spiral  
C) Agile  
D) None of the above  
E) All of the above

**Answer:** **D) None of the above**
Waterfall and Spiral are both lifecycle models from the Software Process slides, and Agile is a family of lifecycle processes too. Since A, B and C are all lifecycle models, none of them is "not" one, so the answer is D. E would mean that none of them is a lifecycle model, which is wrong.

2. What is a key advantage of using a Waterfall model?  
A) More control over team members  
B) Limited expectation of changing requirements  
C) Development is completed faster regardless of quality  
D) Testing is unnecessary  
E) All of the above

**Answer:** **B) Limited expectation of changing requirements**
Waterfall runs each phase once, in order, so it works best when the requirements are well understood and not expected to change much. That's why the slides list "requirements must be known up front" as a disadvantage. A, C and D aren't real advantages of Waterfall: it doesn't give more control over people, it isn't faster at the cost of quality, and testing is always needed. So E can't be right either.

3. Which of the following is a core principle of Agile development?  
A) Comprehensive documentation over working software  
B) Customer collaboration over contract negotiation  
C) Strict adherence to processes over team interactions  
D) Stakeholders make negotiations more complex but complete  
E) None of the above

**Answer:** **B) Customer collaboration over contract negotiation**
This is one of the four Agile Manifesto values, word for word. A and C flip two other values around: the Manifesto puts *working software* over comprehensive documentation and *individuals and interactions* over processes and tools.

4. Which of the following is a commonly used risk management technique in software engineering?  
A) Continuous Support Factoring  
B) Database Consolidation  
C) Risk Associative Programming  
D) Prototype Development  
E) None of the above

**Answer:** **D) Prototype Development**
The Spiral model resolves risks "using analysis, emulation, benchmarks, models and prototypes," and the slides describe prototyping itself as risk-driven. A, B and C are made-up terms, so E is wrong too.

5. Which of the following statements best describes the importance of documentation in the Software Development Life Cycle (SDLC)?  
A) Documentation is optional and only necessary for large projects.  
B) Documentation helps ensure that project requirements are clearly defined and understood by all stakeholders.  
C) Documentation is primarily for marketing purposes and does not affect development.  
D) Documentation is only important during the testing phase.  
E) Documentation slows down the development process and should be minimized.

**Answer:** **B) Documentation helps ensure that project requirements are clearly defined and understood by all stakeholders.**
The requirements slides say we write requirements down to complete our understanding and to create a contract between developer and customer. That makes B the best statement. Documentation isn't optional, it isn't just for marketing or testing, and good documentation supports development rather than only slowing it down.

## Section II -  Short Answer (3 points, each)

1. Describe a scenario where an Agile model is more appropriate than a spiral methodology.

**Answer:**
A small or medium-sized project where **the requirements are unclear or keep changing and the customer wants to review progress often**. For example, a small business wants a food-ordering app, but the owner isn't sure which features are needed and wants to see and give feedback on working versions regularly. Agile fits because:
- It welcomes changing requirements, even late in development.
- It delivers working software every 1–6 weeks, so the customer can steer the product.
- The customer works closely with the team, which clears up misunderstandings early.

Spiral would be overkill here. It's **risk-driven**: every loop adds formal risk analysis, which needs risk-analysis experts and adds cost. It suits large, high-risk projects. When the main uncertainty is *what the customer wants*, frequent Agile deliveries handle it better than heavy risk analysis.

2. What are the main phases of the Software Development Life Cycle (SDLC)? List them in order and provide a short explanation of each.

**Answer:**
The main phases, in order:
1. **Planning:** decide whether the project is worth doing, and set the scope, budget, schedule and resources. It starts with *inception*, when the product idea is conceived and defined. Deliverable: project plan.
2. **Requirements:** find out what the users want and need (the "what?"). Deliverable: Software Requirements Specification (SRS).
3. **Design:** decide *how* the system will meet the requirements, including its architecture, classes and data. Deliverable: design document and UML diagrams.
4. **Implementation:** write the code. Deliverable: working source code.
5. **Testing:** run the software with test data to check it meets the requirements. Deliverable: test cases and test results.
6. **Deployment:** release the system to its users. Deliverable: released system and user documentation.
7. **Maintenance:** fix defects and add features after release. Deliverable: patches and updates.

The phases connect because each one produces what the next one uses. For example, the SRS from requirements is what the designers design against and what the testers later test against.

3. What happens during the planning phase of the SDLC, and why is it important for the long-term success of a software application?

**Answer:**
In the planning phase, the team decides **whether the project is feasible and worth doing**. It defines the scope and produces a **project plan** covering the schedule, the resources (people and tools), the cost estimates and the major risks. It often starts with inception, when the product idea is conceived and defined.

It's important for long-term success because:
- It sets a realistic schedule and budget, so the project is less likely to run late or over budget.
- It identifies risks and resource needs early, when they're cheapest to deal with.
- It gives every later phase (requirements, design, implementation, testing) a clear scope and a baseline to measure progress against.
- Mistakes made in planning spread into every later phase, so good planning avoids expensive rework.

## Section III – Scenario Completion (5 points, each)

1. Imagine you're designing a system for a banking app. What are the differences between using an iterative vs. incremental development process?

**Answer:**
**Iterative** means repeating the waterfall phases (requirements, design, implementation, testing), in whole or in part, so each pass **refines** the requirements, design and implementation. **Incremental** means each iteration produces **operational code that supports a subset** of the final product's features. The two are usually combined, and they don't conflict.

**For the banking app:**
- **Iterative:** the team might build a first version of the login and account-balance features, show it to customers and security reviewers, and then go back and refine it. For example, it could improve the login security, fix confusing screens or correct the balance rules. The focus is on making the existing parts better with each cycle.
- **Incremental:** the team delivers the app piece by piece. Increment 1 delivers login and viewing balances, increment 2 adds transferring money between accounts, and increment 3 adds paying bills. Each increment is working software with more features than the last.

In practice, the team would do both. Each cycle adds a new banking feature (incremental) *and* refines earlier features based on feedback and testing (iterative), until the full app is released.

2. What is the difference between software validation and verification? Provide an example of each.

**Answer:**
| | **Verification** | **Validation** |
|---|---|---|
| Definition | Making sure each artifact is built **in accordance with its specifications** | Checking that each **completed** artifact **satisfies its specifications** and meets the stakeholders' needs |
| Key question | "Are we building the product **right**?" | "Are we building the **right product**?" |
| Main techniques | Reviews and inspections | Testing |
| When | On partially completed work | On completed artifacts |

**Example of verification:** a team reviews the design document for a banking app's money-transfer feature and checks it against the SRS, to make sure every specified rule (such as "a transfer can't exceed the balance") is covered before any code is written.

**Example of validation:** after the transfer feature is built, testers run it with real test data, such as transferring $50 from an account with $20, to confirm the system behaves as the customer needs. Stakeholders can also review the finished feature to confirm it's what they wanted.

3. You are tasked with gathering requirements for a new online shopping site. You have identified the following stakeholders: customers, shop staff, and shipping personnel. Which of these stakeholders is likely to provide the most valuable input during the requirements gathering phase, and why?

**Answer:**
**Customers** are likely to give the most valuable input. They're the main users of the online shopping site, and the site exists to serve them. Their wants and needs decide what the site must do, and quality depends on how well the requirements match the customer's wants and needs (Lesson 4). Customers can explain how they browse, search, compare, pay and track orders, which shapes the core features.

**Shop staff** and **shipping personnel** still matter. They know the back-end work, like managing inventory, processing orders and arranging deliveries, so they help with operational and fulfilment requirements. But those requirements support the customer experience, so the customers' input is the most valuable.

## Section IV – True / False (1 point, each)

1. The Spiral model incorporates iterative development but not risk analysis into its process.

**Answer:** **False.** Spiral is iterative, *and* it's **risk-driven**. Every loop has a step to identify risks and a step to resolve them using analysis, prototypes and models. Risk analysis is the defining feature of Spiral.

2. All requirements must be known up front and cannot change after the initial requirements gathering regardless of the development process.

**Answer:** **False.** Only Waterfall needs the requirements known up front. Iterative, incremental and Agile processes expect requirements to change and refine them over time. Agile even welcomes changing requirements late in development.

3. In Agile, a partial product is delivered incrementally.

**Answer:** **True.** Agile delivers working software frequently, in short cycles of about 1–6 weeks. Each delivery is a partial product with more features, which is incremental delivery.

4. A software coding bug can cause a software defect but defects are not necessarily due to any specific coding bug.

**Answer:** **True.** A coding bug is one source of defects, but defects can also come from mistakes in the requirements or the design. For example, a requirement might be missing or misunderstood, or the design might be wrong. So not every defect is caused by a coding bug.

5. An incremental development process delivers the entire system only after all features have been completed.

**Answer:** **False.** Incremental development delivers **working subsets along the way**. Each iteration produces operational code with some of the final features, so users get usable pieces before everything is finished.

6. In the Waterfall model, changes to requirements after the testing phase can be easily accommodated.

**Answer:** **False.** In Waterfall, going back to change earlier phases is costly and hard. The slides list "major problems aren't discovered until late in the process" as a disadvantage, and a change after testing would mean redoing the requirements, design and implementation.

7. In software development, scalability refers to the ability of the system to handle a larger number of software defects.

**Answer:** **False.** Scalability is the ability of a system to handle **growth**, such as more users, more transactions or more data, without losing performance. It has nothing to do with the number of defects.

8. A software prototype is a minimally functional version of the final system.

**Answer:** **False.** A prototype is a partial, minimal model built to explore requirements or reduce risk, for example a GUI mock-up. It doesn't have to be a working, functional version of the final system.

9. The “Three P’s” of software engineering has Product as the most important item.

**Answer:** **False.** The slides list **4 P's**: People, Product, Project and Process. The most important one is **People**, not Product. Alan Davis's principle, from Chapter 1, is "People are the Key to Success".

10. Iterative and incremental processes are not mutually compatible.

**Answer:** **False.** Iterative and incremental processes work well together and are usually combined. Each iteration refines the earlier work (iterative) and delivers a working subset with more features (incremental).
