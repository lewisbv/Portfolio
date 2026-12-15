---
layout: project
title: Starting Block Optimization
permalink: /starting-block-optimization
subtitle: Completed for ME 070 Instruments and Experiments, a team of 8 engineers sought to optimize the angle of a starting block to maximize a sprinter's acceleration
gallery:
  - k: block-1
    alt: A sprinter in the starting blocks with an IMU strapped to their back.
  - k: block-2
    alt: The adjustable starting block test setup.
  - k: block-3
    alt: Test data from the starting block experiment.
stats:
  - big: 45°
    small: the starting block angle that gave the highest acceleration
  - big: 10 m trials
    small: torso angle and acceleration streamed live over WiFi to LabVIEW
  - big: 8 engineers
    small: ME 070 Instruments and Experiments at Tufts University
---

<div class="prose-center center reveal" markdown="1">
This project was a semester long investigation based on the hypothesis that angling the starting block such that the normal force vector passed through the sprinter's center of mass would result in the highest acceleration.

Using an Arduino and IMU strapped to the sprinter's back, LabVIEW code to analyze the data in real-time, and MATLAB to conduct further analysis, it was determined that 45° was the optimal starting angle.
</div>

## How we made it

<div class="split" markdown="1">
<div markdown="1">
This project was made possible with the help of [Maddie Albert](https://www.linkedin.com/in/maddiealbert12/), Jonah D’Alessandro, Jaclyn Domenech, Omar El-Zayat, Jeremy Newman, Annika Schaad, and Andrew Skrzypczak. Each test trial was conducted over a 10 meter distance while recording the angle of the sprinter's torso relative to the ground via a calibrated starting position. Data collection was communicated via WiFi using code written by Felix Huang to a laptop running LabVIEW. A model of the sprinter was computed using the calculated chest angle and linear acceleration, which was ultimately visualized by a two link skeleton with a chest angle that changes relative to the ground. After cleaning up the data and passing it through a paired t-test via MATLAB we were able to determine our results. Please review the full report attached below for the detailed analysis.
</div>
<div markdown="1">
{% include figure.html k="block-electronics" alt="The Arduino, IMU and wireless electronics used in the experiment." caption="The electronics used in the experiment" %}
</div>
</div>

<div class="figs-2">
<figure class="fig reveal"><div class="embed"><iframe src="https://docs.google.com/presentation/d/1NzbMh6hirk3zhY7or5DtepdGDRhD49I_YCg6IJQ3O2M/embed" title="Final presentation" loading="lazy" style="height:380px"></iframe></div><figcaption>The project final presentation given at the end of the class</figcaption></figure>
<figure class="fig reveal"><div class="embed"><iframe src="https://docs.google.com/document/d/1dEtU8oSa0tU3K9jmpDhLG35qfyb6vkw_UBhzzS1q5TY/preview" title="Full report" loading="lazy" style="height:380px"></iframe></div><figcaption>The full report</figcaption></figure>
</div>
