---
order: 1
title: Raspberry Pi Pico 2 Air Quality Event Monitor
shortTitle: Air Quality Event Monitor
year: "2026"
discipline: Embedded systems
status: Validated prototype
statusTone: validated
visual: prototype
summary: A MicroPython environmental monitor that learns a room-specific baseline, detects meaningful humidity and gas-resistance changes, and communicates state through an OLED, LEDs, a buzzer, and serial telemetry.
repository: https://github.com/Vasikora/pico2-air-quality-monitor
technologies:
  - Raspberry Pi Pico 2
  - MicroPython
  - BME688
  - I²C + GPIO
  - SSD1306 OLED
  - PlantUML
  - Thonny
metrics:
  - value: "15"
    label: baseline samples
  - value: "1 s"
    label: sample interval
  - value: "5 s"
    label: stable recovery
story:
  - label: Challenge
    copy: Identify whether unexpected behavior came from firmware, wiring, communication interfaces, or a physical component while keeping the system feedback understandable.
  - label: Design
    copy: Built the monitor step by step, then combined baseline-relative detection, alert precedence, separate entry and recovery thresholds, timed recovery, and explicit system states.
  - label: Validation
    copy: Recorded tests captured Normal → Spike Detected → Alert → Recovery behavior and matched the configured humidity thresholds.
nextSteps:
  - Add timestamped data logging and long-duration repeatability tests.
  - Evaluate rolling statistics for additional sensor-noise rejection.
  - Move the prototype from breadboard wiring toward an enclosed or PCB-based build.
---
