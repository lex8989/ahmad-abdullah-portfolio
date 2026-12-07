---
title: "Eingebettete Systeme mit Sensoren"
summary: "Wie ich im Praktikum in der Elektrogerätefertigung Fehler untersuchte und eingebettete Systeme mit Sensoren programmierte."
tags: [programming]
order: 6
---
## Kontext

Während meines IT-Praktikums in der Elektrogerätefertigung begleitete ich die Entwicklung von Geräten, untersuchte Fehler und programmierte eingebettete Systeme mit Sensoren. Ich lernte, Software als Teil einer Kette zu betrachten, die mit einer physikalischen Eingabe beginnt und mit einer Anzeige oder Reaktion des Geräts endet.

## Problem

Wenn ein Gerät anders reagiert als erwartet, zeigt die Ausgabe zunächst nur, dass etwas abweicht. Die Ursache kann beim Eingang, bei der Verarbeitung des Messwerts oder bei der Logik liegen, die aus einem Wert eine Aktion ableitet. Würde ich die Logik ändern, bevor ich das Eingangssignal nachvollzogen habe, könnte das Symptom verschwinden, ohne dass seine Ursache geklärt wäre.

## Meine Rolle

Ich unterstützte die Fehlersuche und programmierte im Rahmen meines Praktikums eingebettete Systeme mit Sensoren. Ich beobachtete das Verhalten der Geräte, verglich es mit der erwarteten Reaktion und besprach meine Befunde mit den Personen, die mich anleiteten. Dabei lernte ich, die erste erkennbare Abweichung im Signalweg zu beschreiben.

## Vorgehen

1. **Erwartete Reaktion beschreiben.** Ich halte fest, welche Eingabe vorliegt und welche Reaktion daraus folgen soll. So kann ich einen klaren Sollzustand prüfen.
2. **Beobachtung wiederholen.** Ich verwende den freigegebenen Aufbau, um festzuhalten, wann der Fehler auftritt. Ich notiere auch Bedingungen, unter denen derselbe Vorgang wie erwartet funktioniert.
3. **Signalweg nachvollziehen.** Ich betrachte den Eingang, den im Programm verfügbaren Wert und die daraus folgende Entscheidung. Mithilfe der verfügbaren Beobachtungen grenze ich ein, welche Stelle weiter untersucht werden sollte.
4. **Änderung und Vergleich durchführen.** Bei einer Programmänderung vergleiche ich das Verhalten vorher und nachher unter denselben Bedingungen. Wenn ich mehrere Variablen gleichzeitig verändere, geht eine wichtige Vergleichsmöglichkeit verloren.
5. **Grenzfälle betrachten.** Ich frage, was bei einem Wert nahe der Schwelle oder bei einem fehlenden Wert passieren soll. Ich dokumentiere die geprüften Bedingungen und kläre offene Fragen zur Hardware oder zum Entwurf mit der zuständigen Person.

## Werkzeuge und Methoden

Ich arbeitete mit eingebetteter Programmierung, Sensoreingängen und Fehleranalyse. Für jede Prüfung beschrieb ich eine erwartete Reaktion und verglich die verfügbaren Messwerte und Ausgaben. Die Vorgehensweise lässt sich auf andere Hardware übertragen. Die konkreten Geräte und Einstellungen bleiben vertraulich.

## Ergebnis

Ich sammelte praktische Erfahrung in der Programmierung sensorbasierter Systeme und in der Fehlersuche während der Geräteentwicklung. Ich konnte Beobachtungen zum Verhalten eines Geräts und zur weiteren Eingrenzung im Programm oder am Eingang beitragen. Meine Aufgaben erledigte ich im vorgesehenen Praktikumsrahmen unter Anleitung.

## Was ich gelernt habe

Mit einem kleinen, wiederholbaren Test lässt sich ein unklarer Fehler zwischen Hard- und Software besser besprechen. Eine gut dokumentierte Prüfung benennt Eingang und beobachtetes Verhalten so genau, dass eine andere Person den Vergleich nachvollziehen kann.

## Was ich verbessern würde

Ich würde eine kurze Tabelle für erwarteten Eingang, im Programm erfassten Wert, Ausgabe und Ergebnis verwenden. Neben regulären Bedingungen würde ich Grenzfälle aufnehmen, damit sich spätere Programmänderungen mit denselben Prüfungen vergleichen lassen.
