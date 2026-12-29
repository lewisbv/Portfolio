---
layout: project
title: Racing Drone
sitemap: false
published: false   # not built until the page is finished; delete this line to publish
permalink: /racing-drone
subtitle: "[One line: the racing quad you built and the custom radio telemetry and VTX control you wrote for it.]"
gallery:
  - k: racing-hero
    todo: a photo of the racing drone
    alt: "[Describe the photo]"
---
{% comment %}When finished: remove hidden: true in _data/projects.yml and point the link at the bottom of fpv-field-backpack.md here.{% endcomment %}

## The Build

{% include todo.html t="[Frame, motors, ESC, flight controller, camera and VTX; why you chose them; how you built and tuned it (Betaflight settings, rates, filters).]" %}

<div class="figs-2" markdown="1">
{% include figure.html k="racing-build-1" todo="the build on the bench, wiring or soldering" alt="[Describe the photo]" caption="[Caption]" %}
{% include figure.html k="racing-build-2" todo="the finished quad" alt="[Describe the photo]" caption="[Caption]" %}
</div>

## Custom Telemetry Lua Scripts

{% include todo.html t="[What the EdgeTX/OpenTX Lua scripts show on the radio screen, which telemetry they read, and why the stock screens weren't enough.]" %}

## VTX Channels on the Radio's Pots

{% include todo.html t="[How turning a pot on the radio changes the video transmitter's channel or power, how that reaches the VTX (SmartAudio/Tramp through the flight controller?), and why it helps at races.]" %}

{% include figure.html k="racing-radio" todo="the radio screen running your telemetry script" alt="[Describe the photo]" caption="[Caption]" class="narrow" %}

## Code

{% include todo.html t="[Link to the scripts on GitHub.]" %}
