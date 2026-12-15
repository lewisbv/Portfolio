---
layout: project
title: 3D Printed Hovercraft
permalink: /3d-printed-hovercraft
subtitle: This 2-part print utilizes a small drone and thrust redirection in order to create a micro-scale hovercraft
gallery:
  - k: hover-1
    alt: The 3D printed micro hovercraft.
  - k: hover-first
    alt: The first hovercraft design iteration next to its controller and live video receiver.
  - k: hover-final
    alt: The final, lighter hovercraft design.
gallery_caption: The first design iteration with its controller and live video receiver, and the final design, with a lighter build and shorter print time.
lede: "A micro hovercraft built around a spare Tiny Whoop drone, flown with FPV goggles, without destroying the donor drone."
stats:
  - big: 2-part print
    small: a hull that redirects the drone's airflow for lift and thrust
  - big: No donor destroyed
    small: unlike a standard Tiny Whoover, the drone comes out intact
  - big: FPV piloted
    small: flown through goggles from the drone's own camera
---

## Overview

<div class="split" markdown="1">
<div markdown="1">
While stuck on campus over Thanksgiving break due to Covid, [Tom Wiesenberg](https://www.linkedin.com/in/tom-wiesenberg-4767981b2/) and I decided to design and build a 3D printed hovercraft based on spare drone parts left over from prior builds. We had the idea of modifying the 'Tiny Whoover' concept that I had read about a few years prior.

Tiny Whoover hovercrafts are a derivation of 'Tiny Whoops', which are micro drones that enable FPV (First Person View) flight within confined spaces. Typically, Tiny Whoovers require the destruction of the donor Tiny Whoop, which we sought to avoid.

The design phase went through many iterations, as we discovered the limitations of the drone's output power and control authority. The final model succeeded as we reduced the amount of plastic in the hull as well as the overall volume.
</div>
<div markdown="1">
{% include video.html youtube="qzuuScM8cC4" caption="The hovercraft piloted while wearing FPV goggles." %}
</div>
</div>

Our hovercraft works in a very similar way to the Tiny Whoover. The front two ducts function exactly the same. They fill the cavity, creating positive pressure. The hovercraft then floats on the film of high pressure air.

The crafts differ in their forward propulsion and maneuverability. The Tiny Whoover uses differential thrust from the reorientation of fans into a vertical position, which then allow the hovercraft to turn and accelerate. This achieves simple yet effective control.

Our model redirects the airflow within the 3D printed body, from the back set of downward facing ducts out the rear of the craft. Turning is done by the yaw control that would turn the drone in normal flight, as differential thrust couldn't provide the appropriate amount of torque.

<div class="figs-2" markdown="1">
{% include figure.html k="hover-models" alt="CAD models of the hovercraft design iterations, left to right." caption="The models show the design iteration from left to right." %}
{% include figure.html k="hover-inspo" alt="A Tiny Whoover hovercraft built from a micro drone." caption="This project takes inspiration from the FPV community and [Peter Sripol](https://www.youtube.com/watch?v=F297FW81Fiw), who developed the Tiny Whoover concept." %}
</div>
