---
layout: project
title: Starting Block Optimization
permalink: /starting-block-optimization
subtitle: "A team of 8 engineers tested which starting block angle gives a sprinter the most acceleration, for ME 070 Instruments and Experiments"
gallery:
  - k: block-1
    alt: "Diagram of a sprinter leaving the blocks, with the force from the block passing through the center of mass."
  - k: block-2
    alt: The Arduino and battery being packed into the pouch strapped to a runner's back.
  - k: block-3
    alt: A sprinter set in the starting blocks on the Tufts outdoor track.
stats:
  - big: 45°
    small: the block angle with the highest average acceleration of the three we tested
  - big: 10 m trials
    small: torso angle and acceleration streamed live over WiFi to LabVIEW
  - big: 8 engineers
    small: ME 070 Instruments and Experiments at Tufts University
---

<div class="prose-center center reveal" markdown="1">
We spent a semester testing one hypothesis: a sprinter accelerates fastest when the block is angled so that its push passes through their center of mass.

Four sprinters from the Tufts women's track team ran starts at 45°, 52.5° and 75° with an Arduino and IMU strapped to their backs. We watched the data live in LabVIEW and analyzed it in MATLAB. The 45° angle gave the highest average acceleration and was significantly better than 52.5°, but its lead over 75° was too small to be statistically significant.
</div>

## How we made it

<div class="split" markdown="1">
<div markdown="1">
I worked on this with [Maddie Albert](https://www.linkedin.com/in/maddiealbert12/), [Jonah D’Alessandro](https://www.linkedin.com/in/jonah-d-alessandro-8061411aa/), [Jaclyn Domenech](https://www.linkedin.com/in/jaclyndomenech/), [Omar El-Zayat](https://www.linkedin.com/in/omar-el-zayat/), [Jeremy Newman](https://www.linkedin.com/in/jeremy-newman-554a481bb/), [Annika Schaad](https://www.linkedin.com/in/annika-schaad/), and [Andrew Skrzypczak](https://www.linkedin.com/in/andrew-skrzypczak-5877741b7/).

Each trial was a 10 m start. We recorded the angle of the sprinter's torso relative to the ground, calibrated from their starting position, and sent the data over WiFi to a laptop running LabVIEW, using code written by Felix Huang. LabVIEW showed the sprinter as a two-link skeleton whose chest angle moved with the data.

We cleaned up the data and compared the angles with paired t-tests in MATLAB. The full report below has the detailed analysis.
</div>
<div markdown="1">
{% include figure.html k="block-electronics" alt="The Arduino, IMU and wireless electronics used in the experiment." caption="The electronics used in the experiment" %}
</div>
</div>

<div class="figs-2">
<figure class="fig reveal"><a href="./assets/docs/Starting-Block-Slides.pdf"><img src="{% include src.html k='block-slides' %}" alt="Title slide: The Impact of Starting Block Angle on Acceleration of Sprinters." width="1200" height="675" loading="lazy"></a><figcaption><a href="./assets/docs/Starting-Block-Slides.pdf">Our final presentation (PDF, 19 slides)</a></figcaption></figure>
<figure class="fig reveal"><a href="./assets/docs/Starting-Block-Report.pdf"><img src="{% include src.html k='block-report' %}" alt="Report cover: Effect of Starting Block Angle on Peak Acceleration of a Sprinter." width="1200" height="675" loading="lazy"></a><figcaption><a href="./assets/docs/Starting-Block-Report.pdf">The full report (PDF, 37 pages)</a></figcaption></figure>
</div>
