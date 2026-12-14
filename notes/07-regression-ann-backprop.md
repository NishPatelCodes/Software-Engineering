# Lesson 7: Regression, gradient descent and neural networks

**Slides:** "Linear Regression (Definition)", "Linear Regression and Gradient Descent", "log-regression", "ANN Introduction", "ANN_Backprop", "ANN_BP (copy)", "ANN Design and Evaluation". **Textbook:** AIMA 19.6, 21.1–21.4, 21.7.

---

## Part 1: Linear regression, gradient descent, logistic regression
*(Slides: "Linear Regression (Definition)", "Linear Regression and Gradient Descent", "log-regression". Textbook: AIMA 19.6)*

**1. Linear vs non-linear problems**

A **linear** problem is one where a straight line (or a flat plane, in more dimensions) does the job. For regression, that means the data roughly follows a line. For classification, it means a line can split class A from class B, which is called **linearly separable**. If you need a curve, the problem is **non-linear** and not linearly separable. Keep this in mind, because it's exactly why we need neural networks later (XOR is the classic case).

**2. Linear regression**

Linear regression predicts a **continuous number**, like a house price, from an attribute, like floor area. The model is

**h(x) = w₀ + w₁x**

- x is the attribute (explanatory variable), and h(x) = y is the outcome (dependent variable).
- w₁ is the **slope**: how much y goes up when x goes up by 1.
- w₀ is the **intercept**: the value of h(x) when x = 0.

Real-life example from the slides: for Berkeley houses, the best line is **price = 0.232 × area + 246** (in thousands). Each extra square foot adds about 232 dollars, and the line starts at 246k.

The training goal is to find the line that fits the training points best, so that it generalizes to unseen data with a small error on the test set.

**3. Residuals and the loss**

The **residual** for one point is **εᵢ = yᵢ − ŷᵢ**, the real value minus the predicted value. That's the vertical gap between the point and the line.

To get a single "how bad is this line" score, we square every residual and add them up (or average them). That's **squared-error loss, also called L2 loss**, and averaging it gives **MSE**:

**Loss(w) = Σᵢ (yᵢ − (w₀ + w₁xᵢ))²**

*Why square the residuals?* Three reasons: positive and negative errors can't cancel out, big errors get punished much harder, and the squared function is smooth, so you can take its derivative. The flip side is the slides' limitation: **outliers distort the line**, because one far-off point has a huge squared error and drags the line toward itself.

**4. Types of linear regression**

- **Simple** regression has one attribute: y = w₀ + w₁x.
- **Multiple** regression has many attributes: y = w₀ + w₁x₁ + w₂x₂ + … + wₙxₙ. Now it fits a **hyperplane** instead of a line. The least-squares approach needs **more examples than attributes**.
- **Ridge** regression is L2 loss plus an **L2 regularization** penalty (the sum of w²). This punishes large weights.
- **Lasso** regression is L2 loss plus an **L1 regularization** penalty (the sum of |w|).

*Why penalize big weights?* Big weights mean the model reacts wildly to tiny changes in the input, which is a sign of overfitting. The penalty keeps the model simpler. **Textbook extra:** L1 tends to push some weights to exactly 0, so lasso also does feature selection. L2 just shrinks all of them.

**5. Two ways to find w₀ and w₁**

**(a) Closed-form solution (the normal equation).** The loss is a bowl shape (**convex**, with **one global minimum**). At the bottom of the bowl the slope is zero, so you set the derivatives of the loss with respect to w₀ and w₁ to 0 and solve. This has a **unique solution**.

**Textbook extra**, the formulas for simple regression:

**w₁ = (NΣxy − ΣxΣy) / (NΣx² − (Σx)²)**

**w₀ = (Σy − w₁Σx) / N**

Tiny worked example with points (1,2), (2,4), (3,5):
- N = 3, Σx = 6, Σy = 11, Σxy = 2+8+15 = 25, Σx² = 1+4+9 = 14.
- w₁ = (3·25 − 6·11) / (3·14 − 36) = 9/6 = **1.5**
- w₀ = (11 − 1.5·6) / 3 = 2/3 ≈ **0.67**
- So the line is ŷ = 0.67 + 1.5x.

**(b) Gradient descent.** Start with random weights and keep taking small steps downhill on the loss bowl until you reach the bottom.

**6. Gradient descent in depth**

The **gradient** (partial derivative) of the loss with respect to a weight is the **slope of the loss** at that point.

