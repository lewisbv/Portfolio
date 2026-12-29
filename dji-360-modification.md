---
layout: project
title: DJI 360° Modification
permalink: /dji-360-modification
subtitle: "A DJI Phantom carrying a second, 360° camera above its propellers, so every aerial photo could be stitched into a full sphere for my business, BV Aerials."
lede: "A drone's own camera can't see above the propellers, which leaves about a third of a 360° image missing. I added a second camera on top, built the mount for it, and stitched the two views together."
og_image: dji-360-drone
stats:
  - big: 106 g
    small: Xiaomi Mi Sphere 360° camera, chosen for its low weight and cost
  - big: 20+ photos
    small: from the drone's camera, merged with the 360° still into one sphere
  - big: Real estate
    small: a commercial virtual tour for a broker, viewable in a VR headset
---

<div class="split" markdown="1">
<div markdown="1">
## The Problem

Cameras on drones point at the horizon. The gimbal can tilt down, but the drone body and propellers block everything above it, so about a third of a full 360° view is missing. Seeing in every direction needs a second camera above the propellers, a mount that survives flight, and software to merge the two images into one.
</div>
<div markdown="1">
{% include figure.html k="dji-360-drone" alt="A white DJI Phantom with a small black 360° camera mounted on top of its body." caption="The Mi Sphere 360° camera mounted on top of the Phantom." %}
</div>
</div>

## The Mount

The mounting plate was the most important part. The camera screws onto a standard 1/4 in tripod thread, so the drone needed a matching screw on top of its fuselage. The mount had to be stiff and grippy enough for wind and aggressive flying, but also removable so the drone could go back to normal use.

The first prototype used about half a dozen spare parts. It was bulky, and its base wasn't soft or grippy enough. The final design is a GoPro adhesive mount on a custom layered base: the grey adhesive layer channelled for a cable tie, a thin sheet of white polycarbonate for a hard sleeve, and black synthetic rubber on top for grip. Before flying the camera, I tested the mount with dummy weights, including a water-filled housing, then flew low-altitude tests to check that the extra weight and drag didn't hurt handling.

## Stitching the Images

The Mi Sphere shoots native 360° stills, but the drone's camera below the propellers can only build a sphere by rotating in flight. I captured more than twenty photos with the drone camera, merged them with the top image into one equirectangular file (a flat projection of a sphere) in Hugin, and cleaned up the seam in Pixelmator.

{% include figure.html k="fpv-360-a" alt="Equirectangular 360° aerial photo of a beach resort, stitched from a 360 camera and drone camera images." caption="A finished 360° photo: the sky from the Mi Sphere on top, the ground from the drone's own camera." %}

## Virtual Tours

Repeating this at several spots gave a set of spheres that can be linked into a virtual tour on [Kuula](https://kuula.co/profile/bvaerials), where viewers jump from one aerial viewpoint to the next. In a Google Cardboard or other VR headset, they can look around each sphere in stereo. I used it commercially for a real estate broker, and it also suits golf courses, town marketing and other large aerial projects. The next step was a second 360° camera below the propellers for full 360° video.

{% include figure.html k="fpv-360-b" class="plain" alt="Project poster titled Immersive 360° Aerial Photography, with the problem, five steps, mount photos, the drone with its 360° camera, and a three-sphere virtual tour diagram." caption="The project poster, covering the problem, the mount, the camera, stitching and the virtual tour." %}
