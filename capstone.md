---
layout: project
title: Multi-Drone Autonomy & Airborne Motion Capture
permalink: /capstone
subtitle: M.S. capstone and graduate research, LUNAR Lab, Georgia Tech (Prof. Lu Gan)
dates: January 2026 – Present
lede: A four-drone autonomous fleet that flies without GPS, and the airborne infrared motion capture system I'm building on top of it.
description: A four-drone GPS-free autonomous fleet and the airborne infrared motion capture system built on top of it. M.S. capstone, LUNAR Lab, Georgia Tech.
og_image: capstone-hero
---

<div class="split wide-left" markdown="1">
<div markdown="1">
{% include figure.html k="capstone-hero" alt="Four black 7-inch quadcopters with forward-facing depth cameras, flying over an outdoor test field." caption="Four 7-inch quadcopters during an outdoor multi-drone test." %}
</div>
<div markdown="1">
## Overview

In the LUNAR Lab I work on an open-source multi-drone system for decentralized autonomous exploration: four 7-inch quadcopters that localize with onboard visual-inertial odometry, build maps, and coordinate over LoRa and WiFi. I lead the hardware and electronics for the fleet and wrote the software that lets PX4 fly on vision instead of GPS.

My M.S. capstone uses the same fleet for a new job: motion capture that follows the subject. Instead of fixed cameras in a lab, IR cameras on three to four drones track reflective or LED markers, so we can get ground truth for experiments like a Unitree G1 humanoid walking outside the mocap room. Indoors, every result is checked against a Vicon system. A journal paper on the fleet, co-authored with the lab, is in preparation.
</div>
</div>

<div class="stats reveal">
  <div><b>4 drones</b><span>autonomous quadcopters, 1.87 kg takeoff mass, GPS-free flight</span></div>
  <div><b>0.066 px</b><span>(0.07 mm) marker centroid noise measured on my IR bench rig at 1 m</span></div>
  <div><b>2–6 mm</b><span>simulated marker error with reference markers, down from 3–9 cm with raw drone poses</span></div>
</div>

{% include figure.html k="capstone-cad" class="plain" alt="Assembled and exploded CAD views of a 7-inch quadcopter with 14 numbered parts: carbon RJX Mark4 frame, 7x4.5 in propellers, 1300KV motors, 35 A speed controllers, 3D-printed computer case, Jetson Orin NX, Cube Orange+ autopilot, LoRa radio, damped camera mount, RealSense D435i, 3D-printed landing gear and battery mount, optional downward rangefinder, and 4S 5200 mAh battery." caption="One of four identical 7-inch quadcopters in the fleet, shown assembled and exploded, carrying a Jetson Orin NX, a Cube Orange+ running PX4, a RealSense D435i and a LoRa radio on custom 3D-printed mounts, with an optional downward rangefinder." %}

## The Fleet: My Role

Each drone carries a Jetson Orin NX, an Intel RealSense D435i, a Cube Orange+ flight controller running PX4, and a LoRa radio. A downward rangefinder can be added as an option, but flight doesn't need it. The fleet architecture, mapping, and LoRa link are led by PhD student Sandilya Garimella. My contributions:

- **Vision-based flight.** I wrote the ROS 2 bridge that feeds NVIDIA cuVSLAM pose estimates into PX4's EKF2. This lets the drones hold position on vision alone, indoors and outdoors, with no GPS.
- **Flight mode logic.** The pilot arms manually, the drone switches to offboard control automatically once it has a position lock, and takeoff and landing are autonomous.
- **Hot-swap battery loom.** A parallel battery harness lets us swap packs between flights without rebooting the Jetson, so the autonomy stack keeps running.
- **Hardware and integration.** I designed, 3D printed, and repaired camera mounts, landing gear, and structures across the fleet, and I debug wiring and integration across the Jetson, PX4, RealSense, and LoRa subsystems.
- **Flight testing.** I plan and run outdoor multi-drone tests on an obstacle course with one safety pilot per drone, recorded with air-to-air video for post-flight analysis.

<div class="figs-2" markdown="1">
{% include video.html youtube="zxq09oZSshQ" title="Multi-drone flight test" %}
{% include figure.html k="capstone-fleet-drone" alt="One of the fleet's quadcopters on a folding table at the outdoor test site, next to a laptop and spare batteries." caption="A fleet drone at the outdoor test site, ready for a flight." %}
</div>

{% include figure.html k="capstone-stack" class="narrow" alt="Block diagram of one vehicle. On the Jetson Orin NX, a RealSense driver feeds cuVSLAM, whose odometry goes to PX4's EKF2 on the Cube Orange+ along with IMU data and optional rangefinder height. nvblox mapping, frontier selection and a path planner send setpoints to the flight controller. Maps go to peer drones over a WiFi mesh, and poses and frontier claims go over a LoRa radio." caption="Each vehicle's autonomy stack: cuVSLAM odometry feeds PX4's EKF2 for GPS-free flight, while nvblox mapping, frontier selection and path planning share maps over WiFi and coordinate over LoRa." %}

## Capstone: Airborne IR Motion Capture

### Why put the cameras on drones?

Fixed tripods give better accuracy wherever you can set them up, and indoors Vicon is still the reference. Drones make sense when the capture area moves or can't be prepared ahead of time, like a humanoid walking a long outdoor route. The drones follow the subject and reposition to keep markers in view.

