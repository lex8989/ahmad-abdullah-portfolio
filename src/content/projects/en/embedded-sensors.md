---
title: "Embedded systems with sensors"
summary: "How I traced faults and programmed sensor-based embedded systems during an electrical device manufacturing internship."
tags: [programming]
order: 6
---
## Context

During my IT internship in electrical device manufacturing, I observed device development, analyzed faults, and programmed embedded systems that used sensors. I learned to think about software as one stage in a path that starts with physical input and ends with an action or indication on the device.

## Problem

If a device appears to respond incorrectly, the final output tells me that something is wrong but rarely tells me where. The problem could be in how input is received, the conditions under which it is interpreted, or the logic that turns it into an output. Changing logic before understanding the incoming signal could make a symptom disappear without explaining it.

## My role

I helped investigate faults and worked on programming embedded systems with sensors within my internship scope. I observed how the device behaved, compared it with the intended behavior, and discussed findings with the people guiding my work. I learned to describe the point along the signal path where the behavior first diverged.

## Approach

1. **Describe expected behavior.** I write down the input condition and what the device should do in response. This gives me a simple statement I can check.
2. **Reproduce the observed behavior.** I use the approved setup and record when the issue occurs. I also note conditions in which the same operation behaves as expected.
3. **Follow the signal path.** I look at the input, the value the program can see, and the decision that produces the visible output. I use available observations to narrow the area that needs investigation.
4. **Change and compare.** When programming a change, I compare behavior before and after it and use the same test conditions. If I adjust more than one variable, I lose a useful comparison.
5. **Check boundary cases.** I consider what should happen when a reading is near a threshold or unavailable. I report which conditions I checked and bring open hardware or design questions to the responsible person.

## Tools and methods

I worked with embedded programming, sensor inputs, and fault analysis. I kept checks tied to a specific expected response and used the available environment to compare readings and outputs. The approach is useful across different hardware, and the specific devices and settings stay private.

## Result

I gained practical experience in programming sensor-based systems and investigating faults during device development. I could contribute observations about how a device responded and which part of the software or input path deserved further attention. I had an intern’s scope and worked with guidance.

## What I learned

A small, repeatable test can make an ambiguous hardware-software problem much easier to discuss. A useful note describes the input and measured behavior clearly enough for another person to recreate the comparison.

## What I would improve

I would create a compact table for expected input, software reading, output, and result. I would include normal and edge conditions so later software changes can be checked against the same behavior.