- If the slope is **positive**, increasing w increases the loss, so you should decrease w.
- If the slope is **negative**, increasing w decreases the loss, so you should increase w.
- Either way you **move opposite to the slope**. That's where the minus sign comes from.

**The update rule: w_new = w_old − α × gradient**

α is the **learning rate (step size)**. It can be a fixed constant or **decay over time**.

Real-life example: you're on a foggy hill at night and want to reach the valley. You can't see the bottom, but you can feel which way the ground slopes under your feet. You take a step downhill, feel again, take another step, and repeat. α is how big your steps are.

- If α is **too big**, you overshoot the valley, bounce around, and can even diverge.
- If α is **too small**, you'll get there, but it takes forever.

```mermaid
flowchart TD
  A[1. Take the derivative of the loss for each weight] --> B[2. Pick random starting weights]
  B --> C[3. Plug the current weights into the derivatives]
  C --> D["4. Step size = learning rate × gradient"]
  D --> E["5. New weight = old weight − step size"]
  E --> F{Step tiny, or max steps reached?}
  F -- No --> C
  F -- Yes --> G[Stop: weights are near the minimum]
```

One-step worked example: model h(x) = w₁x, one data point (x = 2, y = 4), loss (w₁x − y)², start at w₁ = 1, α = 0.1.

- Gradient = 2(w₁x − y)·x = 2(2 − 4)(2) = **−8**
- w₁ = 1 − 0.1 × (−8) = **1.8**
- The gradient was negative, so w went **up**, toward the true answer of 2. ✔

For multiple regression the slides' update for each weight is

**wₖ = wₖ − α Σᵢ (h(xᵢ) − yᵢ) · xₖ⁽ⁱ⁾**

In words: the error on each example, times that example's input for weight k, summed and scaled by α. For w₀ the input is just 1.

Because the linear regression loss is convex, gradient descent **reaches the unique minimum** (given a sensible α). There are no local-minimum traps here. That changes with neural networks.

**7. Closed form vs gradient descent** (likely exam comparison)

| | Closed form | Gradient descent |
|---|---|---|
| Answer | **Exact** | **Approximate**, converging close to the optimum |
| Big datasets | Slow, because it needs a **matrix inversion** | **Efficient**, handles many features |
| Flexibility | Only linear regression with MSE | Works with **any differentiable loss** (logistic, ANNs) |

**Textbook extra:** *batch* gradient descent uses all examples for each step. *Stochastic* gradient descent (SGD) uses one random example per step, which is noisier but much faster. *Mini-batch* is in between.

**8. Limitations of linear regression**

It assumes a **linear** relationship, it only handles **numerical** data, and it's sensitive to **noisy data and outliers**.

**9. Logistic regression: classification, despite the name**

Now the outcome is a class, **y ∈ {0, 1}**, like spam or not spam. We still compute a linear score, **z = w·x = w₀ + w₁x₁ + … + wₙxₙ**, but we need to turn it into a decision.

*Option 1, a hard threshold:* output 1 if z ≥ 0, otherwise 0. The problem is that this step is **not differentiable at z = 0** (and flat everywhere else), so gradient descent has no slope to follow.

*Option 2, soften the threshold* with the **logistic (sigmoid) function**:

**σ(z) = 1 / (1 + e⁻ᶻ)**

- It's a smooth S-curve from 0 to 1, with σ(0) = 0.5, σ(large positive) close to 1, and σ(large negative) close to 0.
- For example, σ(2) = 1/(1 + e⁻²) ≈ **0.88**, and σ(−2) ≈ **0.12**.
- The output **h(x) = P(y = 1 | x)**, a probability. If h(x) = 0.7 for an email, the model says there's a 70% chance it's in class 1. Predict 1 if h ≥ 0.5, which happens exactly when z ≥ 0, so the **decision boundary is still a straight line** (w·x = 0).

"Logistic regression" means fitting the weights of this model to minimize loss on a data set.

**10. The log-loss (binary cross-entropy)**

What the loss should do:
- If y = 1 and h is close to 1, the loss should be close to 0. If y = 1 and h is close to 0, the loss should be **high**.
- The mirror image holds for y = 0.

**Loss = −log(h) if y = 1, and −log(1 − h) if y = 0**

Combined into one line: **Loss = −y·log(h) − (1 − y)·log(1 − h)**

The empirical loss is the average over all m training examples, and the goal is to find the weights that minimize it.

