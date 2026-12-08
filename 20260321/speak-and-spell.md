---
title: MIDISPEAK, UNA PORTA MIDI PER IL GRILLO PARLANTE
tags: [microcontrollori, DIY, elettronica, MIDI, chiptune, micromusic, glitch, lofi]
category: project
date: 2026-03-21
status: final
author: Max Farnea
cover: ../imgs/DSCN3348.JPG
description: "Un kit MIDI di autocostruzione, oggi scomparso, per aggiungere una porta MIDI al Grillo Parlante e triggerare parole e fonemi: la storia di un retrofit conservativo"
---

![](../imgs/DSCN3348.JPG)

Il **Grillo Parlante** è il giocattolo parlante degli anni Ottanta, quello che insegna a scrivere le parole e le pronuncia con quella voce robotica inconfondibile (il mio è in realtà uno Speak & Spell americano). Dentro non c'è un campionatore ma c'è un sintetizzatore di fonemi: il famoso chip di sintesi della Texas Instruments che era anche disponibile come espansione per l'home computer TI-99/4A. La voce è costruita al volo incollando suoni elementari, i **fonemi**, l'uno dietro l'altro. E' una macchina che parla per mattoncini.

Vent'anni fa comprai un kit per aggiungerci una porta MIDI: il **MIDISpeak**, di Highly Liquid, una piccola realtà che produceva retrofit MIDI, cioè circuiti aggiuntivi per implementare ingressi o uscite MIDI in circuiti che non li prevedevano. Il kit (una PCB, tutti i componenti, la presa MIDI) si salda e si collega alle linee del giocattolo, senza sostituire nulla: la logica del giocattolo resta integra, il kit si limita a interagire col circuito al posto tuo, via MIDI.

Highly Liquid, purtroppo, non esiste più: il sito è scomparso, lo potete reciperare nell'archivio della Wayback Machine [qui](https://web.archive.org/web/20080126130755/http://highlyliquid.com/kits/midispeak/).

Il MIDISpeak offre due modalità di funzionamento. In **ROM Mode** le note MIDI triggerano i suoni memorizzati nel giocattolo, in 128 bank selezionabili. In **Keypad Mode** le note 50-89 replicano la tastiera del giocattolo (le lettere, e le parole composte lettera per lettera) mentre le note 90-92 sono trigger "glitch" dedicati. Il sintetizzatore del Grillo parla per **fonemi**, e via MIDI i fonemi possono essere richiamati **singolarmente**, in qualsiasi ordine, a qualsiasi velocità: parole che non esistono, frasi spezzate, sillabe in loop.

Il Grillo Parlante (o Speak & Spell come si chiama la sua versione americana) è sempre stato al centro di sperimentazioni e modifiche, dalla famosa scena in E.T. in cui viene usato per 'telefonare a casa', ai progetti di **Reed Ghazala** nel suo libro **Circuit-Bending Build Your Own Alien Instruments** e le varie customizzazioni di **Casper Electronics**.

Ma perché comprare un kit per modificare un giocattolo quando per la scena del circuit bending questo è uno degli esempi più famosi di macchina da sabotare? Perché il circuit bending brutale è una strada, e la conservazione è un'altra. Il Grillo Parlante, per me, non era un oggetto di scarto ma ha una storia, e volevo che restasse riconoscibile, con una porta MIDI in più, ma integro. Il kit si aggiunge, non modifica il circuito ospite. 

All'interno del Grillo Parlante c'è abbastanza posto per la scheda del retrofit MIDI, e basta saldare pochi fili per l'alimentazione e per accedere alle linee di controllo. L'unico intervento invasivo è il foro per la presa DIN MIDI a 5 poli.

![](../imgs/DSCN4659.JPG)

