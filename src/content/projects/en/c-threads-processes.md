---
title: "C programming, threads, and processes"
summary: "What I learned from a university certificate course, with a small example of thread lifetime and result ownership."
tags: [programming, learning]
order: 7
---
## Context

I earned a university course certificate in C programming, threads, and processes. The coursework gave me a way to reason about what happens when two parts of a program can make progress independently. I use the exercise below to show how I think about ownership and completion in a small program.

## Problem

Starting a worker is only part of the work. The caller also needs to know when the result is available and how long the memory passed to the worker stays valid. Simply printing a value after creating a thread leaves those questions unresolved. Small examples are useful because they make these dependencies visible.

## My role

I completed the coursework and worked through the programming concepts. The example below is a standalone illustration of those concepts. I use a single worker, a single result, and explicit error handling so the order of operations is clear.

## Approach

1. I decide which part of the work the thread owns and what data it will receive.
2. I keep the data alive in the caller until the thread has finished.
3. I check creation and completion before trusting the result.
4. I read the answer only after the join succeeds.

~~~c
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

struct Work {
    int value;
    int square;
};

static void *calculate(void *argument)
{
    struct Work *work = argument;
    work->square = work->value * work->value;
    return NULL;
}

int main(void)
{
    struct Work work = { .value = 7 };
    pthread_t thread;

    if (pthread_create(&thread, NULL, calculate, &work) != 0) {
        fputs("Could not start worker\n", stderr);
        return EXIT_FAILURE;
    }
    if (pthread_join(thread, NULL) != 0) {
        fputs("Could not join worker\n", stderr);
        return EXIT_FAILURE;
    }
    printf("%d\n", work.square);
    return EXIT_SUCCESS;
}
~~~

## Tools and methods

The example uses POSIX threads. The caller keeps the structure alive while the worker runs. The worker writes the result, and a successful join synchronizes completion before the caller reads it. If two threads were modifying the same field concurrently, I would need to redesign ownership or use a suitable synchronization mechanism. A process generally has its own address space. Returning a result between processes calls for an explicit mechanism such as a pipe or shared memory with synchronization.

The example uses a fixed input to keep the arithmetic distinct from the threading exercise. If I replaced it with a user-supplied value, I would check the range before calculating the square.

## Result

I completed the course and earned the certificate. In the example the successful run prints 49. An unsuccessful create or join returns a failure status and does not print a guessed result.

## What I learned

The contract matters as much as the calculation. I want to be able to say who owns each field, which operations may overlap, and when the caller can read the result. Those questions transfer to larger systems.

## What I would improve

I would add an exercise with multiple independent jobs and a fixed set of workers. Keeping inputs and output slots separate first would make it easier to test before introducing any shared queue.
