---
layout: project
title: Personal Projects
permalink: /personal-projects
subtitle: Driven by the engineering challenge and a passion for mechanisms, electronics, and programming, these projects are purpose built and fun.
gallery:
  - k: personal-1
    alt: Photo from one of my personal projects.
  - k: personal-2
    alt: Photo from one of my personal projects.
  - k: personal-3
    alt: Photo from one of my personal projects.
---

## Pegs & Jokers

<p class="lede" style="margin:0 0 20px;text-align:left;font-size:1.15rem;max-width:none">Pegs & Jokers is a popular board game with no online multiplayer presence. This project aimed to create an easy to use online experience using free and accessible tools.</p>

<div class="split" markdown="1">
<div markdown="1">
### Background

[Ryo Shimada](https://www.linkedin.com/in/ryobshimada/) and I brainstormed for months until coming up with the idea to use Google Sheets as a platform for Online Pegs & Jokers, as it provides seamless multi-user interaction, in-sheet programming through spreadsheet functions, and deep automation through the JavaScript API.

After many months of debugging, iterating, and user testing, working versions of the 4, 6 and 8 player variants of the game are functional and ready to play.

### Challenges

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

## Quad Lock Bike Mount

<p class="lede" style="margin:0 0 20px;text-align:left;font-size:1.15rem;max-width:none"><a href="https://www.quadlockcase.com/">Quad Lock</a> is a phone case manufacturer that produces rugged mounting solutions. This project aims to replicate the usability, durability and reliability of official Quad Lock hardware using unconventional techniques.</p>

<div class="split" markdown="1">
<div markdown="1">
### Construction

A durable, quick release phone mount that attaches to bicycle handlebars with limited hardware.

The assembly consists of a custom TPU bracket with a [Quad Lock insert profile](https://www.thingiverse.com/thing:3870880/files) and a custom PLA locking bracket to keep the phone securely attached.

### Challenges

Quad Lock mounts are designed to fit in the Quad Lock phone case and lock into place with a spring loaded mechanism. A simple 3D printed profile requires an extra sliding bracket with magnets in order to keep the phone from rotating out of the mount.

Due to the geometry of the TPU part, printing requires mid-print assembly as well as custom supports to make room for this assembly. The final implementation of this design survived a bike accident and is my favorite design to use.
</div>
<div markdown="1">
{% include figure.html k="quadlock-print" alt="3D printer paused mid-print so a red PLA part can be inserted into a black TPU part, with custom supports on the right." caption="The printer pausing while printing the TPU (black) part to allow the PLA (red) part to be inserted. The custom supports are featured at the right." %}
{% include figure.html k="quadlock-final" alt="The finished phone mount with ergonomic grips." caption="The final print, featuring ergonomic grips for disengaging the locking mechanism." %}
</div>
</div>

<p class="center" style="margin-top:30px">Looking for the FPV backpack? It now lives on the <a href="{{ '/long-range-fpv-drone' | prepend: page.rel }}#fpv-field-backpack">Long-Range FPV Drone</a> page.</p>
