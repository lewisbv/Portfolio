---
layout: project
title: Two-Link Serial Plotter
permalink: /two-link-serial-plotter
subtitle: "A two-link drawing arm with a PD controller, built for ME 031 Electromechanical Systems and Robotics at Tufts"
gallery:
  - k: plotter-1
    alt: The two-link serial plotter, a laser-cut acrylic linkage holding a pen, clamped to a work surface.
lede: "Two encoder-feedback motors, inverse kinematics and a PD controller, built to steer a pen along a planned drawing."
stats:
  - big: PD control
    small: closed-loop position control of two motors from encoder feedback
  - big: Inverse kinematics
    small: motor angles computed from each target pen position
  - big: Laser-cut acrylic
    small: a light, rigid linkage clamped to the work surface
---

## Overview

The goal was to control the positions of two motors with a closed-loop controller. Encoders measure the motor angles, and Arduino code corrects them. Given a list of positions, the plotter moves the linkage to draw them on paper.

The structure holding the pen and motors had to be rigid but light, so we made it from laser-cut acrylic, which is also quick to manufacture. The assembly sits on a wood block clamped to the work surface.

The hard part was getting the software and hardware to work together. Inverse kinematics give the motor angles for each position, and a proportional-derivative (PD) controller drives the motors to those angles. I wasn't able to tune the controller gains well enough, so the final drawings were not accurate.

<div class="figs-2" markdown="1">
{% include figure.html k="plotter-data" alt="Plot of set point versus actual motor angle over time." caption="Set point vs. actual angle data" %}
{% include figure.html k="plotter-viz" alt="Visualization of the two-link arm as diagonal lines and the planned drawing as a rectangle." caption="A visualization of the two-link arm (diagonal lines) and planned drawing (rectangle)" %}
</div>
