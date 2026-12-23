---
title: A room full of lights.
date: 2026-07-18
tags: graphics, shaders
featured: true
work: a-room-full-of-lights
---

I wanted to see how much depth I could get out of a few textured cubes. I gave the scene a directional light, four point lights, and a camera I could move through it.

The point lights were the part I wanted to understand. Their intensity falls off with distance, so one face of a cube can catch a light that barely reaches the next cube over. Moving the camera gives you a different view of those same surfaces.

Building it from vertex data and shaders made the connection between the code and the image easier to see. Change how a light falls off, and you can see it in the space between two cubes.
