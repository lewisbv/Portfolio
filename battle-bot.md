---
layout: project
title: Battle Bot
permalink: /battle-bot
subtitle: A spinning blade style battle bot powered by drone electronics
gallery:
  - k: battlebot-1
    alt: The reversible battle bot with its spinning aluminum blade.
gallery_caption: This battle bot is reversible (anti-flipping) and uses a separate 6S 1300 mAh flight battery just for the weapon.
lede: "A reversible spinning-blade battle bot whose weapon runs on drone hardware: a 7-inch-prop brushless motor, its own ESC, flight controller and 6S battery."
stats:
  - big: 6S 1300 mAh
    small: a separate flight battery just for the weapon
  - big: Drone hardware
    small: brushless motor, ESC, flight controller and radio for the weapon
  - big: Reversible
    small: drives upside down too, so it can't be flipped out of the fight
---

## Overview

This project was completed in fall of 2020 through the Robotics Club at Tufts University. The club hosted a battle bots competition, where students formed teams of four and spent the majority of the semester designing, testing and building a battle bot.

My team decided on a design incorporating a spinning weapon and a two wheel drive train. The control was powered by a Raspberry Pi and a video game controller. The weapon system was entirely separate from the locomotion, as it required higher voltage, and a PWM based communication was already in place.

I managed the design of the weapon system with parts largely sourced from drone hardware. The motor driving the weapon was a high voltage, high current brushless motor designed to power drones with 7 inch propellers. I had a spare electronic speed controller (ESC), flight controller, and receiver that I was able to implement to power and control the motor. A separate lithium polymer battery was used to supply the high voltage and meet the current demands. A standard drone radio was used to control the weapon.

To convert the motor's rotation to the weapon, a GT2 timing belt was used along with the appropriate gears. The weapon assembly was mounted on an 8 mm aluminum shaft that spins within two skateboard bearings mounted at the top and bottom of the housing. The weapon itself was constructed out of an aluminum extrusion.

<div class="figs-2" markdown="1">
{% include video.html youtube="rUCN_YK6zos" title="Battle bot video 1" %}
{% include video.html youtube="616p524KOqA" title="Battle bot video 2" %}
</div>
