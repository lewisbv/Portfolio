---
layout: project
title: Two Link Serial Plotter
permalink: /two-link-serial-plotter
subtitle: Completed for ME 031 Electromechanical Systems and Robotics, this project aimed to teach the implementation of a PD controller in a simple two link serial plotter
gallery:
  - k: plotter-1
    alt: The two link serial plotter, a laser-cut acrylic linkage holding a pen, clamped to a work surface.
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

The goal of this project was to implement a closed loop controller in order to control two motors and their positions. The motor positions were measured with encoders, whose values were analyzed and corrected for by Arduino code. Position data would be fed to the Arduino, and the controller would attempt to draw out this data on a piece of paper using the linkage system.

A rigid but lightweight structure to hold the pen and motors was required. Laser cut acrylic was used for low weight and ease of manufacturing. The assembly was mounted on a wood block which was then clamped to the work surface.

The challenge was integrating the software with the hardware. Inverse kinematics were used to calculate the required motor angles given a position, and a proportional-derivative (PD) controller was used to correct the real motor angle from the set angle. Tuning the gains for the controller proved unsuccessful as the final drawings were not accurate.

<div class="figs-2" markdown="1">
{% include figure.html k="plotter-data" alt="Plot of set point versus actual motor angle over time." caption="Set point vs. actual angle data" %}
{% include figure.html k="plotter-viz" alt="Visualization of the two-arm linkage as diagonal lines and the planned drawing as a rectangle." caption="A visualization of the 2-arm linkage (diagonal lines) and planned drawing (rectangle)" %}
</div>