Numbers: if y = 1 and h = 0.9, the loss is −ln 0.9 ≈ **0.11** (small). If y = 1 and h = 0.1, the loss is −ln 0.1 ≈ **2.30** (big). Confidently wrong answers get punished hard.

*Why not just use MSE?* Because with a sigmoid inside, MSE gives a bumpy (non-convex) loss, while log-loss stays **convex**, so gradient descent works cleanly.

**11. The 7 training steps for logistic regression**

1. **Initialize** the weights randomly.
2. **Forward propagation:** compute z = w·x for each example.
3. **Apply the sigmoid** to get ŷ = σ(z).
4. **Compute the log-loss.**
5. **Compute the gradients:** **∂Loss/∂wᵢ = (ŷ − y) · xᵢ**, the error times the input. Nicely, this has the same shape as linear regression's gradient.
6. **Update the weights:** wᵢ = wᵢ − α(ŷ − y)xᵢ
7. **Repeat** for all examples. One full pass through the training set is called an **epoch**.

Notice that steps 2 to 6 are already "forward pass, loss, gradients, update". That's backpropagation in miniature, and a single sigmoid unit is basically a one-neuron neural network. That's the bridge into Part 2.

## Part 2: Artificial neural networks
*(Slides: "ANN Introduction", start of "ANN_Backprop". Textbook: AIMA 21.1)*

**1. Why copy the brain?**

The slides' contrast: at arithmetic, one brain is worth about a tenth of a pocket calculator, but at vision it's worth about 1,000 supercomputers. Computers win at remembering arbitrary details, and brains win at remembering real-world facts. Most importantly, **a computer must be programmed explicitly, while the brain learns from experience.**

The brain's advantages come from **distributed processing and representation**:
- **Parallel processing** speed
- **Fault tolerance:** losing some neurons doesn't break it
- **Graceful degradation:** damage makes it gradually worse, not suddenly dead
- **Ability to generalize**

**2. Biological neuron to artificial neuron**

| Biological part | Job | Artificial version |
|---|---|---|
| **Dendrites** | Receivers | Inputs x₁…xₙ |
| **Synapse** | Point of transmission, where strength can change | **Weights** wᵢ |
| **Soma** (cell body) | Sums the input signals | Weighted sum |
| **Axon** | Transmitter | Output |
| Fires once a **threshold** is met | | Activation function |

**Learning happens through electro-chemical changes at the synapses.** In an ANN, learning means **changing the weights**.

**3. The perceptron (one artificial neuron)**

A node produces its output in three steps:
1. **Multiply** each input by the weight of its connection.
2. **Sum** all the weighted inputs and **subtract the threshold**, which gives the total weighted input.
3. **Transform** that total into the output using the **activation function**.

**in = Σ wᵢxᵢ − threshold**, then **output = g(in)**

The threshold is usually written as a **bias** b (b = −threshold) or as a weight w₀ on a fixed input of 1. The slides' 5-step "what happens in a neuron" list says the same thing: input summation, bias added, activation, output, then propagation to the next layer. The bias **shifts** the neuron's firing point left or right.

Worked example, a perceptron for AND with w₁ = w₂ = 1, threshold 1.5, and a step activation:
- (1,1): 1 + 1 − 1.5 = 0.5 > 0, so the output is **1**
- (1,0): 1 − 1.5 < 0, so the output is **0**
- (0,0): −1.5, so the output is **0** ✔

Notice that a single perceptron with a sigmoid is exactly logistic regression from Part 1.

**4. History** (a classic "who and when" question)

- 1890, William James: a neural process of learning.
- 1943, **McCulloch and Pitts**: the first mathematical neuron model.
- 1954, Hebb and IBM: the first simulations.
- 1958, **Rosenblatt: the Perceptron.**
- 1969, **Minsky and Papert**: perceptrons have severe limitations. They can't do XOR, and the field went quiet.
- 1985–86, the comeback: **multi-layer nets trained with back-propagation** (the PDP group).

**5. Feedforward vs recurrent networks**

- **Feedforward:** connections go **one way only** (input to output). It's a **directed acyclic graph** with no loops and no memory, so the output depends only on the current input.
- **Recurrent:** outputs are fed **back into its own inputs**, so the network has **internal state or memory** (a dynamical system).

The course focuses on: continuous-valued inputs, **feedforward**, **supervised** learning, and a **global error**.

