---
layout: project
title: Arduino Game
permalink: /arduino-game
subtitle: "ME 030 Electronics and Controls I: a desktop game built around a custom stepper motor driver, custom PCBs and laser-cut hardware"
gallery:
  - k: arduino-1
    alt: The finished desktop game with a laser-cut acrylic body and a rotating needle over a ring of shapes.
  - k: arduino-2
    alt: The game from another angle, showing the buttons and electronics.
  - k: arduino-pcbs
    alt: Three custom soldered PCBs connected to an Arduino and a stepper motor.
gallery_caption: The 3 custom PCBs I designed and soldered, connected to the Arduino and stepper motor.
lede: "A desktop twist on the Simon game, driven by a stepper motor running on my own motor driver code, written from scratch instead of using a library, on custom H-bridge PCBs."
stats:
  - big: Custom driver
    small: stepper motor driver code written from scratch, no libraries
  - big: 3 PCBs
    small: designed and soldered by hand, including two H-bridges
  - big: Hall sensor
    small: magnet-based position calibration for the rotating needle
---

## Custom Stepper Motor Driver

The highlight of this project is the stepper motor driver. The H-bridges were completed as a standalone project earlier in the class, so I could build on them from the start. Because the mechanics were simple, I challenged myself to write my own motor driver code instead of using an existing library. It took many hours of research and testing before the stepper ran reliably, and it gave me a deep understanding of how stepper motors work and how to drive them well. The driver code and PCB files are linked at the bottom of this page.

## Overview

<div class="split" markdown="1">
<div markdown="1">
This project was completed for my ME30: Intro to Robotics class in order to explore the interface between software and hardware. The task was to build a playable game that incorporated a microcontroller, electromechanical movement, and user input. I chose to tackle this task with a stepper motor driven by custom made H-bridges and motor driver code. The game itself is a unique twist on the classic "Simon" game (which I named Anthony), where the player must repeat the given sequence of shapes by stopping a rotating needle on the correct shape.

The construction of this game is comprised of laser-cut acrylic plates for the body, an Arduino Uno, a hall sensor and magnet (for position calibration), two H-bridges, a stepper motor, and various electrical components to facilitate user input and control.

</div>
<div markdown="1">
{% include video.html youtube="vx7cZo2rFf8" caption="This 30 second video features how the game is played in single player mode." %}
</div>
</div>

<div class="more reveal" markdown="1">
## More Information

Please feel free to explore the files used to create the custom PCBs and custom stepper motor driver code.

<div class="embed"><iframe src="https://drive.google.com/embeddedfolderview?id=1pxLAHPOEoOHi_Dlb6xSniD8JGCAcyPh_#list" title="PCB and motor driver files" loading="lazy" style="height:360px"></iframe></div>
</div>
