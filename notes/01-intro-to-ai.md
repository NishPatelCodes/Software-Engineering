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

## Deep review: everything in Chapter 1 (for MCQs and true/false)

### 1. What AI is

AI is building systems that do tasks that normally need human intelligence, such as recognizing faces, understanding speech or making decisions. The sample exam's answer for the primary goal of AI is "perform tasks requiring human intelligence". Two safe real-world examples are facial recognition and virtual assistants like Siri.

### 2. The four views of AI (a classic MCQ)

| | Like a human (matches human performance) | Rationally (does the ideal "right thing") |
|---|---|---|
| Thinking (reasoning) | Thinking humanly: cognitive modelling | Thinking rationally: laws of thought (logic) |
| Acting (behaviour) | Acting humanly: the Turing test | Acting rationally: rational agents ✅ |

The top row is about reasoning and the bottom row about behaviour. The left column measures against humans, and the right column against an ideal standard called rationality. The textbook (and the course) advocates **acting rationally**.

### 3. Acting humanly: the Turing test

- **Alan Turing** proposed it in **1950** in "Computing Machinery and Intelligence". Trap: the 1956 Dartmouth meeting with John McCarthy is a different event.
- He replaced the vague question "Can machines think?" with "Can machines *behave* intelligently?"
- The test is the **Imitation Game**: a human judge chats by text with a hidden machine and a hidden human. If the judge can't reliably tell which is which, the machine passes.
- Turing predicted that by 2000 a machine might have a **30% chance of fooling a lay person for 5 minutes**. A lay person is an ordinary non-expert.
- The slides' criticism is that the test **can't be quantitatively evaluated**: it gives no number or score.
- Textbook extra: to pass, a machine needs NLP (natural language processing, understanding and producing human language), knowledge representation (storing what it knows), automated reasoning (drawing conclusions) and machine learning (adapting). The **total Turing test** adds computer vision (seeing) and robotics (moving objects).
- Trap: the Turing test checks **behaviour**, not whether the machine truly thinks or is conscious.

### 4. Thinking humanly: cognitive modelling

- First you have to work out how humans think, using **introspection** (watching your own thoughts) and **psychological experiments** (watching people). Textbook extra: brain imaging is a third way.
- With a precise theory of the mind, you write it as a program. If the program's **input/output AND timing** behaviour matches a human's, it's a **cognitive model**. A correct answer isn't enough; it has to get there the way a human does.

### 5. Thinking rationally: laws of thought

- This view comes from **Aristotle**, who studied what makes an argument correct, and that study is logic. The classic syllogism (a two-premise argument) is "Socrates is a man; all men are mortal; so Socrates is mortal".
- Greek schools developed forms of logic, and 19th-century logicians developed the notation. That led through maths and philosophy to modern AI.
- The slides list these problems:
  - It needs 100% knowledge.
  - Informal knowledge is hard to put into formal logic.
  - Not all intelligent behaviour comes from logical thinking.
  - Optimal solutions can take intractable time and space, meaning so much that it's practically impossible.
  - In practice, a good-enough (suboptimal) solution is often what's needed.

### 6. Acting rationally: rational agents (the course's view)

- **Rational** means doing the right thing. The right thing is whatever is *expected* to best achieve the goal, **given the available information**.
- A rational act doesn't need deep thinking. The slides' examples are the **blinking reflex** and the **falling reflex**, which are rational but involve no reasoning.
- An **agent** is anything that perceives its environment and acts on it. Abstractly it's a function **f : P\* → A**, which maps a percept history (everything sensed so far) to an action.
- We look for the agent with the best performance for a given kind of environment and task.
- Caveat: computational limits make **perfect rationality unachievable**, so you design the best program for the machine you have. Rational doesn't mean perfect or all-knowing.
- Textbook extra: rational beats the other three views because it's more general than "laws of thought" (correct logic is only one way to act well) and easier to define scientifically than "human-like". The textbook calls this the **standard model**. It also names the **value alignment problem**: making sure the goal we give a machine is really what we want.

### 7. What about the brain?

