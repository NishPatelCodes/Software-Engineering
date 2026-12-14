# Lesson 1: Introduction to AI (COMP 3613)

## What is AI?
AI = building systems that perform tasks normally requiring human intelligence (recognition, language, decisions). Examples: facial recognition, virtual assistants, spam filters. (Sample Q1, Q21)

## Four views of AI
|  | Human-like | Rational |
|---|---|---|
| **Thinking (reasoning)** | Thinking humanly: cognitive modelling | Thinking rationally: laws of thought / logic |
| **Acting (behaviour)** | Acting humanly: Turing Test | **Acting rationally: rational agents (textbook's view)** |

1. **Acting humanly (Turing Test).** Alan Turing, 1950, "Computing Machinery and Intelligence". He reframed "Can machines think?" as "Can machines behave intelligently?" The test is the Imitation Game. He predicted a 30% chance of fooling a lay person for 5 minutes by 2000. Problem: it can't be evaluated quantitatively.
2. **Thinking humanly (cognitive modelling).** Learn how humans think (introspection, psychological experiments), then express the theory as a program. If its I/O and timing match humans, it's a cognitive model.
3. **Thinking rationally (laws of thought).** Aristotle's logic: "Socrates is a man; all men are mortal; so Socrates is mortal." Limits: it needs 100% knowledge, informal knowledge is hard to formalize, not all intelligence is logical, and optimal solutions can be intractable.
4. **Acting rationally.** Do the right thing, i.e. maximize expected goal achievement given the available info. Reflexes (blinking) count. The textbook says AI = acting rationally.

## Rational agents
- An agent perceives and acts. Agent function: f : P* → A (percept histories → actions).
- Perfect rationality is unachievable, so design the best program for the given resources.
- "Brains are to intelligence as wings are to flight." Lesson from the brain: memory and simulation are key to decisions.

## Interdisciplinary roots
Philosophy, mathematics, economics, neuroscience/psychology, computer engineering, control theory, linguistics.

## Timeline
- 1943 McCulloch & Pitts: Boolean circuit model of the brain
- 1950 Turing's paper
- 1956 Dartmouth: "Artificial Intelligence" named
- 1966–73 Perceptron research almost dies
- 1969–79 Knowledge-based systems
- 1980–93 Expert systems boom/bust (**rule-based reasoning**)
- 1985 Neural nets return with backprop
- 1987 AI becomes a science; 1988 AI = probability
- 1995 Intelligent agents, AGI
- 2001 Data drives ML
- 2010+ Deep learning, RL, GPUs/TPUs, AGI

## State of the art
Deep Blue beats Kasparov (1997); Robbins conjecture proved (1996); DART logistics (1991 Gulf War, 50,000 vehicles/cargo/people); DeepMind Atari, deep Q-learning (2013); AlphaGo beats Fan Hui (2015) and Ke Jie (2017); GPT-3 (2020); Waymo, Boston Dynamics, Sora, deepfakes.
**NLP = Natural Language Processing:** ASR, TTS, dialog systems, QA, machine translation, web search, text classification/spam filtering.

## Beyond the slides (from the sample exam)
- **Narrow AI:** one specific task (spam filter, chess). All AI today is narrow. **AGI:** proposed broad, human-like intelligence; doesn't exist yet.
- **Generative AI:** creates new content (text, images, video).
- **Not all AI uses ML** (expert systems, search).
- **Hallucination:** fabricated or inaccurate info presented as credible. It causes misinformation and poor decisions.
- **Ethical concerns:** bias (inherited from training data), privacy (personal data misuse), lack of transparency (black box). Also job loss, deepfakes, accountability.
- Note: the sample key's Q15 answer of C is wrong. Expert systems = rule-based reasoning (A).

---

## Quiz with answers (10 marks)

**1. Who proposed the Turing Test, in what year, and what does it test? (1)**

Alan Turing, in 1950 ("Computing Machinery and Intelligence"). It tests whether a machine can *behave* intelligently: if a human judge chatting by text can't tell the machine from a person (the Imitation Game), the machine passes.

**2. Name the 4 views of AI. Which one does the textbook advocate? (2)**

Thinking humanly (cognitive modelling), acting humanly (Turing Test), thinking rationally (laws of thought / logic), and acting rationally (rational agents). The textbook advocates **acting rationally**.

**3. Write the agent function and say what P\* and A mean. (1)**

f : P\* → A. P\* is the percept history (every percept so far) and A is the action.

**4. True or false: all AI systems use machine learning. (1)**

**False.** Expert systems and search algorithms are AI with no learning.

**5. Is a chess engine narrow AI or AGI? Explain the difference. (1)**

**Narrow AI.** Narrow AI does one specific task. AGI would have broad, human-like ability across any task, and it doesn't exist yet.

**6. What were 1980s expert systems based on? (1)**

**Rule-based reasoning** (sample Q15, answer A; the answer key's "C" is wrong).

**7. What is an AI hallucination, and why is it a problem? (1)**

The AI produces made-up or wrong information presented as if it were true, like a fake citation. People trust it, so it spreads misinformation and leads to bad decisions, which is especially risky in medicine and law.

**8. Give 2 ethical concerns with a one-line explanation each. (2)**

Any two of these:
- **Bias:** a model inherits bias from its training data, for example a hiring model that favours one gender.
- **Privacy:** AI collects and uses personal data without consent, like face tracking.
- **Lack of transparency:** it's a black box, so it can't explain why it denied a loan.
- Also accepted: job loss, deepfakes, accountability.
