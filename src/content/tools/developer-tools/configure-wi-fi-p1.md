---
title: Configure Wi-Fi (P1/Photon 1/Spark Core)
columns: two
layout: commonTwo.hbs
description: Configure P1, Photon 1, or Spark Core Wi-Fi using USB serial
includeDefinitions: [api-helper, wifi-serial]
---

# {{title}}

*For P1, Photon 1, and Spark Core*

This tool sets Wi-Fi credentials on older Wi-Fi devices using USB serial (CDC) and the Web Serial API. 
It uses the same listening mode `w` command as the Particle CLI `particle serial wifi` command.

If you have an M-SoM, P2, Photon 2, or Argon, use the [Configure Wi-Fi tool](/tools/developer-tools/configure-wi-fi/) instead.

{{> wifi-serial }}

## Requirements

- Chrome or Edge (version 89 or later), Opera (version 76 or later), or Firefox (version 151 or later) on Windows, Mac, Linux, or Chromebook. The Web Serial API is not available in Safari or on iOS.
- The device must be in listening mode (blinking dark blue on the Photon and P1, blinking blue on the Spark Core).
- You must enter the SSID and security type manually. These devices do not support scanning for networks over USB serial. 
- The SSID and password are case-sensitive. The Photon, P1, and Spark Core only support 2.4 GHz Wi-Fi networks.
- WPA/WPA2 Enterprise networks are not supported by this tool; use the Particle CLI instead.
- The USB serial port can only be used by one program at a time. Close any serial monitor programs before using this tool.

If the device does not respond, make sure it is in listening mode, then disconnect and connect again.
