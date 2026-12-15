---
layout: project
title: Long-Range FPV Drone
permalink: /long-range-fpv-drone
redirect_from:
  - /custom-light-weight-drone
  - /dji-360-modification
subtitle: "A sub-250 g long-range FPV quad I designed and built for 4K aerial video: nearly 30 minutes of flight and over 1.5 miles of range."
subtitle_ch: "A sub-250 g long-range FPV quad I designed and built for 4K aerial video: nearly 30 minutes of flight and over 2.4 km of range."
description: A sub-250 g long-range FPV quad designed and built for 4K aerial video, plus a custom field backpack and 360° aerial photography rig.
og_image: fpv-gopro
---

<div class="split" markdown="1">
<div markdown="1">
{% include video.html youtube="6SLHenf28Ac" vertical=true title="FPV flight test" caption="One-minute flight test, filmed with the camera mounted vertically for mobile content." %}
</div>
<div markdown="1">
## Specs

<div class="specs reveal" markdown="0"><dl>
  <dt>Frame</dt><dd>Modified Micro Long Range design, CNC-milled carbon fiber</dd>
  <dt>All-up weight</dt><dd>{% include todo.html t="[grams]" %} g with the small battery, {% include todo.html t="[grams]" %} g with the long-range pack</dd>
  <dt>Motors and props</dt><dd>{% include todo.html t="[motor model]" %}, {% include todo.html t="[prop size]" %}</dd>
  <dt>Battery</dt><dd>Custom lithium-ion pack, {% include todo.html t="[cell configuration, e.g. 2S2P 18650]" %}</dd>
  <dt>Flight controller</dt><dd>{% include todo.html t="[FC]" %}, {% include todo.html t="[Betaflight / INAV]" %}</dd>
  <dt>Video link</dt><dd>{% include todo.html t="[analog / DJI / Walksnail / HDZero]" %}</dd>
  <dt>Camera</dt><dd>GoPro Hero 6, stripped down (65% lighter), shooting 4K</dd>
  <dt>Flight time</dt><dd>Nearly 30 minutes</dd>
  <dt>Range</dt><dd>Over {% include u.html ch="2.4 km (1.5 miles)" us="1.5 miles" %}</dd>
</dl></div>
</div>
</div>

<div class="gallery inset">
{% include figure.html k="fpv-1" alt="The finished long-range quad with its carbon fiber frame and stripped GoPro." %}
{% include figure.html k="fpv-2" alt="The long-range quad from another angle, showing the electronics stack and antenna." %}
{% include figure.html k="fpv-gopro" alt="The stripped-down GoPro Hero 6 board fitted with a custom 3D-printed backplate." caption="The GoPro Hero 6 was stripped down to cut 65% of its weight, with a custom 3D-printed backplate." %}
</div>

I've been flying FPV for {% include todo.html t="[years]" %} years and have built and tuned {% include todo.html t="[number]" %} quads, from racing drones to long-range cruisers. I earned my FAA Part 107 commercial drone pilot certificate at 16 and ran BV Aerials, my own aerial imaging business, from 2017 to 2023.

## Overview

This build started from the Micro Long Range project by FPV pilot Dave_C, whose open-source design is on [Thingiverse](https://www.thingiverse.com/thing:4054381). Using his work as a starting point, I modified the frame to fit my flight electronics and a stripped-down GoPro. I 3D printed the frame first to check tolerances and spacing, then had the final parts CNC milled from carbon fiber sheet.

I designed and 3D printed flexible mounts for the components. The standout part is a custom backplate for a disassembled GoPro Hero 6, designed to line up with the existing screw holes in the metal front plate. Stripping a GoPro removes the battery, waterproof housing and other unneeded electronics, which cuts 65% of its weight while keeping the same video quality.

With a custom lithium-ion battery and a tuned video downlink, the drone flies for nearly 30 minutes while shooting 4K video, with a range of over {% include u.html ch="2.4 km" us="1.5 miles" %}. With a smaller battery it stays under 250 g, below the {% include u.html ch="FAA's Remote ID threshold (the same 250 g line as the EU's C0 class)" us="FAA's Remote ID threshold" %}.

<div class="figs-2" markdown="1">
{% include figure.html k="fpv-cad" alt="CAD model of the modified carbon fiber airframe." caption="The CAD model of the modified airframe." %}
{% include figure.html k="fpv-backplate" alt="CAD model of the custom GoPro backplate." caption="The custom GoPro backplate." %}
</div>

## FPV Field Backpack

Getting ready for a flight means charging batteries, checking hardware and doing field repairs, and fitting all the tools for that into one bag gets messy or expensive. I built a field kit from a low-cost [backpack shell](https://www.amazon.com/gp/product/B01J7UN1G8/) and custom 3D-printed inserts.

The shell already fits a fireproof battery box, which left just enough room for everything else. The inserts needed tight tolerances, 3D scans of the hardware, and simple mechanisms to keep weight and print time low. Each one combines a TPU bed (black), a PETG shell (translucent), a PLA lid (red and black) and a steel wire hinge. They fit together like a puzzle for support during use, and the hinged lids give access without taking anything apart.

<div class="figs-2" markdown="1">
{% include figure.html k="fpv-backpack-all" alt="Everything laid out from the backpack: the black drone, a white battery charging box, and red and translucent 3D-printed inserts." caption="Everything that fits in the backpack: the drone (black), battery charging box (white) and custom inserts (red and translucent)." %}
{% include figure.html k="fpv-backpack-open" alt="The two 3D-printed backpack inserts with their hinged lids open." caption="The two inserts with their lids open." %}
</div>

## 360° Aerial Photography

For BV Aerials I combined two camera systems to capture full 360° aerial photos. The top half of each image comes from a standalone 360 camera mounted on the drone, and the bottom half is a set of stitched photos from the drone's own camera. More of these photos are on my [Kuula](https://kuula.co/profile/bvaerials) page.

{% include figure.html k="fpv-360-a" alt="Equirectangular 360° aerial photo stitched from a 360 camera and drone camera images." caption="A full 360° aerial photo: the top half from a standalone 360 camera, the bottom half stitched from the drone's camera." %}
{% include figure.html k="fpv-360-b" alt="A second equirectangular 360° aerial photo from BV Aerials." %}
