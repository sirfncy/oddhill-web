---
title: "BankID uppgraderar sin säkerhet"
description: "Snart kommer BankID-inloggning med personnummer vara ett minne blott. Från och med 1 maj 2024 kommer så kallad ”säker start” vara ett krav för alla aktörer som använder BankID i sina e-tjänster. Syftet är att försvåra telefonbedrägerier."
excerpt: "2025 blir säker start obligatorisk för alla som använder BankID i sina e-tjänster."
date: 2024-01-22
categories: ["teknologi"]
hero: "./bankid-4c664a.jpg"
teaser: "./bankid-small-3fbafd.jpg"
---

Från och med den 1 maj 2024 måste alla som använder sig av personnummerinloggning i sina BankID-integrationer ersätta den med säker start.

Det man vill komma bort från är att man inte ska kunna påbörja en inloggning på en plats och autentisera sig på en annan. Säker start verifierar att en användare som identifierar sig med BankID, är samma användare som försöker nå och få åtkomst till den berörda e-tjänsten. Säker start kräver den senaste versionen av BankID:s så kallade [RP API](https://www.bankid.com/utvecklare/guider/teknisk-integrationsguide).

Men vad innebär då "säker start"?

## Säker start på samma enhet som BankID-appen

För inloggningar på samma enhet där användaren har sin BankID-app, så ska autostart användas. När inloggningen aktiveras av användaren, öppnar sig BankID-appen automatiskt och lägger sig överst.

## Säker start på annan enhet än BankID-appen

När inloggning sker på annan enhet än den som BankID-appen finns på, ska rörlig QR-kod användas. Användaren skannar då in QR-koden med hjälp av BankID-appen på den andra enheten och identifierar sig där.

## Lösning för telefonitjänster på gång

Om en användare ringer in till en tjänst fungerar varken autostart eller QR-kod. BankID arbetar aktivt med att ta fram en särskild funktion för detta. Mer information kommer och de e-tjänster som berörs kommer få minst ett år på sig för att göra eventuella anpassningar i sina telefontjänster.

## Behöver ni hjälp?

Har ni en BankID-lösning som måste uppgraderas för att leva upp till kraven? Vi på Odd Hill hjälper gärna till. Hör av dig till oss så kikar vi på hur det skulle kunna se ut.
