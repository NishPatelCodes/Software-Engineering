# Lesson 10: Software Testing (Ch 25) and the PyUnit Case Study

## 1. What testing is
- Testing is a **validation** process. Its purpose is to **detect as many defects as possible, focusing on severity**.
- **Testing reveals defects but cannot prove they're absent.**
- **Test early** to catch defects near where they were introduced, when they're cheap to fix. **Test often** by re-testing after every change.
- Agile builds in continuous testing. The goal is to **grow without erasure**, so existing tests keep applying as new code is added.

## 2. Black box vs white box (sample Q9)
| | Black box | White box |
|---|---|---|
| Based on | Requirements only | Design and code (internals) |
| Knows the code? | No | Yes |
| Example | Login: valid or wrong password gives the right result | Tests that run every if/else branch in `login()` |
| Strength | User's view; catches missing features | Finds hidden paths and dead code; measures coverage |
| Limitation | Can miss internal paths | Can't spot missing requirements; needs code knowledge |

- **Combining them:** coverage from both requirements and code catches more defects. The cost is more time, and white-box tests must be updated when the code changes.
- **Black and white box are about knowledge of internals, not size.** Either can be used at any level. In practice, white box is most common at the unit level and black box at the system level.

## 3. Levels of testing (sample Q4)
```mermaid
flowchart LR
    U[Unit<br/>one method or class] --> I[Integration<br/>units working together] --> S[System<br/>the whole app vs requirements]
    R[Regression<br/>re-run old tests after any change] -.-> U & I & S
```
- **Unit:** an individual method or class in isolation, like `calculateFine(daysLate)`.
- **Integration:** combined units working together, like checking out a book marking it unavailable.
- **System:** the whole integrated app against its requirements, including usability and performance. The slides call this post-unit testing.
- **Regression:** re-testing after a change to confirm no new defects appeared. Slide example: adding features to the DVD rental software might break due-date handling.

## 4. Unit testing details
- A unit is a small function, method or class.
- Defects missed at the unit level multiply in cost later.
- **Challenges:** edge cases, complete coverage, repeatability, automation.
- **Best practices:** TDD, isolated tests (use mocks, not real databases or APIs), coverage focused on critical paths, running tests often.
- **Test input sources:** domain-specific data examples and historical outputs from earlier versions.
- **Metrics:** defect count, defect types, testing time. They help assess the app's state and forecast completion.
- **Documentation:** record procedures, inputs and results for reuse.

## 5. PyUnit (the `unittest` module)
- Built into Python, inspired by JUnit, part of the xUnit family. It's a framework, so it calls your `test_` methods.
- Key features: **isolated, repeatable, automatable**.
- **Steps (I-C-T-R):** Import `unittest`, create a Class inheriting from `unittest.TestCase`, write Test methods starting with `test_`, Run them with `unittest.main()`.

```python
import unittest
from library import calculate_fine

class TestFine(unittest.TestCase):
    def setUp(self):            # fixture: runs before EACH test
        self.rate = 0.25

    def test_no_fine_on_time(self):
        self.assertEqual(calculate_fine(0, self.rate), 0)

    def test_fine_three_days(self):
        self.assertEqual(calculate_fine(3, self.rate), 0.75)

    def test_negative_days_raises(self):     # edge case
        with self.assertRaises(ValueError):
            calculate_fine(-1, self.rate)

if __name__ == "__main__":
    unittest.main()
```
- **Assertions:** `assertEqual`, `assertTrue`, `assertRaises`.
- **Fixtures:** `setUp()` and `tearDown()` run around **each** test; `setUpClass()` and `tearDownClass()` run **once** per class.
- **Skipping:** `@unittest.skip`, `@unittest.skipIf`.
- **Running:** `python -m unittest`, with automatic test discovery.
- **Git:** stores and shares code in repos. `git clone <url>` downloads a copy.

## Quiz with model answers (Nish scored 3.75/6)
1. **No.** Testing reveals defects but can't prove they're absent.
2. **Black box** uses requirements only, like testing the login page through the UI. **White box** uses the code, like writing tests that cover every if/else branch of `login()`.
3. **Regression testing** means re-running tests after a change to confirm nothing broke, as in the DVD due-date example.
4. **Unit** tests one class or method, **integration** tests units together, and **system** tests the whole app against its requirements.
5. **The 4 steps:** `import unittest`, a class inheriting from `unittest.TestCase`, methods starting with `test_`, and `unittest.main()`. It's unittest, not pytest.
6. **`setUp()`** runs before each test. **`setUpClass()`** runs once before all tests in the class.