```mermaid
flowchart LR
  x1((x1)) --> h1((h1))
  x1 --> h2((h2))
  x2((x2)) --> h1
  x2 --> h2
  h1 --> o((output))
  h2 --> o
  subgraph Input layer
  x1
  x2
  end
  subgraph Hidden layer
  h1
  h2
  end
```

That's the textbook's network: 2 inputs, one hidden layer of 2 units, 1 output. Each node is called a **unit**. Unit j computes **aⱼ = gⱼ(Σᵢ wᵢ,ⱼ aᵢ)**, where wᵢ,ⱼ is the weight on the link from unit i to unit j and gⱼ is a **nonlinear activation function**. Chaining these makes the whole network one big nested function of the inputs.

**6. Hidden layers**

Hidden layers do the intermediate computations between input and output. Each layer **transforms the previous layer's representation into a new one**, and deep networks often discover **meaningful intermediate representations** on their own. Real-life example for faces: the first layer finds edges, the next finds eyes and noses, and the next finds whole faces.

**7. Activation functions** (know the formula, range and where each is used)

| Function | Formula | Range | Used for |
|---|---|---|---|
| **Sigmoid** (logistic) | 1/(1 + e⁻ˣ) | (0, 1) | **Binary classification output**, probabilities |
| **tanh** | (e²ˣ − 1)/(e²ˣ + 1) | **(−1, 1)** | Hidden layers with negative and positive values. A scaled and shifted sigmoid |
| **ReLU** | **max(0, x)** | [0, ∞) | **Hidden layers of deep nets**, large datasets, images |
| **Softplus** | log(1 + eˣ) | (0, ∞) | When output must always be **positive**. A smooth ReLU |
| **Softmax** | e^netⱼ / Σᵢ e^netᵢ | Each in (0, 1), **sum to 1** | **Multiclass output**, one node per class |
| **Linear** | x | Any number | **Regression output** |
| Gaussian | Bell curve | (0, 1] | Listed as an option in the design deck |

Softmax example: scores (2, 1, 0) give e² ≈ 7.39, e¹ ≈ 2.72, e⁰ = 1, total ≈ 11.1, so the probabilities are about **0.67, 0.24, 0.09**.

**Why have an activation function at all?** This is a classic exam question.

1. **It introduces non-linearity.** Without one, every layer is just a weighted sum, and a weighted sum of weighted sums is *still* a linear function. A 100-layer network would collapse into one straight line.
2. **It lets the network learn complex, non-linear relationships** between features.

The choice affects training speed, convergence, and what the model can learn, and it can be set as a **hyperparameter**.

**Textbook extra:** sigmoid and tanh **saturate**. At large |x| their slope is almost 0, so gradients vanish in deep networks. ReLU doesn't saturate for positive x, which is why it's preferred in hidden layers.

**8. Input encoding**

- Boolean: false becomes 0 and true becomes 1 (or −1 and +1).
- Numeric attributes are used as they are, usually after normalizing.
- **Categorical attributes with more than 2 values use one-hot encoding:** d values become d separate input bits, with only the matching bit set to 1. For marital status: single = 0,0,1; married = 0,1,0; divorced = 1,0,0.

*Why not just use 1, 2, 3?* Because that would tell the network divorced > married > single, an order that doesn't exist.

**9. Output layer: match the activation and loss to the task** (very testable)

| Task | Output activation | Loss |
|---|---|---|
| **Binary classification** | **Sigmoid** | **Binary cross-entropy** |
| **Multiclass classification** | **Softmax** | **Categorical cross-entropy** |
| **Continuous value** | **Linear** | **MSE** |

The binary cross-entropy loss is the same log-loss as in logistic regression: −y·log(h) − (1 − y)·log(1 − h).

**10. XOR: why we need hidden layers**

XOR outputs 1 if exactly one input is 1: (0,0)=0, (0,1)=1, (1,0)=1, (1,1)=0. Plot those points and the 1s sit on opposite corners, so **no single straight line can separate them. XOR is not linearly separable**, which means one perceptron can't learn it (that's the Minsky and Papert result).

The fix is **a hidden layer with two neurons whose combined results classify correctly**:
- h₁ = OR: fires if x₁ + x₂ − 0.5 > 0
- h₂ = AND: fires if x₁ + x₂ − 1.5 > 0
- output = h₁ AND NOT h₂: fires if h₁ − h₂ − 0.5 > 0

