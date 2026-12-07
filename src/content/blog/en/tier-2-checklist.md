---
title: "A practical Tier 2 troubleshooting checklist"
summary: "I use this checklist to capture impact, test a hypothesis, and hand over enough evidence for the next person to continue."
tags: [support]
order: 3
---
## Capture an error you can test

I start with the task the user was trying to complete. “I can’t access a shared resource” is a starting point. I ask which step stops working, what they expect to see, whether it ever worked, and when they last tried. If they can share the exact error text securely, I record it with the time and the application or device involved.

A good ticket makes the expected and observed behavior easy to distinguish. For example, “The user can open the application but gets a permissions error when saving a record” suggests a different line of inquiry from “The user cannot start the application.” I keep just enough detail for a colleague to understand the symptom without exposing information from the record.

## Find the boundary of the issue

I ask whether the problem affects one person, a group, or a wider service. An approved comparison on a second managed device, with a different test account, or from a known working context can help identify the boundary. I change one condition at a time and record what the comparison shows.

Scope also affects communication. Even a problem affecting one person can stop time-sensitive work. I ask whether there is an approved workaround and who needs an update. I set an expectation for the next check or update while the investigation is still open. An accurate update often has three parts: what I know, what I am checking, and when I will come back with more information.

## Read the history before changing the system

An escalated ticket may contain clues from the initial support stage. I read the steps and results rather than copying the list into a new note. If an earlier check produced no documented result, I try to clarify it before repeating it. I also look for a relevant change, such as a recent update or an approved access change. Timing points me toward questions. It takes evidence to connect a change to the problem.

Before a reset, reinstall, or reboot, I consider what observations it would erase and whether it is within the approved process. If there is a log or an error that matters, I preserve the relevant portion in the authorized system. I do not need an entire file when a timestamp and a specific entry explain the symptom.

## Make the next test answer a question

I state the hypothesis in one sentence, then decide what result would support it. If a service works for the same person in a second approved context, I investigate what differs in the first context. If every authorized test context fails, I look for a shared dependency. These are starting points for investigation, and I record the step and outcome so someone else can see how I reached them.

The best next test is often small and reversible. I check it against my permissions and the impact on the user. When a change needs someone else’s access or a broader decision, I prepare a handoff with the evidence I have instead of trying to work around that boundary.

## Confirm the result and leave a useful record

After a change, I verify the original task. A green service indicator or absence of a log entry can support the conclusion. The most useful check is the action that failed, performed in the affected context. If a workaround restored work and the underlying issue is still open, my notes state who owns the follow-up.

For an escalation I write a short summary of impact, a time and exact symptom, checks and outcomes, and the decision I need. A useful request might be “Please confirm whether the access change took effect for the affected account.” I close with the user’s current status and next update. I use the downloadable checklist on this page as a prompt for the steps that can be easy to overlook under pressure.
