# The Tests Passed. The Recipe Was Still Wrong.
## Choosing a model for each half of one AI feature, and why the second half needed a blind test

---

I'm building an app that stores recipes as cookbooks on a shelf, in Hebrew and English. You can save a link to a recipe, but a link is a terrible thing to cook from. The recipe is buried under menus, ads, the author's life story, and a few hundred comments. It is often in English, and measured in pounds and ounces, which are no help in an Israeli kitchen.

I wanted a button. Give it a link, get back a clean recipe, in Hebrew if you want it.

## One button, two jobs

It started as a single prompt that tried to convert the contents of a webpage into the structured JSON the app can import, in either English or Hebrew. But the model had trouble doing two jobs at once. Only the higher end models got decent results.

Instead, I broke it down into two distinct jobs with two separate prompts:

1. **Extract**: read the page and copy the recipe into structured data, in its original language.
2. **Translate**: take that data, never the page itself, and write it in Hebrew.

These look like two steps of the same job, but they need opposite behaviors. Extraction should be literal. Copy the sentence, don't improve it. Translation can't be literal, because a word-for-word Hebrew recipe reads badly at best and ruins dinner at worst.

If this sounds like the Single Responsibility Principle, it is. The payoff is also the same: each part can be tested on its own. When a combined prompt gets a line wrong, did it misread the page or mistranslate it? With two calls, I tested translation on extractions I already knew were correct. It also meant that each job could use a different model.

## Extraction: fix the prompt before you upgrade the model

Extraction has a right answer, and it is sitting on the page. That makes it easy to test.

For every test page, the expected answer was written before any model saw the page: each ingredient, each amount, the key phrases of each step.

The order matters. Once you've read a fluent answer, it is very easy to convince yourself it is what you wanted all along.

A plain script did the scoring. No LLM as a judge. Are all the ingredients there? Are the amounts exactly as written? Are the steps in order? Is there a run of words that doesn't appear on the page, which means the model made something up?

The rule for choosing was simple: the cheapest model that is good enough wins. Each model got three runs per page, because a model that is right two times out of three is not right.

The same prompt went to three models: Haiku, Sonnet, and Opus.

Opus passed both of the first pages. Sonnet was nearly there, with an occasional stray line from the story. Haiku got every ingredient, but in one run it dropped the step that says to heat the oven. It had already written the temperature at the top, so it seems to have decided that was enough. It also liked to rewrite the author's notes in its own words.

I could have stopped there and picked Opus. But the mistakes seemed like the LLM was getting a vague task and doing its best. The prompt had to be modified. Be more explicit. Copy whole sentences word for word. Keep a step even when the top already mentions its temperature. Ignore the comments, even the useful ones.

Haiku then passed all three pages, including one the prompt had never been tuned on.

Harder pages found new problems, which required some judgment: what should be fixed with more instructions, and what is such an edge case that including it in the prompt would over-fit.

## Translation: no right answer to compare against

Translation needed a different approach, because there is no single right answer to compare against. Two good translations of the same step can share almost no words. I couldn't write the expected answer in advance and have a script look for it.

A script would verify the translation of measurements and look for keywords, but I had to review the translation itself by hand. If Opus made the wrong translation, Opus wouldn't necessarily notice that it was wrong. But to do it properly, I would have to do it blind.

The same three models translated two recipes. I marked every line as right, clumsy, or wrong, without knowing which model wrote it. 58 lines per model:

| | Haiku | Sonnet | Opus |
|---|---|---|---|
| Wrong | 3 | 2 | 1 |
| Clumsy | 18 | 6 | 5 |
| Fine | 37 | 50 | 52 |

Every model had wrong lines, including Sonnet and Opus, which had passed every check in the script.

"Chill the dough" became a Hebrew verb that can also mean "leave it on the counter until it cools". "Taller rather than wide" became "tall and not wide". "Combine in the food processor" gained an extra "and mix", so a cook would mix everything by hand first. "2 ⅔ cups" had all the right digits, but in a right-to-left sentence it reads as two thirds and two.

I needed the blind part. I work with these models all the time, and I came in expecting Opus to win. Had I known which translation was its own, I would have gone easier on it.

## Too close to call, so price decided

Haiku was out. Its problems were spread everywhere. Sonnet and Opus were too close to call, so I handed them increasingly complex recipes, and every round the prompt was sharpened until only edge cases remained.

It was still very close, but Opus costs twice as much as Sonnet. Decision made.

## Splitting the job also split the bill

The first real recipe that went through the app took 36 seconds and cost about 5 cents. Reading the entire page with Haiku was less than half a cent of that. Almost all the rest was Sonnet, translating a much smaller input.

That is the practical argument for splitting the job. One prompt would have forced one model on both halves: either I overpay for copying, or I get bad Hebrew.

## What I didn't prove

This was not a scientific study. It was one reader, a handful of pages, and one run per recipe in the blind rounds. I kept improving the prompts afterwards, and not every version was tested against every page. Two wrong lines against one is not a statistic.

But it is far better than glancing at a few outputs and picking a favorite, and it didn't take long. I know why each model is there, and when a new one comes out, I have the pages, the answers, and the scripts waiting for it.

## Code checks what it can, an expert checks the rest

If you take one thing from this, don't make it the models I picked. Those will be outdated soon enough. Take the order of things: split the work until each part has one definition of "right", write that definition down before you see an answer where you can, and let code check everything that code can check.

Everything that isn't verifiable with code needs a domain expert to validate. Here it was the translation of recipes, which I was capable of handling. And just like in a real scientific experiment, you'd want to do it blind. People have already developed opinions on which models they like and don't like.