Check (1,1): h₁ = 1, h₂ = 1, so 1 − 1 − 0.5 < 0 gives **0** ✔. Check (1,0): h₁ = 1, h₂ = 0, so 0.5 > 0 gives **1** ✔.

Each hidden neuron draws one line, and the output combines the two lines into a band, which is a non-linear boundary.

The **parity** problem (output 1 if a bit string has an odd number of 1s) is XOR generalized to n bits. It's also not linearly separable and gets harder as n grows, so it needs a multi-layer ANN too.

## Part 3: Backpropagation, network design, training, overfitting
*(Slides: "ANN_Backprop", "ANN_BP (copy)", "ANN Design and Evaluation". Textbook: AIMA 21.1–21.4, 21.7)*

**1. What backpropagation is**

- It was defined in **1986** as the solution to updating weights in **multi-layer** networks, and it's **the most important ANN learning algorithm**.
- The idea is simple: **the global error at the output is propagated backward to the nodes, and each weight is changed in proportion to its contribution to that error.**
- The name comes from sending the error *back* through the network to correct all the weights.
- In textbook terms, it passes **messages back along every link, and the messages are all partial derivatives of the loss L.**

*Why is it needed?* For an output weight we can see the error directly, just like in logistic regression. But a hidden node has no target value, so how wrong was it? Backprop answers that: **blame flows backward** through the weights, using the chain rule.

Real-life example: a restaurant gets a bad review. The manager (the output) passes the blame back to the chefs, and each chef is blamed according to how much their dish contributed. Then each chef passes blame back to their suppliers, again in proportion. Everyone adjusts a little.

**2. It's gradient descent on the error surface**

Picture the error E as a landscape over weight space (w₁, w₂, …). Backprop does **gradient descent in weight space toward a minimum error**, using a step size (learning rate) α. The gradient **∂E/∂w is the rate at which the error changes as the weights change.**

The big difference from linear regression: **with hidden layers the error surface is not convex.** It has hills, valleys and plateaus, so gradient descent can get stuck in a **local minimum**.

**3. The online backprop algorithm** (from the slides)

1. Initialize the weights (small random values).
2. Present a pattern and its target output.
3. Compute the output with a **forward pass**, layer by layer.
4. Update the weights with a **backward pass**: **Δwᵢⱼ = α · δⱼ · aᵢ**
5. Repeat steps 2–4 until the error is acceptable.

Here aᵢ is the output of node i, which is the input into node j, and δⱼ is node j's error term.

**The error terms** (textbook form, with sigmoid units and squared error):

- **Output node:** **δₒ = (y − o) · o(1 − o)**, meaning the error times the sigmoid's slope.
- **Hidden node:** **δₕ = h(1 − h) · Σ wₕₖ δₖ**, meaning the hidden node's slope times the *weighted sum of the deltas of the nodes it feeds*. That sum is the "blame flowing back".

```mermaid
flowchart LR
  A["Forward pass: compute outputs layer by layer"] --> B["Compute error at the output"]
  B --> C["Output deltas: error × slope"]
  C --> D["Hidden deltas: slope × weighted sum of the deltas ahead"]
  D --> E["Update every weight: α × delta × input"]
  E --> A
```

**Worked example** (tiny network): input x = 1 goes to hidden node h, which goes to output o. Both are sigmoid. w₁ = 0.5 (x to h), w₂ = 0.5 (h to o), target y = 1, α = 0.5.

*Forward pass:*
- in_h = 0.5 × 1 = 0.5, so h = σ(0.5) ≈ **0.6225**
- in_o = 0.5 × 0.6225 ≈ 0.3112, so o = σ(0.3112) ≈ **0.5772**

*Backward pass:*
- δₒ = (1 − 0.5772) × 0.5772 × 0.4228 ≈ 0.4228 × 0.2440 ≈ **0.1032**
- δₕ = 0.6225 × 0.3775 × (w₂ = 0.5) × 0.1032 ≈ **0.0121**

*Updates:*
- w₂ = 0.5 + 0.5 × 0.6225 × 0.1032 ≈ **0.5321**
- w₁ = 0.5 + 0.5 × 1 × 0.0121 ≈ **0.5061**

Both weights go up, which pushes the output toward 1 ✔. Note that δₕ uses the **old** w₂. Calculate all the deltas first, then update the weights.

**4. More facts from the computation-graph slides**