- Brains are very good at rational decisions, but not perfect.
- Brains aren't modular like software, so they're hard to reverse engineer.
- "Brains are to intelligence as wings are to flight." Planes fly without flapping like birds, so AI doesn't have to copy the brain exactly.
- The lesson learned from the brain is that **memory and simulation are key to decision making**.
- Neural networks are **loosely inspired by the human brain** (sample Q11).

### 8. Fields AI borrowed from

| Field | What it gave AI |
|---|---|
| Philosophy | Logic, methods of reasoning, foundations of learning, language, rationality |
| Mathematics | Formal representation and proofs, (un)decidability, (in)tractability, probability |
| Economics | Utility (a number for how good an outcome is) and decision theory |
| Neuroscience and psychology | How the brain physically supports thought, perception, motor control |
| Computer engineering | Fast computers |
| Control theory | Systems that maximize an objective function over time |
| Linguistics | Knowledge representation and grammar |

Here, decidable means a computer can always answer the question, and tractable means it can answer it in reasonable time.

### 9. Timeline (dates are common MCQ targets)

| Year | Event |
|---|---|
| 1943 | McCulloch and Pitts make a Boolean circuit model of the brain, the first artificial neuron (Boolean means on/off, true/false) |
| 1950 | Turing publishes "Computing Machinery and Intelligence" (the Turing test) |
| 1950s | Early programs: Samuel's checkers program and Newell and Simon's Logic Theorist |
| 1952–69 | Early enthusiasm and great expectations |
| 1956 | The Dartmouth meeting adopts the name "Artificial Intelligence" (organized by John McCarthy) |
| 1965 | Robinson's complete algorithm for logical reasoning |
| 1966–73 | AI discovers how hard computational complexity is, and neural network (perceptron) research almost dies (textbook extra: Minsky and Papert showed in 1969 that one perceptron can't learn XOR) |
| 1969–79 | Early knowledge-based systems |
| 1980–93 | Expert systems boom and bust, and AI becomes an industry |
| 1985– | Neural networks return with the backpropagation algorithm |
| 1987– | AI becomes a science, with hypotheses and empirical testing |
| 1988– | "AI = probability", which questions the role of logic |
| 1995– | Intelligent agents emerge, along with human-level AI (HLAI) and AGI |
| 2001– | Data pushes machine learning into the leading role |
| 2010– | The modern era: cloud, GPUs/TPUs, mobile, IoT, deep learning, reinforcement learning, transfer and continual learning, AGI |

**Expert systems** used **rule-based reasoning**: hand-written IF–THEN rules from human experts, like "IF fever AND rash THEN measles". The 1980s answer is A, rule-based reasoning.

### 10. Narrow AI vs AGI

- **Narrow (weak) AI** does one specific task, like a spam filter, a chess engine or face unlock. All AI today is narrow.
- **AGI (artificial general intelligence)** is a *proposed* AI with broad, human-like intelligence across any task. It doesn't exist yet. Superintelligence would go beyond human level.
- For "Which is narrow AI?", the answer is the spam filter, never AGI, a conscious robot or superintelligence.

### 11. State of the art (slide facts)

- 1991: in the Gulf War, the US used **DART** (Dynamic Analysis and Replanning Tool), an AI logistics planning and scheduling program covering up to 50,000 vehicles, cargo and people.
- 1996: AI proved the **Robbins conjecture**, a maths problem that had been unsolved for decades.
- 1997: IBM's **Deep Blue** beat world chess champion **Garry Kasparov**.
- **Proverb** solves crossword puzzles better than most humans.
- NASA's on-board autonomous planning program scheduled a spacecraft's operations.
- 2013: DeepMind's deep Q-learning (a reinforcement learning method) learned to play Atari games better than humans.
- October 2015: **AlphaGo** beat **Fan Hui**, the first time a program beat a professional Go player without handicap on a full 19×19 board.
- 2017: DeepMind's Go AI beat world champion **Ke Jie** (textbook extra: in 2016 it beat Lee Sedol).
- June 2020: **GPT-3** generated text, tables, summaries, translations and code from natural-language instructions.
- Deep learning learns in layers: edges, then curves and edge combinations, then object features, then whole objects.
- **NLP** covers speech technologies (automatic speech recognition, which turns speech into text; text-to-speech; dialog systems) and language technologies (question answering, machine translation, web search, text classification, spam filtering).
- Robotics and the future: Boston Dynamics' Spot and Atlas robots, Waymo self-driving cars, OpenAI Sora (text-to-video) and deepfakes (fake but realistic AI-made video or audio of real people).

### 12. "Can AI do it?"

- Yes: translate, write a poem, recognize objects, summarize, solve equations, detect spam, predict the next word, compose music, drive a car (with limits), draft a breakup text, draw a cat.
- No, or not genuinely: **feel genuine emotions**, **appreciate a painting**, truly empathize, make reliable moral judgments. It can imitate these but doesn't experience them.

### 13. Modern-AI topics from the sample exam

- **Not all AI uses machine learning** (sample Q16 is False). Rule-based expert systems and search algorithms like A\* are AI with no learning.
- **Generative AI** creates new content: text, images, music, code, video (ChatGPT, Sora).
- A **hallucination** is when AI produces fabricated or inaccurate information that sounds credible, like a fake citation. It spreads misinformation and leads to bad decisions. "AI can produce incorrect information" is True.
- Ethical concerns:
  - **Bias**: AI inherits unfairness from its training data. "AI can inherit biases from training data" is True.
  - **Privacy violations**: misusing personal data.
  - **Lack of transparency**: "black box" decisions that can't be explained.
  - Also: job displacement, accountability and deepfakes. The answer to "Which is an AI ethical concern?" is "All of the above".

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

## Deep review quiz with answers

**1. Which approach does the textbook advocate? A) Thinking humanly B) Thinking rationally C) Acting humanly D) Acting rationally**

