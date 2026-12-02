---
title: "AI’s Ways Are Not Our Ways"
pubDate: "2026-11-04T01:45:11.000Z"
draft: false
substackUrl: "https://noappforthat.substack.com/p/ais-ways-are-not-our-ways"
---

I’ve been hearing this a lot recently. “We don’t need to read the code or understand it, we just need AI to be able to explain it to us.”

If the AI tells you that the pacemaker firmware is bulletproof, are you ready to ship?

If the tests pass but you can’t understand any of it, are you ready to ship?

I personally like to know that things are well-made, that the order is more than simply at the surface. I like when the code actually makes sense. This makes me feel ready to ship things.

Let’s imagine something built by AI that behaves exactly as if it was a coherent system, but is actually a tangled ball of string and wax.

AI wrote the whole thing and it maintains it. People don’t understand it anymore, but the AI explains how it works.

Does code quality matter?

“tests pass, AI can explain it, let’s ship.”

It’s a perfect mess, but it behaves AS IF it’s a perfectly coherent system to any observer.

If it’s always behaving, it really wouldn’t matter what’s going on underneath, would it? I can’t say that it would, as much as I would like to. Code quality is something that I value like truth and beauty, but it’s not a practically important thing if you could get such a system.

But here’s the problem: How do you know that tangled chaotic code is a system that _always behaves?_

How do you verify that?

You can only test a sample. You can’t rely on the structure of the code because as we’ve said, we don’t understand it. So we can only rely on tests.

But to say that your add(a, b) function is correct, you need to actually know how it works. You can’t know that every combination of inputs will give you the right output without that. There is no number of tests that demonstrate there isn’t an edge case where you get the wrong answer.

So then we’re back to needing to know how the thing works so that we can verify that it actually works, which means the way it was written does in fact matter.

Tangled nonsensical systems make it hard to tell how it works, which means you can’t really feel confident in your tests, and that means you can’t feel confident making changes.

So we have a choice. We insist on intelligible code and go a bit slower, pulling out the chaos as we go, or we trust the AI and go as fast as possible.

Do you need to know it really works?

Or is your act of faith in your AI sufficient?