- **A shared weight's gradient is the *sum* of its gradient contributions from every place it's used.**
- The cost is **linear in the number of nodes** in the graph.
- Gradient computations can be prepared **symbolically in advance** and compiled into efficient code.
- **Drawback:** backprop has to **store most of the intermediate values from the forward pass** to use them in the backward pass, which costs memory.

**5. When the update happens**

| Strategy | Backprop and update after… | Updates |
|---|---|---|
| **Stochastic (SGD)** | **every single example** | Many per epoch, noisy but fast |
| **Mini-batch** | a small batch, such as **32 or 64** examples (gradients accumulated) | Several per epoch |
| **Batch** | the **whole training set** (cumulative error) | **Once per epoch** |

**6. Network design: the choices you make** (slides: "ANN Design and Evaluation")

- **Architecture: how many layers, and how many nodes per layer?** This sets the number of weights, and so the size of the hypothesis space.
- **Connectivity:** you can shrink the number of hypotheses with **selective connectivity** (not everything connected to everything), **shared weights** (the same weight reused, as in image networks), and **recursive connections** (but those are *not used in feedforward networks*).
- **Node structure:**
  - Input integration can be **summed** (normal), **squared and summed**, or **multiplied**.
  - The activation function can be sigmoid, tanh, Gaussian, linear, ReLU, or softmax (one output per class).
- **Loss function:**
  - **Sum of squared errors (SSE):** the maximum-likelihood choice **if the noise on the targets is normally distributed (Gaussian)**. It's good for **regression** but less natural for classification.
  - **Cross-entropy**, **E = −Σⱼ [tⱼ log oⱼ + (1 − tⱼ) log(1 − oⱼ)]:** the maximum-likelihood choice when the outputs are **Boolean (1 of n) probabilities**. Maximizing the likelihood is the same as **minimizing the negative log-likelihood**. It's best for **classification**.
- **Choosing an architecture (textbook slides):**
  - With a similar number of weights, a **deeper network usually generalizes better**.
  - Deep learning beats every other pure ML approach on **high-dimensional inputs** (images, video, speech).
- **Neural architecture search** explores the space of possible architectures. One way is **evolutionary algorithms**, with **recombination** (joining parts of two networks) and **mutation** (adding or removing a layer, or changing a parameter). The **main challenge is estimating how good a candidate network is**. Tricks include training one big network and searching its subgraphs, or using a heuristic evaluation function.

**7. Training a network well**

How do you make sure a network is well trained? Set a **maximum acceptable error rate**, use a **validation set to tune**, and test on an **independent test set**. The goal is **good generalization on new cases**.

- **Large dataset:** split randomly **70% (training + validation) and 30% test**. You develop one ANN, and generalization error = test error.
- **Small dataset: 10-fold cross-validation.** Use **90% (train + val) and 10% test**, rotated 10 times. You get **10 different models**, and the generalization error is the **mean test error and its standard deviation**.
- **Comparing two designs** needs a statistical test to show the difference is real:
  - After a **large-sample** split, use **McNemar's test**: **(|b − c|)² / (b + c)**, where b and c count the cases where only one of the two models is wrong.
  - After **cross-validation**, use a **paired t-test**: for the difference of two proportions in classification, or of means in regression.
  - This is the same as Lesson 4.
- **Weight initialization:** use random values within ± some range, with **smaller weights for nodes that have many incoming connections**. The slide's rule-of-thumb formula didn't extract, but the standard version is about **±1/√(number of inputs into the node)**. *Why?* If many large weights feed one node, its sum is huge, so a sigmoid saturates and learning stalls.
- **Typical error curves during training:**
  - What you want: a steady, rapid decline.
  - A curve that drops and then **flattens high** means a **local minimum**.
  - A curve that **jumps around** means you should **reduce the learning parameters** (α). It may also mean the data **isn't learnable**.

**8. Data preparation**

- **Garbage in, garbage out.** **50–70% of ANN development time** goes on data preparation.
- There are **three steps:** consolidation and cleaning; selection and preprocessing; transformation and encoding.
- There are **four data types:** nominal (blue, red), ordinal (1st, 2nd), interval (−5, 3, 24), and continuous (0.23, −45.2).
- **Backprop ANNs accept only continuous numbers, typically in the 0–1 range.** So nominal values get **one-hot encoding**, and numbers get **normalized**:
  - Euclidean: x / √(Σx²)
  - Percentage: x / Σx
  - Variance-based: (x − mean) / variance, which is shown that way on the slide
  - A linear rescale also works if the data is uniform.
