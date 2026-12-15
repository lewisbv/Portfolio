---
layout: project
title: ROS2 Autonomous Navigation
permalink: /ros2-autonomous-navigation
subtitle: Completed for AE7785 Intro to Robotics Research, I implemented various custom navigation and computer vision algorithms on a TurtleBot3
lede: "Custom navigation, path planning and computer vision on a TurtleBot3 in ROS 2 and Python, ending in a maze solved by reading signs on the walls."
stats:
  - big: 90%+
    small: maze-solving consistency with a KNN sign classifier and the nav stack
  - big: 95%+
    small: waypoint unit tests passed with my own controllers and state estimators
  - big: ROS 2 + OpenCV
    small: colour-based object tracking and following in a ROS 2 node
---

## Final Lab

<div class="split" markdown="1">
<div markdown="1">
For the final lab in this class we were tasked with programming a maze solver using computer vision. Each wall segment is marked with varying left, right, and reverse arrows with a red star to mark the goal. In order to receive full credit, the robot must drive up to a wall, correctly identify the one of five possible signs and then drive in the appropriate direction.

In order to implement this program we used a K-Nearest-Neighbors (KNN) approach to characterize the signs and custom navigation code using waypoints and the nav stack. We achieved full marks and over 90% consistency in our testing.
</div>
<div markdown="1">
{% include video.html drive="1X_xVj7cxtr5u9erF3JtEnIGti98PTOQL" caption="This video shows the final demonstration of our TurtleBot3 solving a maze using a KNN vision model and the navigation stack. Credit to Aditya Rao for putting together this video." %}
</div>
</div>

## Previous Labs

<div class="split" markdown="1">
<div markdown="1">
{% include video.html drive="1xALPPej9Kyv9x5cE2qkI3go0cW5nImqL" caption="This video shows the TurtleBot3 driving through a given set of waypoints using my custom path planning algorithm." %}
</div>
<div markdown="1">
Previously, I had implemented a two-state controller that processes LiDAR and odometry data in order to complete a given set of waypoints while avoiding dynamic objects placed in its environment. The algorithm is running locally on the TurtleBot3 using ROS2 and Python, built using custom proportional controllers and state estimators. This implementation passed all given unit tests with over 95% consistency.
</div>
</div>

<div class="split" markdown="1">
<div markdown="1">
During previous assignments in this class I implemented custom image-based object tracking using OpenCV and embedded this tracking in a ROS2 environment enabling a TurtleBot3 to safely track and follow an object of a given color.

For future work in this class I plan on implementing more complex path planning algorithms in order to traverse mazes and other obstacles. I also plan on experimenting with Simultaneous Localization and Mapping (SLAM) to improve the algorithm's performance and further challenge my abilities.
</div>
<div markdown="1">
{% include video.html drive="1may0oPFX3WJG5qUYLXvQWaSTbD68NXQ7" caption="This video features the object tracking algorithm." %}
</div>
</div>

<div class="more reveal" markdown="1">
## More Information

Please feel free to explore the Python files I created during this project on my [GitHub](https://github.com/lewisbv?tab=repositories).
</div>
