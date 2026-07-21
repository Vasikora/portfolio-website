---
order: 2
title: Raspberry Pi Pico 2 Smart Desk Presence Monitor
shortTitle: Smart Desk Presence Monitor
year: "2026"
discipline: Embedded systems concept
status: In development
statusTone: development
visual: console
summary: An embedded desk-monitor concept intended to sense when someone is present and create a more comfortable workspace through automatic status and lighting behavior. The current repository documents the first verified milestone—bringing up and identifying the MicroPython runtime on the Pico 2.
repository: https://github.com/Vasikora/pico2-smart-desk-presence-monitor
technologies:
  - Raspberry Pi Pico 2
  - MicroPython
  - Sensor evaluation
  - State modeling
  - Hardware prototyping
  - PyCharm
metrics:
  - value: "01"
    label: verified milestone
  - value: "Pico 2"
    label: target platform
  - value: "R&D"
    label: project phase
story:
  - label: Goal
    copy: Create a desk system that can infer presence and support a comfortable workspace with automatic status and lighting behavior.
  - label: Current work
    copy: Verified the Pico 2 execution environment and captured implementation, version, and board identification as the project’s bring-up baseline.
  - label: Engineering focus
    copy: The next phase is sensor selection, detection-state definition, calibration planning, and repeatable transition testing before feature claims are made.
nextSteps:
  - Compare candidate presence sensors and define measurable selection criteria.
  - Specify occupied, away, uncertain, and fault states before implementing outputs.
  - Build a calibration and false-trigger test plan for real desk conditions.
---