- **Metrics:** the design deck repeats Lesson 4 (accuracy, precision, recall, F1, specificity, MAE, MSE, multiclass, IoU, Dice).

**9. Generalization and overfitting**

- **The whole point of learning is to generalize to new cases. Otherwise you'd just use a lookup table.** Generalization is basically interpolation or regression over the training points.
- **Parity experiment:** an n-bit parity net has about (n+1)² weights and 2ⁿ possible examples. Denker et al. (1987) showed that with 10-bit parity, **generalization happens once the number of training cases m is much larger than the number of weights W.**
- **More data helps** because there are more chances to learn the real pattern, and the model is less able to memorize noise and outliers.
- **PAC (Probably Approximately Correct) learning:** with H possible hypotheses, a desired error ε and a confidence 1 − δ, it gives the number of examples needed. For networks, the probabilistic guarantee is that with N hidden nodes, W weights, m training cases and error tolerance ε, the network generalizes with 95% confidence if m is large enough. The slide's exact formula didn't extract, but the standard rule of thumb (Baum and Haussler) is **m ≥ W/ε**. My own illustration: for 20-bit parity, a 20-20-1 net has about 441 weights, so at ε = 0.1 that's about **4,410 examples**, compared with 2²⁰ ≈ 1 million possible inputs. That's why the slide says "not bad, considering".
- **The trade-off for W (the number of effective weights):** fewer weights means fewer training examples are needed, but more weights give the network the freedom to build the function you want. There's an **optimum effective W** in between.
- **Over-training is the ANN version of overfitting:** the network fits a curve that's too complex, including the noise.
- **Occam's razor (1300s):** "plurality should not be assumed without necessity". **The simplest model that explains most of the data is usually the best.**

**How to prevent overfitting and control the number of effective weights:**

1. **Tune the architecture:** reduce the number of layers and neurons, choosing the best number of hidden nodes and connections manually or automatically. You keep tweaking until the best *validation* error is reached, and the test set stays untouched until the end.
2. **Early stopping**
3. **A penalty term (regularization):** add a term to the loss that punishes complex models, like ridge and lasso in Part 1.
4. **Feature selection:** fewer inputs mean fewer weights.

**Early stopping in detail:**

- Keep a **separate validation (tuning) set** and **watch its error while training**.
- **The training error keeps falling.** The validation error falls at first, then **starts rising**. That turn is where overfitting begins.
- **Stop just before the validation error rises**, and keep the weights from that point. That's the best model.
- *Why does it work?* The weights start small and only grow as training goes on, so stopping early means **fewer effective weights**, which gives a simpler model.
- Most modern systems stop early automatically.

Real-life example: you're studying for this exam with the sample paper. At first, practicing makes you better at *every* question. Eventually you're just memorizing the sample's exact answers, and your score on new questions stops improving or even drops. Early stopping means quitting the memorizing at that turning point.

## Lesson 7 quiz (11 marks, midterm style, no calculator)

**Q1 (1). Give two reasons linear regression uses *squared* residuals instead of just adding up the residuals, and one drawback of squaring.**

**Q2 (1). At the current weight w = 1, the gradient of the loss is +3 and α = 0.2. What's the new w? In one line, explain why w moved in that direction.**

**Q3 (1). Give two differences between the closed-form solution and gradient descent. Why can't you use the closed form to train an ANN?**

**Q4 (1). (a) What does the sigmoid output when z = 0? (b) The true label is y = 1. Which prediction has the larger log-loss, ŷ = 0.2 or ŷ = 0.8, and why? (c) Why not just use a hard 0/1 threshold?**

**Q5 (1). A 10-layer network uses no activation functions, just weighted sums. Why is it no more powerful than a single layer?**

**Q6 (1.5). Pick the output activation and loss for each: (a) predicting a house price, (b) recognizing handwritten digits 0–9, (c) spam vs not spam.**

**Q7 (1). Why can't a single perceptron learn XOR? What's the smallest hidden layer the slides use to solve it, and what does each hidden neuron do?**

**Q8 (1.5). An output sigmoid unit outputs o = 0.8 with target y = 1 (squared error). Compute δₒ. If the input into that weight is a = 0.5 and α = 0.5, what's Δw? Does the weight go up or down?**

**Q9 (1). You have 1,000 training examples. How many weight updates happen in one epoch with (a) SGD, (b) mini-batches of 50, (c) batch gradient descent?**

