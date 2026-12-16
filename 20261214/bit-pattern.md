---
title: BIT PATTERN, DISEGNI CON GLI OPERATORI SUI BIT
tags: [algoritmi, generative, creativecoding, basic, processing]
category: coding
date: 2026-12-14
status: final
author: Max Farnea
cover: ../imgs/bitpattern.png
description: "Pattern generativi disegnati con operatori bitwise"
---

L'idea è questa: si prende una funzione in due variabili, X e Y, le coordinate di un pixel, e si costruisce usando **operatori sui bit** (AND, OR, XOR ed eventualmente l'operatore di modulo). Poi si disegna il pixel se il risultato della funzione è zero. Il programma è una riga, l'immagine che ne esce no.

Ho recuperato questo approccio da [questo post](https://www.metafilter.com/192164/Patterns) su MetaFilter ispirato a sua volta da un [tweet](https://x.com/aemkei/status/1378461643399696388) di **aemkei** (Martin Kleppe, programmatore tedesco, autore di JSFuck), che nel 2021 postò la formula `(x ^ y) % 9` con l'etichetta di "alien art": un XOR e un modulo, e una texture che non sembra generata da niente di così semplice. Eccola

![](../imgs/bitpattern.png)

Il fatto curioso, quello che mi ha fatto sperimentare, è che certi pattern non sembrano né casuali né ripetitivi: hanno struttura. Io sinceramente sono rimasto sorpreso quando ho visto saltare fuori il **Triangolo di Sierpiński** da una semplice combinazione di OR e modulo, `f(x,y) = ((x OR y) MOD 7)`.

![](../imgs/bitpattern0.png)

A quanto pare non sono l'unico a essere rimasto sorpreso, **lcamtuf** (Michal Zalewski) nel suo articolo [Sierpiński Triangle? In My Bitwise AND?](https://blog.coredump.cx/p/sierpinski-triangle-in-my-bitwise), indaga proprio sul perché gli operatori sui bit producono frattali come il Triangolo di Sierpiński.

Ho scritto i miei esperimenti in [ugBASIC](https://ugbasic.iwashere.eu/), un linguaggio Basic isomorfico che genera build per una lunga lista di retromacchine: C64, MSX, e molte altre. Scrivere la formula una volta e vederla girare su retromacchine reali, con la loro palette e i loro limiti, ha reso doppio il divertimento. 

![](../imgs/bitpattern1.png)
![](../imgs/bitpattern2.png)
![](../imgs/bitpattern3.png)

Che cosa sia "zero" e che cosa sia "pixel acceso" è a piacere: cambiando la convenzione, cambiano le immagini. E come nelle altre cose che faccio (sequencer generativi, livecoding, circuiti) l'interessante non è il risultato fisso ma lo spazio alla variabilità: poche regole, decine di risultati, e nessuno che tu abbia davvero progettato.

Successivamente ho scoperto anche [FXYT](https://susam.net/fxyt.html) di Susan Pal, un generatore interattivo che funziona con un piccolo linguaggio a stack invece che con una formula da scrivere: si compongono i comandi (i valori delle coordinate X e Y, costanti, operatori bitwise) e il canvas 256x256 si colora in base al risultato, pixel per pixel. La differenza sostanziale rispetto ai miei esperimenti è la terza variabile T: il codice viene valutato 256 volte con il tempo che avanza da 0 a 255, quindi i pattern si muovono.

![](../imgs/fxyt.png)