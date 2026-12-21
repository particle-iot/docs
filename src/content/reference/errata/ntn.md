---
title: NTN known limitations
columns: two
layout: commonTwo.hbs
description: NTN satellite known limitations
---

# {{title}}

{{box op="start" cssClass="boxed warningBox"}}
Satellite (NTN) connectivity and the Constrained Device Service are in beta, for evaluating NTN and developing your application, not for production. Data sent over NTN with the Blueprint is not encrypted, so do not send sensitive data. Device OS 7, coming soon, adds OS-level support for NTN and the Constrained Device Service.
{{box op="end"}}

- NTN payloads are not encrypted at this time
- NTN connectivity is in beta, for development and testing only
- NTN Satellite currently works as a backup on a device that has already registered on cellular
- Every NTN message counts toward your satellite data operations
- Each NTN SIM has a data cap during the beta

## Additional resources

- [M635e getting started](https://developer.particle.io/msom/setup/m635e-setup)
- [M635e datasheet](/reference/datasheets/m-series/m635e-datasheet/)
- [NTN troubleshooting](/troubleshooting/connectivity/ntn-troubleshooting/)

Built-in support for NTN is expected in Device OS 7.0. You can use NTN functionality on current versions
of Device OS using the firmware in the [NTN blueprint](https://github.com/particle-iot/blueprint-m635e-ntn). This software
is installed automatically if you set up your M635e at [setup.particle.io/](https://setup.particle.io/).
