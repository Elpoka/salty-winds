# Salzige Winde

Ein Piraten-Survival-Spiel für den Browser: Segle mit dem Wind, plündere Inseln, bau dein Schiff aus und versenke die Nebelkrähe.

**[Jetzt im Browser spielen](https://elpoka.github.io/salty-winds/)**

![Schiff vor einer Insel](screenshot.jpg)

> **Hinweis: Dieses Spiel ist KI-generiert.** Code, Grafik und Texte wurden von Claude (Anthropic) nach Vorgaben von Elpoka erstellt.

## Eigene Schiffe bauen

Stell dich neben eine Werft und klick (oder öffne das Baumenü mit <kbd>B</kbd>), dann erscheint der Bauplan. Dort setzt du dein Schiff Feld für Feld zusammen: Rumpf, Deck, Masten, Kanonen, Kajüten und Ruder, jeweils in mehreren Varianten. Eine Vorschau zeigt das Schiff in 3D, ein Seitenriss die Wasserlinie.

Zu Wasser gelassen wird nur, was funktioniert:

- **Dicht:** Wasser sucht sich im Plan seinen Weg. Fehlt eine Planke, ist die Stelle rot markiert.
- **Stabil:** Decks brauchen Bordwände oder Stützen, schwere Kanonen starke Unterlagen, Masten einen Kiel. Lange Rümpfe brechen ohne durchgehenden Kiel.
- **Schwimmfähig:** Aus Gewicht und Rumpfform entstehen Tiefgang, Freibord, Kippsicherheit und Schräglage. Zu schmale oder kopflastige Schiffe kentern, Ballast hilft.

Tempo, Wendigkeit, Rumpfpunkte und Feuerkraft ergeben sich aus dem Bau. „Lücken schließen“ ergänzt fehlende Planken und Stützen, drei Vorlagen (Kutter, Brigg, Galeone) helfen beim Einstieg, und bis zu zwölf Pläne lassen sich speichern. Die Rechnung steht in [`werft.js`](werft.js).

## Sprachen

Das Spiel gibt es auf Deutsch, Englisch, Französisch, Spanisch und Japanisch. Beim ersten Start richtet es sich nach dem Browser, umschalten kannst du auf dem Startbildschirm und in den Einstellungen. Im Koop spielt jeder in seiner eigenen Sprache.

Die Übersetzungen stehen in [`sprachen.js`](sprachen.js), eine Zeile je Text. Verbesserungen sind willkommen.

*English: a pirate survival game for the browser, playable in English, French, Spanish, Japanese and German. Choose your language on the start screen.*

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
| `Strg` + `A` `D` oder `Y` `X` | Segel nach links, rechts drehen, je bis 105 Grad |
| `C` | Mannschaft stellt die Segel wieder selbst |
| `F` halten | Rumpf mit Holz flicken, auch während der Fahrt |
| `G` | Essen |
| `M` | Große Seekarte |
| `Q` `E` | Breitseite links, rechts |
| Leertaste | Breitseite zum nächsten Gegner |
| Mausklick | An Land oder an Bord gehen, Truhe öffnen, essen, braten |
| Maustaste halten | Gewähltes Werkzeug benutzen, pflücken, angeln |
| Maus bewegen, Mausrad | Umsehen, Abstand ändern |
| `1` bis `0` | Platz der Werkzeugleiste wählen |
| `Tab` | Inventar, reparieren, herstellen |
| `B` | Bauen und Schiff verbessern |
| `H` | Hilfe und Einstellungen |
| `P` | Spielstände |
| `K` | Koop |
| `Esc` | Fenster schließen, Mauszeiger freigeben |
| `T` | Tastenleiste ein- und ausblenden |

An Land läufst du mit `W` `A` `S` `D`, mit `Umschalt` rennst du, mit der Leertaste springst du. Auf Touch-Geräten erscheinen Regler und Knöpfe auf dem Bildschirm.

## Segeln

Der Wind drückt senkrecht aufs Tuch, vorwärts zählt nur der Anteil in Fahrtrichtung. Am meisten Zug gibt es, wenn das Segel halb so weit gedreht ist, wie der Wind von hinten abweicht. Die Anzeige „Stellung“ zeigt diese Lage als roten Ring. Die Mannschaft holt selbst 85 % heraus, von Hand sind 100 % möglich. Ein falsch gestelltes Segel flattert schlaff und zieht nicht.

`Strg` + `W` schließt im Browser den Tab. Lass `W` also los, solange du `Strg` hältst, oder dreh die Segel mit `Y` und `X`.

## Werkzeuge und Essen

| Werkzeug | Wofür |
| --- | --- |
| Axt | Palmen fällen |
| Spitzhacke | Felsen brechen |
| Säbel | Krabben schlagen |
| Hammer | Nötig zum Bauen, muss nur im Inventar liegen |
| Angel | Fische fangen, am Ufer oder vom stehenden Schiff |

Werkzeuge nutzen sich ab: Axt, Spitzhacke und Säbel sind nach 100 Schlägen kaputt. Im Inventar lassen sie sich zum halben Preis reparieren oder neu herstellen. Dort ordnest du auch Werkzeuge und Essen auf den Plätzen an.

Iss regelmäßig, sonst verlierst du Leben. `G` isst etwas aus dem Inventar oder eine Ration aus dem Proviant. Gebratenes sättigt am meisten. Rohen Fisch und Krabbenfleisch brätst du am Lagerfeuer.

## Mannschaft und Entern

Deine Mannschaft lädt die Kanonen nach und kämpft beim Entern mit, isst aber auch Proviant. Fehlt er, verlassen die Matrosen nach und nach das Schiff. An einer Werft heuerst du neue an und baust mehr Kojen (4 bis 13 Plätze).

Ist ein Räuberschiff auf höchstens drei Viertel seiner Rumpfpunkte geschossen, kannst du es aus der Nähe per Klick entern. Auf dem Deck kämpfst du mit dem Säbel. Rückzug: rechte Maustaste halten.

Im Koop steigst du neben einem Mitspieler per Klick in seinen Ausguck, fährst mit und kämpfst bei seinen Enterkämpfen mit. Mit gehaltener rechter Maustaste forderst du ihn zum Enterduell heraus. Der Verlierer gibt ein Fünftel seines Goldes ab, höchstens 50.

## Schwimmen, Haie und Ausdauer

Steht das Schiff mit gerefften Segeln, springst du mit einem Klick ins Wasser. Neben dem Rumpf kletterst du mit einem Klick zurück. Im Wasser geht nur der Säbel. Treibgut sammelst du ein, wenn du hinschwimmst.

An manchen Inseln jagen Haie Schwimmer. Drei Säbelhiebe erlegen sie, dafür gibt es Fisch.

Rennen, Schwimmen, Axt und Spitzhacke kosten Ausdauer. Ist sie leer, wirst du langsam, und im Wasser verlierst du Leben, solange du weiterschwimmst. Zum Erholen stehen bleiben.

## Gebäude

Der Wachturm dreht seine Kanone zum nächsten Räuberschiff vor der Insel und stellt die Schusshöhe selbst ein.

Mit dem Hammer in der Hand reißt du ein Gebäude ab: davorstellen und die rechte Maustaste halten. Von jedem Material kommt zufällig die Hälfte bis alles zurück.

## Inseln und Flicken

In den Einstellungen (Hilfe, `H`) wählst du 8 bis 24 Inseln, voreingestellt sind 14. Mehr Inseln kommen sofort in die laufende Welt, weniger gelten erst für ein neues Spiel.

Flicken auf See kostet etwa dreimal so viel Holz wie nahe einer Werft.

## Lokal starten

Repository herunterladen und `index.html` in einem aktuellen Browser mit WebGL 2 öffnen. Es ist keine Installation nötig. Spielstände liegen im Browser und lassen sich als Datei sichern.

## Stand

Das Spiel ist ein Prototyp für einen Spieler oder Koop mit bis zu vier Spielern.

## Verwendete Bausteine

- [Three.js](https://threejs.org/) 0.159.0, MIT-Lizenz (`lib/LICENSE-three.txt`)
- [PeerJS](https://peerjs.com/) 1.5.4, MIT-Lizenz (`lib/LICENSE-peerjs.txt`)
- Schriften Alegreya Sans und Grenze Gotisch, SIL Open Font License (`fonts/`)

## Lizenz

© 2026 [Elpoka](https://github.com/Elpoka), lizenziert unter [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.de) (vollständiger Text in [`LICENSE`](LICENSE)).

- **Erlaubt:** nutzen, kopieren, verändern und weitergeben, solange es nicht kommerziell ist.
- **Bedingung:** Nenne den Ausgangsautor, verlinke Original und Lizenz und gib an, ob du etwas verändert hast.

Vorschlag für die Nennung: „Salzige Winde“ (Salty Winds) von Elpoka, https://github.com/Elpoka/salty-winds, CC BY-NC 4.0

Ausgenommen sind die oben genannten Bausteine. Für sie gelten die Lizenzen in `lib/` und `fonts/`.

## Kaffee spendieren

Gefällt dir das Spiel? Dann freue ich mich über einen Kaffee: **[ko-fi.com/elpoka](https://ko-fi.com/elpoka)**
