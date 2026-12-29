---
layout: project
title: Pegs & Jokers
permalink: /pegs-and-jokers
# When the card box section below is filled in, mention it here and put the 3D Printing and CAD tags back in _data/projects.yml.
subtitle: "Two ways to play the board game Pegs & Jokers online: a Tabletop Simulator table with bots, and a Google Sheets version built with Ryo Shimada."
description: A Tabletop Simulator version of Pegs & Jokers with bots, and an earlier version built in Google Sheets.
og_image: pegs-tts-board
---
<div class="split" markdown="1">
<div markdown="1">
## Tabletop Simulator Version

Pegs & Jokers is a team race. You play cards to move your marbles around the board and into your finish, and landing on another team's marble sends it back to its start.

This version runs in Tabletop Simulator, a 3D game for playing board games online, with 4, 6 or 8 seats. Bots fill any empty seats. It builds on a table that Alex Buzali made and scripted.

I added the bots, automatic turns, undo, a turn timer and end-of-game stats. Players can click a marble to move it instead of dragging it, and hover over any marble to see how far each card would take it. In a hybrid game, some people play at a real board and the host copies their moves into the online one.

The code is [on GitHub](https://github.com/lewisbv/tts_joker/tree/restructure).
</div>
<div markdown="1">
{% include figure.html k="pegs-tts-board" alt="A 4 player Pegs & Jokers game seen from above in Tabletop Simulator, with four wooden boards around the edge, colored marbles, and a card in front of each player." caption="A 4 player game in Tabletop Simulator, on a bot's turn." %}
</div>
</div>

<div class="todo-only" markdown="1">
<div class="figs-2" markdown="1">
{% include figure.html k="pegs-tts-1" todo="a Tabletop Simulator screenshot of easy play: the glowing marbles you can choose from" alt="[Describe the screenshot]" caption="[Caption]" %}
{% include figure.html k="pegs-tts-2" todo="a Tabletop Simulator screenshot of the end-of-game stats" alt="[Describe the screenshot]" caption="[Caption]" %}
</div>
</div>

## How the Bots Play

A bot reads where every marble is, lists every legal move for its hand, and scores each one. The score covers how far its team has moved, which marbles are in danger, and which cards are worth saving. There are 10 difficulty levels. From level 4 up, the bot also looks turns ahead and guesses what the other players might hold.

I tuned the bots by playing against them. When a bot made a bad move, I flagged it with a note on what was wrong. About 80 of those reports became the rules they play by now, such as saving Jokers for a big payoff and keeping one marble back to defend. Each fixed report also became a test, so later changes don't bring the same mistake back.

## Built with AI

Claude, an AI assistant, wrote the code for the features I added. I decided what the game should do, played it, and sent back bad moves, bugs and changes.

<div class="split" markdown="1">
<div markdown="1">
## Google Sheets Version

We wanted an easy way to play Pegs & Jokers online with friends, using free tools.

[Ryo Shimada](https://www.linkedin.com/in/ryobshimada/) and I brainstormed for months until coming up with the idea to use Google Sheets as a platform for Online Pegs & Jokers, as it provides multi-user interaction, in-sheet programming through spreadsheet functions, and deep automation through the JavaScript API.

After many months of debugging, iterating, and user testing, working versions of the 4, 6 and 8 player variants of the game are functional and ready to play.

### Challenges

Integrating spreadsheet functions with JavaScript commands was a challenge in both code and communication, as Ryo led the spreadsheet efforts and I led the JavaScript efforts. In order to reduce latency, we decided to let Google Sheets do as many calculations as possible.

This integration meant my automation code had to work with Ryo's outputs, the display interface, and the user input and output stream. In its current form, Pegs & Jokers runs reliably through 250+ turns at its peak of 8 players with minimal latency.
</div>
<div markdown="1">
{% include figure.html k="pegs-8-action" alt="An 8 player game of Pegs & Jokers in progress in Google Sheets." caption="8 player Pegs & Jokers in action" %}
</div>
</div>

<div class="figs-2" markdown="0">
{% include figure.html k="personal-3" alt="The 8 player Pegs & Jokers board in Google Sheets with team scoreboards." caption="The 8 player board" %}
{% include figure.html k="pegs-4" alt="The 4 player Pegs & Jokers board." caption="4 player Pegs & Jokers" %}
{% include figure.html k="pegs-6" alt="The 6 player Pegs & Jokers board." caption="6 player Pegs & Jokers" %}
{% include figure.html k="pegs-8-ui" alt="The 8 player Pegs & Jokers board with the full user interface." caption="8 player Pegs & Jokers featuring the full UI" %}
</div>

{%- comment -%} Card box: shown only with placeholder highlighting on (dev panel) until filled in. Remove this wrapper div when done. {%- endcomment %}
<div class="todo-only" markdown="1">

## Card Box with 3D Printed Inserts

{% include todo.html t="[The physical side: what the box holds (decks, pegs, board?), how the printed inserts are designed (tolerances, materials, print settings), and what you'd change next time.]" %}

<div class="figs-2" markdown="1">
{% include figure.html k="pegs-box-1" todo="the cardboard box open with the 3D printed inserts in place" alt="[Describe the photo]" caption="[Caption]" %}
{% include figure.html k="pegs-box-2" todo="the inserts on their own, or the CAD model" alt="[Describe the photo]" caption="[Caption]" %}
</div>

</div>
