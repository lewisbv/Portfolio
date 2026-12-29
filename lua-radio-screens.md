---
layout: project
title: Lua Radio Screens
permalink: /lua-radio-screens
subtitle: "Custom screens for my two FPV radios that show video channel, transmitter power, battery and link quality. I designed and tested them. An AI assistant, Claude, wrote the code."
description: Custom Lua telemetry screens for two FPV radios, designed and tested by me and written with an AI assistant.
og_image: lua-dials-still
---

{% include figure.html k="lua-dials" alt="Animated radio screen with two large dials. The left one turns through channels R1 to R8 and the right one switches between 25 mW and high power. Two small arcs between them show link quality and battery voltage." caption="The dials screen for the Taranis QX7, running in a custom simulator built for this project. The left knob changes the video channel, the right knob changes the power, and the middle shows link quality and battery." %}

## What It Does

I fly FPV drones with two radios, a FrSky Taranis QX7 and a TBS Tango 2. Changing the video channel or transmitter power normally means working through a menu in the goggles. The QX7 has two knobs, so I set them up to do it instead.

The left knob picks one of the eight Raceband channels. The right knob switches between 25 mW and the highest power the video transmitter allows. The radio sends the knob positions to the drone over TBS Crossfire, and Betaflight, the drone's flight software, passes the change to the video transmitter over SmartAudio.

I also wanted the radio to show what I had picked. The Lua scripts run on the radio and use the same knob ranges as the drone, so the screen shows the channel and power the knobs are asking for. They also show the drone's battery voltage, the radio's own battery and the link quality.

## The Screens

These were recorded in the custom simulator, which runs the scripts in a web browser. There is more on it [below](#built-with-ai).

<div class="figs-2" markdown="1">
{% include figure.html k="lua-dquad" alt="Animated radio screen: a small quadcopter's propellers spin up next to the channel, power, link quality and battery readouts." caption="QX7: the propellers spin up when the drone is armed. In crash flip mode, only the motors the right stick points at spin, and they spin backwards." %}
{% include figure.html k="lua-donk" alt="Animated radio screen with switch states along the top, channel R5, 25 mW, battery readouts, and a circle filled with moving wave lines." caption="QX7: the same readouts with a moving wave pattern. The top row shows the arm, flight mode, beeper and crash flip switches." %}
{% include figure.html k="lua-tdonk" alt="Tango 2 screen with ARM/ACRO, 24.6 volts, 6S 4.10, link quality 97 and a wave animation." caption="Tango 2: this radio has no knobs, so the space goes to larger battery and link quality readouts." %}
{% include figure.html k="lua-tquad" alt="Tango 2 screen with ARM/ANGL, battery and link quality readouts and a large quadcopter with spinning propellers." caption="Tango 2: the quad version." %}
</div>

<div class="todo-only" markdown="1">
## On the Radio

{% include figure.html k="lua-radio-video" todo="video of the real radio: turning the knobs, arming, the screens changing" alt="The screens running on the radio" %}
</div>

## Built with AI

I didn't write this code. Claude wrote all of the Lua. I decided what each screen should show, drew a mockup, and loaded the scripts onto the radios. Then I sent back photos, error messages and changes, often down to moving a number by one pixel.

Later versions were checked in the custom simulator before they went on a radio. The simulator was also built with AI. It runs the scripts in a web browser with the QX7's 128 × 64 pixel screen and its real fonts, and has sliders for the sticks and knobs. The screen images on this page come from the simulator.

{% include figure.html k="lua-simulator" alt="The simulator in a web browser: the dials screen on the left, with sliders for sticks and pots, switch menus and telemetry values on the right." caption="The simulator running the dials screen. Moving a slider has the same effect as turning a knob on the radio." %}

## What Needed Fixing

- **Processing limit.** The radio stops any script that does too much work per refresh, and the first dials screen got shut off after running for a while. The ring shapes are now worked out ahead of time, so the radio only has to draw them.
- **Broken lines.** The QX7 flips a pixel when something is drawn over it, so overlapping lines erased each other and the dials looked dotted. Drawing in solid black fixed it.
- **Knob dead zones.** The ends of the knobs' travel barely register. I tuned the ranges by feel until the channels were spread out evenly, with channel 8 at the very end of the turn.
- **Starting on the wrong channel.** Before the radio connects, the drone reads both knobs as centered, which put it on channel 4 at high power. The center is now a small gap that does nothing, so the drone starts on channel 1 at 25 mW.
- **Locked after arming.** Betaflight stops listening to the knobs once the drone has been armed, until the battery is unplugged. A bumped knob can't change the video channel in flight, but I have to set the channel before I take off.
