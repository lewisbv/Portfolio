---
layout: project
title: Racing Drone
sitemap: false
published: false   # not built until the page is finished; delete this line to publish
permalink: /racing-drone
subtitle: "[One line: the racing quad you built.]"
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

The radio screens and the knobs that set the video channel and power have their own page: [Lua Radio Screens](./lua-radio-screens).
