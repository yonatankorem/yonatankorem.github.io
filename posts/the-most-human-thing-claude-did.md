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

## It kinda forgot

Later I realized this was the most human thing I had seen Claude do. I gave it an extra task that had nothing to do with the work I expected from it. I wanted answers, not scores. Nothing in the answer showed whether it did the scoring, so it slowly reverted back.

Being concise was still somewhere in the context window, but without the mandatory score, it just kinda... forgot about it.

## We do this too

Agile boards don't get updated, timesheets don't get filled on time, and so on.

These are all extra tasks on top of the actual work. When you don't see the value of a task, you just don't do it. I've seen it over and over with teammates, coworkers, and probably everyone, me included.

The only thing that keeps you doing them is being forced to. I update my JIRA board right before the meeting. When I had to log hours per ticket, I reconstructed Monday on Thursday, and somehow it always added up to eight. I've filled mandatory ticket fields with whatever let me hit save, and clicked "next" through compliance training until I got to the quiz.

## Making it "care"

With Claude, I just asked what would fix it:

> **Me:** What would make you always remember?
>
> **Claude:** If I have to report the scores, it'll force me to calculate them.

I know Claude doesn't really care about anything. But it is built to please, and a score I never see does nothing to please me. When the score is part of the response, it is part of what I'm judging, so now there is a reason to do it.

Since then, it shows me the scores, and the responses are much better.

## Now try it on people

Making the work visible was enough for Claude because it wants to please me. People need a better reason. When I was forced to show my hours, you got eight, every time.

Everyone complains about the daily standup. They don't see the value in it, so for them it's a hassle and a waste of time. You can make it mandatory, and they will show up and say whatever gets them back to work.

So change it. Find out what would make those 15 minutes worth it for the people in the meeting, and do that instead. Make it provide value to everyone.
