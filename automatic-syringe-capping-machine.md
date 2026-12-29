---
layout: project
title: Automatic Syringe Capping Machine
permalink: /automatic-syringe-capping-machine
subtitle: "Senior design project: a machine that caps syringes, so operators tire less and every cap fits tightly"
lede: "A desktop machine that caps individually filled syringes at a consistent torque, built to take over a job done by hand 1,000+ times a day."
stats:
  - big: 1,000+
    small: syringes a day capped by hand, the job this machine automates
  - big: Electronics lead
    small: wired every electromechanical system to the Raspberry Pi
  - big: 4-person team
    small: ME 74 Senior Design at Tufts University
---

<div class="gallery">
{% include figure.html k="syringe-1" alt="The automatic syringe capping machine built from aluminum extrusion, with a cap hopper and laser-cut acrylic parts." %}
{% include figure.html k="syringe-2" alt="The machine from above, with the cap hopper on the right and the capping mechanism on the left." %}
{% include video.html youtube="MAb5qZI3mT8" caption="The complete process of capping a syringe with our machine." %}
</div>

## Overview

<div class="split" markdown="1">
<div markdown="1">
I built this for ME 74 Senior Design with [Thomas Wiesenberg](https://www.linkedin.com/in/tom-wiesenberg-4767981b2/), [Kelly MacDonald](https://www.linkedin.com/in/kelly--macdonald/), and [Maddie Albert](https://www.linkedin.com/in/maddiealbert12/). The machine sits on an operator's desk and takes filled syringes one at a time, with a hopper full of caps. It tightens each cap to a consistent torque and drops the syringe into a collection bin.

The goal was to automate a job done by hand 1,000+ times a day, with a design that is cheap and easy to reproduce. A torque sensor was out of our budget, so we measured the motor's current instead to tell when a cap was tight.

As the electronics lead of this project, I wired all the electromechanical systems to the Raspberry Pi that runs the machine. I also designed some of the mechanical parts, such as the syringe locking mechanism and the indexing gear (the laser-cut acrylic parts).

After graduating, I joined Pulpdent as a manufacturing engineer and built a production prototype of this machine there. It is a prototype and isn't in production use.
</div>
<div markdown="1">
{% include video.html youtube="siH7NKeX0cA" caption="How the machine works and how an operator uses it (2 minutes)." %}
</div>
</div>

<div class="more reveal" markdown="1">
## More Information

The full report covers the subsystems, the reasons behind the design, and the challenges. If it is slow to load here, [open the report on Google Drive](https://drive.google.com/file/d/1nr1nShCTw1faIdANYAl4X7QbInyDVrDV/view).

<div class="embed"><iframe src="https://drive.google.com/file/d/1nr1nShCTw1faIdANYAl4X7QbInyDVrDV/preview" title="Senior design report" loading="lazy"></iframe></div>
</div>