**Q10 (1). In early stopping, which error curve tells you when to stop, and what exactly does it do at that point? Why does stopping early reduce the effective number of weights? Name two other ways to prevent overfitting.**

## Quiz with answers

**Q1 (1). Give two reasons linear regression uses *squared* residuals instead of just adding up the residuals, and one drawback of squaring.**

Squaring stops positive and negative errors cancelling, punishes big errors more, and is smooth/differentiable (any two). The drawback is that it's sensitive to outliers, because one far point dominates the loss and drags the line.

**Q2 (1). At the current weight w = 1, the gradient of the loss is +3 and α = 0.2. What's the new w? In one line, explain why w moved in that direction.**

w = 1 − 0.2 × 3 = 0.4. A positive gradient means increasing w increases the loss, so we move opposite to the slope (down).

**Q3 (1). Give two differences between the closed-form solution and gradient descent. Why can't you use the closed form to train an ANN?**

The closed form is exact but needs matrix inversion, which is slow for big data/many features, and it only works for linear regression with MSE. Gradient descent is approximate and iterative, scales well, and works with any differentiable loss. An ANN's loss (with hidden layers and nonlinear activations) has no closed-form solution where setting derivatives to 0 can be solved directly, and it's non-convex, so you must use iterative gradient descent (backprop).

**Q4 (1). (a) What does the sigmoid output when z = 0? (b) The true label is y = 1. Which prediction has the larger log-loss, ŷ = 0.2 or ŷ = 0.8, and why? (c) Why not just use a hard 0/1 threshold?**

(a) 0.5. (b) ŷ = 0.2 has the larger loss, because loss = −log(ŷ) when y = 1 and −log(0.2) > −log(0.8). It's a confident wrong answer, so it's punished more. (Roughly 1.61 vs 0.22.) (c) The hard threshold is non-differentiable at 0 and flat elsewhere (gradient 0), so gradient descent has no slope to follow. It also gives no probability.

**Q5 (1). A 10-layer network uses no activation functions, just weighted sums. Why is it no more powerful than a single layer?**

A weighted sum of weighted sums is still a linear function, so all the layers collapse into one linear layer. You need non-linear activations to learn non-linear patterns like XOR.

**Q6 (1.5). Pick the output activation and loss for each: (a) predicting a house price, (b) recognizing handwritten digits 0–9, (c) spam vs not spam.**

(a) linear output + MSE; (b) softmax with 10 output nodes + categorical cross-entropy; (c) sigmoid with 1 output node + binary cross-entropy. 0.5 marks each.

**Q7 (1). Why can't a single perceptron learn XOR? What's the smallest hidden layer the slides use to solve it, and what does each hidden neuron do?**

A perceptron draws one straight line (a linear boundary), and XOR's 1s are on opposite corners, so it's not linearly separable (Minsky & Papert 1969). The slides use one hidden layer with 2 neurons. One acts like OR (x₁ + x₂ − 0.5 > 0), the other like AND (x₁ + x₂ − 1.5 > 0), and the output computes OR AND NOT AND (h₁ − h₂ − 0.5 > 0). Combining two lines gives a non-linear boundary.

**Q8 (1.5). An output sigmoid unit outputs o = 0.8 with target y = 1 (squared error). Compute δₒ. If the input into that weight is a = 0.5 and α = 0.5, what's Δw? Does the weight go up or down?**

δₒ = (y − o) · o(1 − o) = 0.2 × 0.8 × 0.2 = 0.032. Δw = α · δ · a = 0.5 × 0.032 × 0.5 = 0.008. Positive, so the weight goes up, pushing o toward 1.

**Q9 (1). You have 1,000 training examples. How many weight updates happen in one epoch with (a) SGD, (b) mini-batches of 50, (c) batch gradient descent?**

(a) 1,000; (b) 1000/50 = 20; (c) 1.

**Q10 (1). In early stopping, which error curve tells you when to stop, and what exactly does it do at that point? Why does stopping early reduce the effective number of weights? Name two other ways to prevent overfitting.**

The validation-set error curve. Training error keeps falling, but you stop when the validation error stops falling and starts rising, and keep the weights from that minimum point. The weights start small and grow during training, so stopping early leaves fewer weights large/effective, which makes the model simpler (Occam's razor). Other methods: tune the architecture (fewer layers/neurons), regularization penalty term, feature selection, more training data (any two).
