---
title: "C-Programmierung mit Threads und Prozessen"
summary: "Was ich in einem Hochschulkurs gelernt habe, erklärt anhand eines kleinen Beispiels zu Thread-Laufzeit und gemeinsamem Speicher."
tags: [programming, learning]
order: 7
---
## Kontext

Ich habe ein Hochschulzertifikat für C-Programmierung mit Threads und Prozessen erworben. Im Kurs beschäftigte ich mich mit der Frage, wie zwei Teile eines Programms unabhängig voneinander Arbeit erledigen können und wann sie sich abstimmen müssen. Das Beispiel zeigt, wie ich über Zuständigkeit für Daten und Abschluss einer Aufgabe nachdenke.

## Problem

Einen Thread zu starten ist nur der erste Schritt. Das aufrufende Programm muss auch wissen, wann das Ergebnis vorliegt und wie lange der an den Thread übergebene Speicher gültig bleibt. Eine Ausgabe unmittelbar nach dem Start würde diese Fragen offenlassen. Ein kleines Beispiel hilft dabei, die Abhängigkeiten sichtbar zu machen.

## Meine Rolle

Ich absolvierte den Kurs und setzte mich in Übungen mit den Programmierkonzepten auseinander. Das folgende Beispiel dient zur eigenständigen Veranschaulichung. Es verwendet einen Thread, ein Ergebnis und eine Fehlerbehandlung, damit die Reihenfolge der Schritte gut erkennbar ist.

## Vorgehen

1. Ich lege fest, welche Aufgabe der Thread übernimmt und welche Daten er dafür erhält.
2. Die übergebenen Daten bleiben im aufrufenden Programm gültig, bis der Thread beendet ist.
3. Ich prüfe, ob Start und Zusammenführung erfolgreich waren.
4. Erst nach erfolgreichem Join lese ich das Ergebnis aus.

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
        fputs("Thread konnte nicht starten\n", stderr);
        return EXIT_FAILURE;
    }
    if (pthread_join(thread, NULL) != 0) {
        fputs("Thread konnte nicht zusammengefuehrt werden\n", stderr);
        return EXIT_FAILURE;
    }
    printf("%d\n", work.square);
    return EXIT_SUCCESS;
}
~~~

## Werkzeuge und Methoden

Das Beispiel verwendet POSIX-Threads. Der Aufrufer hält die Struktur während der Laufzeit des Threads gültig. Der Thread schreibt das Ergebnis. Der erfolgreiche Join stellt sicher, dass der Thread fertig ist, bevor der Aufrufer das Ergebnis liest. Würden zwei Threads dasselbe Feld gleichzeitig ändern, müsste ich die Zuständigkeit anders organisieren oder den Zugriff geeignet synchronisieren. Prozesse haben üblicherweise getrennte Adressräume. Bei der Übergabe eines Ergebnisses zwischen Prozessen brauche ich daher einen ausdrücklichen Mechanismus, etwa eine Pipe oder synchronisierten gemeinsamen Speicher.

Für die feste Eingabe bleibt die Berechnung einfach. Bei einer Eingabe durch den Benutzer würde ich vor dem Quadrieren den zulässigen Wertebereich prüfen, damit kein Überlauf auftritt.

## Ergebnis

Ich habe den Kurs abgeschlossen und das Zertifikat erworben. Das Beispiel gibt bei erfolgreicher Ausführung 49 aus. Wenn der Start oder der Join fehlschlägt, beendet sich das Programm mit einem Fehlerstatus. In diesem Fall gibt es kein ungeprüftes Rechenergebnis aus.

## Was ich gelernt habe

Die Vereinbarung zwischen Aufrufer und Thread ist ebenso wichtig wie die Berechnung. Ich möchte erklären können, wer welches Feld verändert, welche Vorgänge sich überschneiden dürfen und ab wann das Ergebnis gelesen werden kann. Dieselben Fragen stellen sich auch bei größeren Programmen.

## Was ich verbessern würde

Ich würde mehrere unabhängige Aufgaben und eine feste Zahl von Threads in einer weiteren Übung verbinden. Getrennte Eingaben und Ergebnisfelder würden die ersten Tests erleichtern. Anschließend könnte ich eine gemeinsame Warteschlange schrittweise ergänzen.
