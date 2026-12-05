---
title: MPA, IL SECONDO KIT HIGHLY LIQUID
tags: [microcontrollori, DIY, elettronica, MIDI, chiptune, micromusic, C64]
category: project
date: 2026-12-01
status: final
author: Max Farnea
cover: ../imgs/DSCN5226.JPG
description: "Il secondo kit Highly Liquid: un adattatore MIDI che converte messaggi in segnali digitali e pilota potenziometri digitali."
---

![](../imgs/DSCN5226.JPG)

Nel post sul [Grillo Parlante](../20260321/speak-and-spell.md) raccontavo del MIDISpeak, il primo kit Highly Liquid che ho costruito. Non è stato l'unico: ne comprai un altro, chiamato **MPA** e tecnicamente è un "4 x Potentiometer Output MIDI Decoder". Le sua caratteristiche sono **4 uscite di resistenza variabile** a 128 step e **8 uscite logiche digitali** a 5 volt. Tutte mappabili su eventi MIDI.

L'ho configurata per interfacciarla con la mia [Sound Destruction Unit](../20150527/sound-destruction-unit.md) e con il mio Commodore 64 con doppio SID e Prophet 64.

Nell'integrazione con la **SDU** un'uscita digitale della MPA funziona da **clock esterno** per il sequencer della macchina (nella pagina del kit, tra le applicazioni dichiarate, c'era proprio "MIDI-to-DIN Sync conversion").

I potenziometri digitali, invece, non li ho usati per sostituire i potenziometri fissi della macchina: li ho collegati **in parallelo**, tramite boccole, ai circuiti degli oscillatori e del filtro. E' una soluzione che non pretende di essere ottimale, il pot digitale e il pot fisso si contendono lo stesso nodo, ma per sperimentare era esattamente ciò che mi serviva: parametri di una macchina chiusa che diventano raggiungibili da MIDI, senza saldare dentro la SDU più di quanto già non fosse.

![](../imgs/DSCN0728.JPG)

Nell'integrazione con il **C64 con doppio SID** la MPA diventa utile perché la cartuccia **Prophet64** (a differenza della Messiah) non ha il MIDI ma permette comunque un controllo esterno attraverso i **bit della User Port**: impostando quei bit via MIDI posso **selezionare i pattern** della cartuccia e **controllare il sync**. Infine collegando i potenziometri digitali alle porte joystick posso simulare i paddle con i quali è possibile modificare i parametri degli strumenti in realtime.

Come ho già detto per il kit per lo Speak & Spell, purtroppo Highly Liquid non esiste più: la pagina originale del kit MPA sopravvive solo nell'archivio della Wayback Machine ([qui](https://web.archive.org/web/20080117065211/http://highlyliquid.com/kits/mpa/)).