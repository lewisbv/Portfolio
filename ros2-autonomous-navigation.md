---
layout: project
title: ROS 2 Autonomous Navigation
permalink: /ros2-autonomous-navigation
subtitle: "Coursework for AE 7785, Intro to Robotics Research, at Georgia Tech"
lede: "Custom navigation, path planning and computer vision on a TurtleBot3 in ROS 2 and Python, ending in a maze solved by reading signs on the walls."
stats:
  - big: 90%+
    small: maze-solving consistency with a KNN sign classifier and the nav stack
  - big: 95%+
    small: waypoint unit tests passed with my own controllers and state estimators
  - big: ROS 2 + OpenCV
    small: color-based object tracking and following in a ROS 2 node
---

## Final Lab

<div class="split" markdown="1">
<div markdown="1">
For the final lab, we programmed a robot to solve a maze using computer vision. The walls carry signs with left, right, and reverse arrows, and a red star marks the goal. The robot has to drive up to a wall, identify which of five signs it is looking at, and drive in the right direction.

We classified the signs with K-Nearest Neighbors (KNN) and used our own navigation code with waypoints and the nav stack. The robot solved the maze over 90% of the time in our testing, and we received full marks.
</div>
<div markdown="1">
{% include video.html drive="1X_xVj7cxtr5u9erF3JtEnIGti98PTOQL" caption="Our TurtleBot3 solving the maze in the final demonstration. Video edited by Aditya Rao." %}
</div>
</div>

## Previous Labs

<div class="split" markdown="1">
<div markdown="1">
{% include video.html drive="1xALPPej9Kyv9x5cE2qkI3go0cW5nImqL" caption="The TurtleBot3 driving through a set of waypoints with my path planning algorithm." %}
</div>
<div markdown="1">
In an earlier lab, I implemented a two-state controller that uses LiDAR and odometry data to drive through a set of waypoints while avoiding moving obstacles. It runs on the TurtleBot3 in ROS 2 and Python, with my own proportional controllers and state estimators, and passed the unit tests over 95% of the time.
</div>
</div>

<div class="split" markdown="1">
<div markdown="1">
In another lab, I built an object tracker in OpenCV and ran it in a ROS 2 node, so the TurtleBot3 could follow an object of a given color at a safe distance.
</div>
<div markdown="1">
{% include video.html drive="1may0oPFX3WJG5qUYLXvQWaSTbD68NXQ7" caption="The TurtleBot3 tracking and following an object." %}
</div>
</div>

<div class="more reveal" markdown="1">
## More Information

The Python code for this project is on my [GitHub](https://github.com/lewisbv?tab=repositories).
</div>
