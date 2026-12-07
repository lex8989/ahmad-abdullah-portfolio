---
title: "Sicherheitsfunktionen in Active Directory testen"
summary: "Wie ich Sicherheitsänderungen in Active Directory prüfe und ihre Einführung in die Produktion unterstütze."
tags: [security, support]
order: 4
---
## Kontext

Active Directory gehört im dualen Studium zu meinen Aufgaben im IT-Betrieb. Ich teste neue Sicherheitsfunktionen und Programme in einer Active-Directory-Testumgebung und unterstütze ihre Einführung in die Produktion. Dabei möchte ich zeigen, ob die Schutzmaßnahme greift und ob die betroffenen Personen ihre Aufgaben weiterhin erledigen können.

## Problem

Eine Sicherheitsänderung kann in einem Test genau die erwartete Einschränkung bewirken und trotzdem an anderer Stelle einen legitimen Ablauf stören. Das Verhalten kann davon abhängen, welche Richtlinie greift, zu welchen Gruppen ein Testkonto gehört oder welche Komponente die Einstellung verwendet. Eine breite Einführung nach einem erfolgreichen Einzeltest würde diese Fragen offenlassen.

## Meine Rolle

Ich unterstütze die Prüfung neuer Sicherheitslösungen, dokumentiere beobachtetes Verhalten und begleite den Übergang in die Produktion. Dafür nutze ich freigegebene Testkonten und Systeme. Änderungen in der Produktion folgen dem Verfahren des verantwortlichen Teams. Ich liefere die Testergebnisse und Beobachtungen, die in die Entscheidung einfließen.

## Vorgehen

1. **Erwartetes Verhalten vereinbaren.** Ich beschreibe, welchen Vorgang die Änderung erlauben und welchen sie verhindern soll. Dazu bestimme ich die für den Test relevanten Konten und Systeme.
2. **Ausgangszustand erfassen.** Ich prüfe denselben Ablauf vor der Änderung und halte die Bedingungen fest. So lässt sich ein bestehender Fehler von einer möglichen Folge der Änderung unterscheiden.
3. **Erlaubte und eingeschränkte Vorgänge prüfen.** Ich teste sowohl eine zulässige Aktion als auch einen Vorgang, den die Maßnahme blockieren soll. Dazu nehme ich einen typischen Arbeitsvorgang auf, der weiterhin funktionieren muss.
4. **Abweichungen untersuchen.** Bei unterschiedlichem Verhalten prüfe ich die wirksame Konfiguration und die Testbedingungen mit freigegebenen Diagnosemöglichkeiten. Ich ändere jeweils eine Variable und halte fest, welche Fälle der Test abdeckt.
5. **Einführung unterstützen.** Ich übergebe erwartetes Verhalten, Ergebnisse, offene Abhängigkeiten und Prüfschritte für die Zeit nach der Änderung. Im vorgesehenen Rollout-Verfahren unterstütze ich die Kontrolle von Schutzmaßnahme und normalen Arbeitsabläufen.

## Werkzeuge und Methoden

Ich nutze eine Active-Directory-Testumgebung, repräsentative Testkonten, bei Bedarf virtuelle Maschinen und dokumentierte Prüfschritte. Zu einem Test gehören Ausgangszustand, Änderung, erwartetes Verhalten und Beobachtung. Angaben zur internen Konfiguration bleiben in den Systemen der Organisation.

## Ergebnis

Ich habe die Prüfung von Sicherheitslösungen unterstützt und Testergebnisse für deren Einführung bereitgestellt. Öffentlich kann ich den Ablauf vom kontrollierten Test bis zur Übergabe für den freigegebenen Rollout beschreiben. Die konkreten Einstellungen und der Umfang der Einführung bleiben intern.

## Was ich gelernt habe

Ein Test sollte sowohl die beabsichtigte Einschränkung als auch einen erlaubten Vorgang prüfen. Wenn eine Prüfung fehlschlägt, hilft dem zuständigen Team eine reproduzierbare Beschreibung mehr als die pauschale Einschätzung, die Funktion sei nicht kompatibel.

## Was ich verbessern würde

Ich würde eine kurze Testmatrix für erlaubte Aktionen, erwartete Ablehnungen und reguläre Arbeitsabläufe wiederverwenden. Daneben würde ich die vereinbarten Bedingungen für das Zurücknehmen der Änderung festhalten, damit das Produktionsteam die Ergebnisse daran abgleichen kann.
