---
layout: project
title: Long-Range FPV Drone
permalink: /long-range-fpv-drone
redirect_from:
  - /custom-light-weight-drone
subtitle: "A 247 g long-range FPV quad I designed and built for 4K aerial video: 20 minutes of flight and over 1.5 miles of range."
subtitle_ch: "A 247 g long-range FPV quad I designed and built for 4K aerial video: 20 minutes of flight and over 2.4 km of range."
description: A 247 g long-range FPV quad designed and built for 4K aerial video.
og_image: fpv-gopro
---

{% include clips.html videos="BperCX1EAvc|Half Moon Bay|/assets/img/video/half-moon-bay.jpg;8c9w97QRQFo|Telluride|/assets/img/video/telluride.jpg;t7BkoBc8nF8|Moab|/assets/img/video/moab.jpg" caption="Flights with this quad. Switch videos with the buttons." %}

## Specs

<div class="specs wide reveal" markdown="0"><dl>
  <dt>Frame</dt><dd>Modified Micro Long Range design, CNC-milled carbon fiber</dd>
  <dt>All-up weight</dt><dd>247 g</dd>
  <dt>Props</dt><dd>4 in bi-blade</dd>
  <dt>Battery</dt><dd>4S1P 850 mAh LiPo pouch cells (a 4S1P 18650 Li-ion pack was too heavy)</dd>
  <dt>Flight controller</dt><dd>F4 AIO running Betaflight</dd>
  <dt>Video link</dt><dd>Analog</dd>
  <dt>Camera</dt><dd>GoPro Hero 6, stripped down (65% lighter), shooting 4K</dd>
  <dt>Flight time</dt><dd>20 minutes</dd>
  <dt>Range</dt><dd>Over {% include u.html ch="2.4 km (1.5 miles)" us="1.5 miles" %}</dd>
</dl></div>

<div class="gallery inset">
{% include figure.html k="fpv-1" alt="The finished long-range quad with its carbon fiber frame and stripped GoPro." %}
{% include figure.html k="fpv-2" alt="The long-range quad from another angle, showing the electronics stack and antenna." %}
{% include figure.html k="fpv-gopro" alt="The stripped-down GoPro Hero 6 board fitted with a custom 3D-printed backplate." caption="The GoPro Hero 6 was stripped down to cut 65% of its weight, with a custom 3D-printed backplate." %}
</div>

I've been flying drones for 10 years and FPV for 7, and I've built more than 10 quads, from racing drones to long-range cruisers. I earned my FAA Part 107 commercial drone pilot certificate at 16 and ran BV Aerials, my own aerial imaging business, from 2017 to 2023.

## Overview

This build started from the Micro Long Range project by FPV pilot Dave_C, whose open-source design is on [Thingiverse](https://www.thingiverse.com/thing:4054381). Using his work as a starting point, I modified the frame to fit my flight electronics and a stripped-down GoPro. I 3D printed the frame first to check tolerances and spacing, then had the final parts CNC milled from carbon fiber sheet.

I designed and 3D printed flexible mounts for the components. The standout part is a custom backplate for a disassembled GoPro Hero 6, designed to line up with the existing screw holes in the metal front plate. Stripping a GoPro removes the battery, waterproof housing and other unneeded electronics, which cuts 65% of its weight while keeping the same video quality.

On a 4S 850 mAh LiPo the drone flies for 20 minutes while shooting 4K video, with a range of over {% include u.html ch="2.4 km" us="1.5 miles" %}. I tried a 4S1P 18650 Li-ion pack for more endurance, but it was too heavy. At 247 g all-up it stays under 250 g, below the {% include u.html ch="FAA's Remote ID threshold (the same 250 g line as the EU's C0 class)" us="FAA's Remote ID threshold" %}.

<div class="figs-2" markdown="1">
{% include figure.html k="fpv-cad" alt="CAD model of the modified carbon fiber airframe." caption="The CAD model of the modified airframe." %}
{% include figure.html k="fpv-backplate" alt="CAD model of the custom GoPro backplate." caption="The custom GoPro backplate." %}
</div>

I also built a [field backpack](./fpv-field-backpack) to carry this quad and everything needed to fly it, and my 360° aerial photography rig for BV Aerials now has its own page: [DJI 360° Modification](./dji-360-modification).
