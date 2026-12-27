# Salzwind

Ein Piraten-Survival-Spiel für den Browser: Segle mit dem Wind, plündere Inseln, bau dein Schiff aus und versenke die Nebelkrähe.

**[Jetzt im Browser spielen](https://elpoka.github.io/salzwind/)**

![Schiff vor einer Insel](screenshot.jpg)

> **Hinweis: Dieses Spiel ist KI-generiert.** Code, Grafik und Texte wurden von Claude (Anthropic) nach Vorgaben von Elpoka erstellt.

## Kaffee spendieren

Gefällt dir das Spiel? Dann freue ich mich über einen Kaffee: **[ko-fi.com/elpoka](https://ko-fi.com/elpoka)**

## Koop für 2 bis 4 Spieler

1. Einer klickt auf **Koop** und dann auf **Runde eröffnen**. Er bekommt einen Code und einen Einladungslink.
2. Die anderen öffnen den Link oder geben unter **Koop** den Code ein.
3. Jeder steuert sein eigenes Schiff. Räuber, Inseln, Bauten, Aufträge und Schätze teilt ihr euch.

Die Welt gehört dem Gastgeber und wird bei ihm gespeichert, samt Schiff und Vorräten der Gäste. Schließt er die Seite, endet die Runde.

**Datenschutz:** Im Koop-Modus verbinden sich die Browser direkt. Mitspieler können dabei deine IP-Adresse sehen. Den Kontakt vermittelt der öffentliche Dienst [PeerJS](https://peerjs.com/), der deine IP-Adresse ebenfalls erhält. Ohne Koop wird nichts davon geladen. In manchen Netzen, etwa in Schulen oder Firmen, sind Direktverbindungen blockiert.

## Steuerung

| Eingabe | Wirkung |
| --- | --- |
| `W` `S` | Segel setzen, reffen |
| `A` `D` | Steuern |
| `Q` `E` | Breitseite links, rechts |
| Leertaste | Breitseite zum nächsten Gegner |
| Mausklick | An Land oder an Bord gehen, Truhe öffnen, kochen |
| Maustaste halten | Fällen, brechen, pflücken, zuschlagen |
| Maus ziehen, Mausrad | Umsehen, Abstand ändern |
| `B` | Bauen und Schiff verbessern |
| `H` | Hilfe und Einstellungen |
| `P` | Spielstände |
| `K` | Koop |
| `T` | Tastenleiste ein- und ausblenden |

An Land läufst du mit `W` `A` `S` `D`. Auf Touch-Geräten erscheinen Regler und Knöpfe auf dem Bildschirm.

## Lokal starten

Repository herunterladen und `index.html` in einem aktuellen Browser mit WebGL 2 öffnen. Es ist keine Installation nötig. Spielstände liegen im Browser und lassen sich als Datei sichern.

## Stand

Das Spiel ist ein Prototyp für einen Spieler oder Koop mit bis zu vier Spielern.

## Verwendete Bausteine

- [Three.js](https://threejs.org/) 0.159.0, MIT-Lizenz (`lib/LICENSE-three.txt`)
- [PeerJS](https://peerjs.com/) 1.5.4, MIT-Lizenz (`lib/LICENSE-peerjs.txt`)
- Schriften Alegreya Sans und Grenze Gotisch, SIL Open Font License (`fonts/`)