D, acting rationally.

**2. The Turing test belongs to which view? A) Thinking humanly B) Acting humanly C) Thinking rationally D) Acting rationally**

B, acting humanly.

**3. A program counts as a cognitive model if it matches humans' A) final answers only B) input/output and timing behaviour C) brain structure D) emotions**

B.

**4. "Socrates is a man; all men are mortal; so Socrates is mortal" illustrates A) cognitive modelling B) the laws of thought C) the Turing test D) reinforcement learning**

B, the laws of thought (Aristotle's logic).

**5. The name "Artificial Intelligence" was adopted at A) Dartmouth, 1956 B) Turing's paper, 1950 C) MIT, 1943 D) Stanford, 1969**

A.

**6. McCulloch and Pitts (1943) made A) the first chess program B) a Boolean circuit model of the brain C) backpropagation D) the Logic Theorist**

B.

**7. Neural networks made a comeback in the mid-1980s because of A) expert systems B) backpropagation C) GPUs D) the Turing test**

B.

**8. Economics gave AI A) grammar B) utility and decision theory C) fast hardware D) perception**

B.

**9. Deep Blue beat Kasparov in A) 1991 B) 1996 C) 1997 D) 2015**

C.

**10. The slides' criticism of the Turing test is that it A) needs 100% knowledge B) can't be quantitatively evaluated C) is too easy D) needs robotics**

B.

**11. In a CNN (a deep learning model for images), the earliest layers detect A) whole objects B) edges C) object features D) labels**

B, edges.

**12. Which is NOT a problem with the laws-of-thought approach? A) It needs 100% knowledge B) Informal knowledge is hard to formalize C) It can't be quantitatively evaluated D) Optimal solutions can be intractable**

C. That's the Turing test's problem.

**13. True or false: a rational action always requires deliberate reasoning.**

False. The blinking reflex is rational with no reasoning.

**14. True or false: perfect rationality is achievable with enough engineering.**

False. Computational limits make it unachievable.

**15. True or false: the Turing test measures whether a machine is conscious.**

False. It tests behaviour only.

**16. True or false: all current AI systems are narrow AI.**

True.

**17. True or false: to be intelligent, AI must copy the human brain exactly.**

False. "Brains are to intelligence as wings are to flight."

**18. True or false: AlphaGo beating Fan Hui (2015) was the first time a program beat a Go professional without handicap on a full board.**

True.

**19. True or false: expert systems were mainly built on deep neural networks.**

False. They were rule-based.

**20. True or false: Turing predicted a 30% chance of fooling a lay person for 5 minutes by 2000.**

True.

**21. True or false: an agent maps percept histories to actions.**

True: f : P\* → A.

**22. True or false: all AI systems use machine learning.**

False.
