---
layout: project
title: Pegs & Jokers
permalink: /pegs-and-jokers
subtitle: "An online version of the Pegs & Jokers board game, built with Ryo Shimada: first in Google Sheets, now in Tabletop Simulator, plus a card box with 3D printed inserts."
lede: "Pegs & Jokers is a popular board game with no online multiplayer presence. This project aimed to create an easy to use online experience using free and accessible tools."
gallery:
  - k: personal-3
    alt: The 8 player Pegs & Jokers board in Google Sheets with team scoreboards.
---
<div class="split" markdown="1">
<div markdown="1">
## Background

[Ryo Shimada](https://www.linkedin.com/in/ryobshimada/) and I brainstormed for months until coming up with the idea to use Google Sheets as a platform for Online Pegs & Jokers, as it provides seamless multi-user interaction, in-sheet programming through spreadsheet functions, and deep automation through the JavaScript API.

After many months of debugging, iterating, and user testing, working versions of the 4, 6 and 8 player variants of the game are functional and ready to play.

## Challenges

Integrating spreadsheet functions with JavaScript commands proved to be both a technical and communicative challenge as Ryo led the spreadsheet efforts and I led the JavaScript efforts. In order to reduce latency, we decided to let Google Sheets do as many calculations as possible.

This integration meant my automation code had to seamlessly interface with Ryo's outputs, the display interface, and the user input and output stream. In its current form, Pegs & Jokers runs reliably through 250+ turns at its peak of 8 players with minimal latency.
</div>
<div markdown="1">
{% include figure.html k="pegs-8-action" alt="An 8 player game of Pegs & Jokers in progress in Google Sheets." caption="8 player Pegs & Jokers in action" %}
</div>
</div>

<div class="gallery">
{% include figure.html k="pegs-4" alt="The 4 player Pegs & Jokers board." caption="4 player Pegs & Jokers" %}
{% include figure.html k="pegs-6" alt="The 6 player Pegs & Jokers board." caption="6 player Pegs & Jokers" %}
{% include figure.html k="pegs-8-ui" alt="The 8 player Pegs & Jokers board with the full user interface." caption="8 player Pegs & Jokers featuring the full UI" %}
</div>

{%- comment -%} Tabletop Simulator and card box: shown only with placeholder highlighting on (dev panel) until filled in. Remove this wrapper div when done. {%- endcomment %}
<div class="todo-only" markdown="1">

## Tabletop Simulator Version

{% include todo.html t="[What you've built in Tabletop Simulator: what it adds over the Sheets version (3D board, physics, scripting?), what you scripted yourself, how many people play it, and a link if it's on the Steam Workshop.]" %}

<div class="figs-2" markdown="1">
{% include figure.html k="pegs-tts-1" todo="a Tabletop Simulator screenshot of the board mid-game" alt="[Describe the screenshot]" caption="[Caption]" %}
{% include figure.html k="pegs-tts-2" todo="a second Tabletop Simulator screenshot, or a close-up of the scripting UI" alt="[Describe the screenshot]" caption="[Caption]" %}
</div>

## Card Box with 3D Printed Inserts

{% include todo.html t="[The physical side: what the box holds (decks, pegs, board?), how the printed inserts are designed (tolerances, materials, print settings), and what you'd change next time.]" %}

<div class="figs-2" markdown="1">
{% include figure.html k="pegs-box-1" todo="the cardboard box open with the 3D printed inserts in place" alt="[Describe the photo]" caption="[Caption]" %}
{% include figure.html k="pegs-box-2" todo="the inserts on their own, or the CAD model" alt="[Describe the photo]" caption="[Caption]" %}
</div>

</div>
