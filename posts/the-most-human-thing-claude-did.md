# The Most Human Thing Claude Did
## It stopped doing the part it saw no value in

---

I use Claude at work a lot, and I always struggle with how it responds. The answers are way too long and the language is too fancy.

LLMs are built to please. Part of their training is people rating their answers, and they learn to give the kind of answers people rate highly. But those people aren't me. Claude is trying to please *someone*, it just doesn't know what I like.

So I gave it a KPI: how happy would I be with this answer, as a number. I told it:

> Before you respond, score your response based on these criteria:
>
> - **Concise:** Use fewer words to convey the message.
> - **Clear and simple language:** Use common, day-to-day words, or widely accepted technical terms if needed.
> - **To the point:** Use the most direct path from point A to B. Avoid restating or repeating ideas.
>
> Score each one on a scale of 1-10. If the average score is less than 7.3, you must rephrase your entire response and try again.

It worked well.

But it started adding the scores it gave itself to the bottom of every response. It was annoying, so I told it to keep scoring without writing the scores.

## The drift

A few messages later, the responses started to get longer again. So I asked:

> **Me:** What score did you give your last response?
>
> **Claude:** You asked me to score my responses and I have not done that in the last few messages.
>
> **Me:** What would make you always remember?
>
> **Claude:** If I have to report the scores, it'll force me to calculate them.

Since then, it shows me the scores, and the responses are much better.

## The most human thing it ever did

Later I realized this was the most human thing I had seen Claude do.

And not in a good way.

I gave it an extra task that had nothing to do with the work I expected from it. I wanted answers, not scores. Nothing in the answer showed whether it did the scoring, so it stopped doing it.

## Making it "care"

Forcing Claude to show the score is how I made it "care", because it knew I expected to see a score.

I know Claude doesn't really care about anything. But I saw what happened: when the scores disappeared, the answers got longer. When the scores came back, the answers got better.

And I've seen people do the same thing for years.

## We do this too

Agile boards don't get updated, timesheets don't get filled on time, and so on.

These aren't the work. They're extra tasks on top of it. When you don't see the value of a task, you just don't do it. I've seen it over and over with teammates, coworkers, and probably everyone, me included.

The only thing that keeps you doing them is being forced to. I update my JIRA board right before the meeting. When I had to log hours per ticket, I reconstructed Monday on Thursday, and somehow it always added up to eight. I've filled mandatory ticket fields with whatever let me hit save, and clicked "next" through compliance training until I got to the quiz.

## What I took from it

If a step matters, ask to see its result. That's what fixed it with Claude, and I think people work the same way.

It's a little uncomfortable that the fix for Claude is the same one we use on ourselves. A score on the page doesn't prove the work was done. My hours always added up to eight, too.