I chose markers over markerless pose estimation because a marker is a well-defined point that Vicon can track at the same time, so I can measure my error directly. Earlier aerial mocap work either used two drones with all computation on a desktop PC and reached about 2 cm (Flycon), or was markerless and GPS-based (AirCap). My system uses three to four drones with onboard GPS-free state estimation and reference markers, and exposures will be triggered from the fleet's LoRa beacon so all cameras fire together. The main new piece is planning drone viewpoints using the fleet's own map, so the drones keep good accuracy while avoiding obstacles.

### Error model: what actually limits accuracy

Before building hardware, I wrote a Monte Carlo simulation of multi-drone marker triangulation to find where the error comes from. The answer was clear: drone attitude error dominates. One degree of attitude error yields about 9 cm of marker error, and raw cuVSLAM poses give 3–9 cm overall. Marker detection is not the bottleneck.

That result shaped the design. The estimator solves for drone poses and marker positions together, and indoors, fixed reference markers on the walls anchor the drone poses. In simulation that brings marker error down to about 2–6 mm, and once poses are re-solved from the wall markers, the error stays flat at about 1.8 mm however bad the drone's attitude estimate is. The same model showed that a 0.1° flex in the camera mount at 4 m causes about 9 mm of error, which will guide where the IR camera mounts on the drone.

{% include figure.html k="capstone-error-model" class="plain" alt="Bar chart of marker error by source, from under 1 mm for pixel noise to 88 mm for raw drone poses at 1° attitude error, and a line chart where raw-pose error rises from 22 to 125 mm while wall-marker error stays near 2 mm." caption="Simulated marker error by source (left) and vs. drone attitude error (right). Re-solving camera poses from fixed wall markers removes the dependence on drone attitude." %}

### Bench results

To check the detection side, I built an IR camera bench rig: a 1 MP global-shutter camera, 850 nm LED illumination, and a matching bandpass filter. Over 3,000 frames at 1 m, the marker centroid noise was 0.066 px, or 0.07 mm, down from 0.30 px before I raised the LED power. This was a static test with large dots and no drone vibration, so noise will be higher at longer range and in flight. It also confirms the error model. Drone pose error, not detection, sets the accuracy limit: pixel noise alone gives under 1 mm, while raw drone poses give 3–9 cm.

<div class="figs-2" markdown="1">
{% include figure.html k="capstone-bench-rig" alt="Bench test setup: a small global-shutter camera with an IR illuminator, mounted on a tumbler on a desk and aimed across the room." caption="IR bench rig: 1 MP global-shutter camera, 850 nm LED illumination and bandpass filter." %}
{% include figure.html k="capstone-marker-target" alt="Nine round retroreflective markers stuck to a wall in a scattered pattern, used as the bench test target." caption="The nine-marker target on the wall, used for the bench runs." %}
</div>

{% include figure.html k="capstone-bench" class="plain" alt="Left, a crop of a raw infrared frame at 1 m with each marker's jitter labeled. Right, a strip plot of per-marker centroid standard deviation for three runs, with medians of 0.295, 0.066 and 0.206 pixels." caption="Centroid jitter for 9 markers over 30 s runs. More LED power brought 1 m jitter from 0.30 to 0.066 px (≈0.07 mm). The 1.73 m run is an upper bound: dots were saturated and the mount crept slightly." %}

### Synchronization

Each drone's exposures need to line up in time. The fleet's LoRa sync has 1.22 ms of packet jitter, measured by Garimella et al. in the fleet paper. In my simulation that is about 3 mm of error on a foot moving at 4 m/s, which is good enough for a first version. Next I'll measure the actual trigger alignment between drones with a logic analyzer.

### Estimation roadmap

The estimation pipeline builds up in steps, each a least-squares problem on reprojection error:

1. Triangulation with fixed drone poses
2. Joint bundle adjustment of drone poses and markers
3. Sliding-window factor graph for real-time tracking

At each step I measure marker error against Vicon, so the gain from each step is clear.

{% include figure.html k="capstone-roadmap" class="plain" alt="Three boxes in sequence: triangulation (simulated 3–9 cm), joint bundle adjustment (about 2–6 mm), sliding-window graph (to be measured)." caption="The estimation roadmap, with the simulated accuracy of each step. Each step will be measured against Vicon in flight." %}

### What's next

- **January:** bench tests at 3–4 m, IR camera head mounted on the drones, and hardware-triggered exposures across drones
- **Spring:** multi-drone flights in Georgia Tech's Aerospace Flight Lab with marker error measured against Vicon at each estimation step
- **Full goal:** compare the accuracy-aware viewpoint planner against simpler baselines on a cluttered course, using the G1 humanoid as the first subject

<div class="more reveal" markdown="1">
## More Information

- Journal paper on the fleet: in preparation
- [LUNAR Lab, Georgia Tech](https://sites.gatech.edu/lunarlab) · [Prof. Lu Gan](https://sites.gatech.edu/lunarlab/lgan)
- My code and projects on [GitHub](https://github.com/lewisbv)
{%- if site.show_todos %}
- {% include todo.html t="[Midpoint review slides (PDF): export the 13-slide deck as a PDF, add it to assets/docs/, and link it here]" %}
{%- endif %}
</div>
