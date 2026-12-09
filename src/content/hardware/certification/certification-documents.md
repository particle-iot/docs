---
title: Certification documents
layout: commonTwo.hbs
columns: two
description: Certification documents (FCC, ISED, CE, etc.) for Particle devices.
---

# {{title}}

{{#unless pdf-generation}}
{{downloadButton url="/assets/pdfs/datasheets/certification-documents.pdf"}}
{{/unless}} {{!-- pdf-generation --}}



## Argon

The Argon is not recommended for new designs and will be deprecated with the existing stock is depleted. You should use the Photon 2 instead.

{{!-- BEGIN do not edit content below, it is automatically generated 81ddccf2-774f-11eb-9439-0242ac130002 --}}

| SKU | Description | Region | Lifecycle | Replacement |
| :--- | :--- | :--- | :--- | :--- |
| ARG-AQKT | Argon Air Quality Monitor Kit [x1] | Global | Deprecated | |
| ARG-LDKT | Argon Leak Detection Kit [x1] | Global | Deprecated | |
| ARG-STRTKT | Argon Starter Kit [x1] | Global | Deprecated | |
| ARGN-H | Argon [x1] | Global | Deprecated | |
| ARGNKIT | Argon, Starter Kit  [x1] | Global | Deprecated | |
| ARGNTRAY50 | Argon, Tray [x50] | Global | Deprecated | |


{{!-- END do not edit content above, it is automatically generated 81ddccf2-774f-11eb-9439-0242ac130002 --}}

### CE (Europe) - Argon

- [Summary](/assets/pdfs/argon-ce-summary.pdf) (updated 2021-08)
- [EMC Test Report](/assets/pdfs/argon-ce-emc-test-report.pdf) (updated 2021-08)
- [RED Mesh Test Report](/assets/pdfs/argon-mesh-ce-test-report.pdf)
- [RED Wi-Fi Test Report](/assets/pdfs/argon-wifi-ce-test-report.pdf) (updated 2021-08)
- [RED NFC Test Report](/assets/pdfs/argon-nfc-ce-test-report.pdf)
- [EN-60950 Test Report](/assets/pdfs/argon-EN60950-test-report.pdf)
- [EN-62311 Test Report](/assets/pdfs/argon-EN62311-test-report.pdf) (updated 2021-08)
- [EN-62368-1 Test Report](/assets/pdfs/argon-EN62368-1.pdf) (updated 2021-08)
- [EN-62479 Test Report](/assets/pdfs/argon-EN62479-test-report.pdf) (updated 2021-08)
- [RoHS 3.0 Test Report](/assets/pdfs/argon-rohs.pdf)

### FCC (United States) - Argon

802.15.4 certification:

- FCC ID: [2AEMI-ARGN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=j56OXdnX7qhTRT%2BFJDABXg%3D%3D&fcc_id=2AEMI-ARGN)
- [Certificate of Conformity](/assets/pdfs/argon-mesh-wifi-fcc.pdf)
- [Test reports](/assets/pdfs/argon-mesh-fcc-test-report.pdf)

802.11b/g/n (Wi-Fi) certification:

- FCC ID: [2AEMI-ARGN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=j56OXdnX7qhTRT%2BFJDABXg%3D%3D&fcc_id=2AEMI-ARGN)
- [Certificate of Conformity](/assets/pdfs/argon-mesh-wifi-fcc.pdf)
- [Test reports](/assets/pdfs/argon-wifi-fcc-test-report.pdf)

NFC certification:

- FCC ID: [2AEMI-ARGN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=BIpTX7WKiovuCzJziwUi8Q%3D%3D&fcc_id=2AEMI-ARGN)
- [Certificate of Conformity](/assets/pdfs/argon-nfc-fcc.pdf)
- [Test reports](/assets/pdfs/argon-nfc-fcc-test-report.pdf)

FCC Part 15 Subpart B, Class B (sDoC):

- [Certificate of Conformity](/assets/pdfs/argon-fcc-part15b.pdf)
- [Test report](/assets/pdfs/argon-fcc-part15b-test-report.pdf)


### ISED (Canada) - Argon

- ISED: **20127-ARGN**.
- [Certificate of Conformity](/assets/pdfs/argon-ic.pdf)
- [Test Report Mesh](/assets/pdfs/argon-mesh-ic-test-report.pdf)
- [Test Report Wi-Fi](/assets/pdfs/argon-wifi-ic-test-report.pdf)
- [Test Report NFC](/assets/pdfs/argon-nfc-ic-test-report.pdf)
- [ICES-003 Issue 6:2016, Class B](/assets/pdfs/argon-fcc-part15b.pdf)
- [ICES-003 Test report](/assets/pdfs/argon-fcc-part15b-test-report.pdf)

### JRL (Japan) - Argon

- [JRL 38.24.1 Certificate of Conformity](/assets/pdfs/argon-jrl.pdf)
- [Test Report BLE](/assets/pdfs/argon-jrl-ble-test-report.pdf)
- [Test Report Wi-Fi](/assets/pdfs/argon-jrl-wifi-test-report.pdf)

### RoHS - Argon

- [RoHS 3.0 Test Reports](/assets/pdfs/argon-rohs.pdf)


## B402 and B404 B-Series SoM

All designs using the B402 and B404 should migrate to the pin and software compatible B404X. An upgrade of Device OS may be required.

{{!-- BEGIN do not edit content below, it is automatically generated 91d8b83c-76ce-11eb-9439-0242ac130002 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| B404MTY | B-Series LTE-M (NorAm, EtherSIM), Tray [x50] | NORAM | R410 | &check; | NRND | B404XMTY|
| B402MEA | B-Series LTE CAT-M1 (NorAm), [x1] | NORAM | R410 |  | Deprecated | B404XMEA|
| B402MTY | B-Series LTE CAT-M1 (NorAm), Tray [x50] | NORAM | R410 |  | Deprecated | B404XMTY|
| B404MEA | B-Series LTE-M (NorAm, EtherSIM), [x1] | NORAM | R410 | &check; | Deprecated | B404XMEA|


{{!-- END do not edit content above, it is automatically generated --}}


### CE (Europe) - B402 and B404 B-Series SoM

The B402, B404, and B404X are not certified for use in Europe at this time.

### FCC (United States) - B402 and B404 B-Series SoM

- FCC ID: [2AEMI-B402](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=Cfg6zUbOVvvGZYt7%2F%2FryRA%3D%3D&fcc_id=2AEMI-B402)
- [Grant of equipment authorization (DTS)](/assets/pdfs/b402-fcc-dts.pdf)
- [Grant of equipment authorization (PCB)](/assets/pdfs/b402-fcc-pcb.pdf)
- [Attestation 15 Subpart B, Class B (sDoC)](/assets/pdfs/b402-fcc-part15b.pdf)
- [Test report FCC Part 15 Subpart B, Class B (sDoC)](/assets/pdfs/b402-fcc-part15b-test-report.pdf)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/b402-fcc-rf-exposure.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/b402-fcc-part15c.pdf)
- [Test report FCC Part 22](/assets/pdfs/b402-fcc-part22.pdf)
- [Test report FCC Part 24](/assets/pdfs/b402-fcc-part24.pdf)
- [Test report FCC Part 27](/assets/pdfs/b402-fcc-part27.pdf)



### ISED (Canada) - B402 and B404 B-Series SoM

- ISED: **20127-B402**
- [Certificate of Conformity](/assets/pdfs/b402-ic.pdf)
- [Test Report RS-130](/assets/pdfs/b402-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/b402-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/b402-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/b402-ic-rs139.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/b402-ic-rss247-2.pdf)
- [RF Exposure Report](/assets/pdfs/b402-ic-rf-exposure.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/b402-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/b402-ic-ices003-7-test-report.pdf)

### PTCRB - B402 B-Series SoM

- [Certified Device Detail](https://www.ptcrb.com/certified-devices/device-details/?model=43054)
- EtherSIM devices (B404) do not require PTCRB certification

### RoHS - B402 and B404 B-Series SoM

- [RoHS 3.0 Test Reports](/assets/pdfs/b402-rohs3.pdf)



## B404X B-Series SoM 

{{!-- BEGIN do not edit content below, it is automatically generated 442e5625-6587-4002-9f2f-474eb9ff7927 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| B404XMEA | B-Series LTE-M (NorAm, EtherSIM), [x1] | NORAM | R510 | &check; | GA | |
| B404XMTY | B-Series LTE-M (NorAm, EtherSIM), Tray [x50] | NORAM | R510 | &check; | GA | |


{{!-- END do not edit content above, it is automatically generated --}}

{{!-- BEGIN shared-blurb 97187f95-71ec-4698-8131-fe908cac95b7 --}}
### Bluetooth - B404X B-Series SoM

- [Bluetooth](/assets/pdfs/b404x-bluetooth.pdf)

### CE (Europe) - B404X B-Series SoM 

The B404X are not certified for use in Europe at this time. The B524 (LTE Cat M1 with 2G/3G fallback) is recommended instead.

### FCC (United States) - B404X B-Series SoM 

- FCC ID: 2AEMI-B404X
- [Grant of equipment authorization (DTS)](/assets/pdfs/b404x-fcc-dts.pdf)
- [Grant of equipment authorization (PCB)](/assets/pdfs/b404x-fcc-pcb.pdf)
- [Attestation 15 Subpart B, Class B (sDoC)](/assets/pdfs/b404x-fcc-part15b.pdf)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/b404x-fcc-rf-exposure.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/b404x-fcc-part15c.pdf)
- [Test report FCC Part 22, Part 24, Part 27](/assets/pdfs/b404x-fcc-part22-24-27.pdf)


### ISED (Canada) - B404X B-Series SoM 

- ISED: **20127-B404X**
- [Certificate of Conformity](/assets/pdfs/b404x-ic.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/b404x-ic-rss247-2.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/b404x-ic-ices003-7.pdf)
- [Test Report RS-132 Issue 3, RSS-133 Issue 6, RSS-139 Issue 4](/assets/pdfs/b404x-ic-rs132.pdf)
{{!-- END shared-blurb --}}


## B504 B-Series SoM

{{!-- BEGIN shared-blurb bc4dc783-cdaa-4684-b87e-3aa6ff5f404d --}}

### FCC (United States) - B504e B-Series SoM 

- FCC ID: 2AEMI-B504
- [Grant of equipment authorization (DTS)](/assets/pdfs/b504-fcc-dts.pdf)
- [Grant of equipment authorization (PCB)](/assets/pdfs/b504-fcc-pcb.pdf)
- [Grant of equipment authorization - Part 15B Communication Receiver](/assets/pdfs/b504-fcc-cxx.pdf)
- [Grant of equipment authorization - Part 15B Computing Device](/assets/pdfs/b504-fcc-jbp.pdf)

The certification for the B504 applies to the B504e as changing only the SIM is a permissive change that does not require full recertification.

### ISED (Canada) -  B504e B-Series SoM 

- ISED ID: 20127-B504
- [Certificate of Conformity](/assets/pdfs/b504-ised.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/b504-ised-rss247-2.pdf)
- [Test Report RS-132 Issue 3, RSS-133 Issue 6, RSS-139 Issue 4](/assets/pdfs/b504-ised-rs132.pdf)
- [Test Report RSS-130 Issue 2](/assets/pdfs/b504-ised-rs130.pdf)
- [Test Report RSS-132 Issue 4](/assets/pdfs/b504-ised-rs132.pdf)
- [Test Report RSS-133 Issue 7](/assets/pdfs/b504-ised-rs133.pdf)
- [Test Report RSS-139 Issue 4](/assets/pdfs/b504-ised-rs139.pdf)

{{!-- END shared-blurb --}}


## B523 B524 B-Series SoM

{{!-- BEGIN shared-blurb fd865543-47ff-41fb-99d3-ceec6fd99fb8 --}}

### CE (Europe) - B523 B524 B-Series SoM

- [EU Declaration of Conformity](/assets/pdfs/particle-B524-EU-DoC-RED-Cyber.pdf) (updated 2026-05-18)
- [Summary](/assets/pdfs/b523-ce-summary.pdf) (updated 2021-09-16)
- [EMC Test Report](/assets/pdfs/b523-ce-emc-test-report.pdf) (updated 2021-09-16)
- [RED BLE Test Report](/assets/pdfs/b523-ble-ce-test-report.pdf) (updated 2022-11-09)
- [RED Cellular Test Report](/assets/pdfs/b523-cellular-ce-test-report.pdf) (updated 2021-09-16)
- [EN 300 328 Test Report](/assets/pdfs/b523-EN300-328-test-report.pdf) (2.4 GHz ISM band) (updated 2022-11-09)
- [EN 300 330 Test Report](/assets/pdfs/b523-EN300-330-test-report.pdf) (NFC) (updated 2022-11-09)
- [EN 301 489 Test Report](/assets/pdfs/b523-EN301-489-test-report.pdf) (updated 2022-11-09)
- [EN 301 511 Test Report](/assets/pdfs/b523-EN301-511-test-report.pdf) (GSM) (updated 2022-11-09)
- [EN 301 908 Variant Radio Test Report](/assets/pdfs/b524-EN301-908-test-report.pdf) (updated 2022-11-09)
- [EN-62311 Test Report](/assets/pdfs/b523-EN62311-test-report.pdf) (updated 2022-11-09)
- [EN-62368 Test Report](/assets/pdfs/b523-EN62368-test-report.pdf) (supersedes EN-60950) (updated 2022-11-09)
- [RoHS 3.0 Test Report](/assets/pdfs/b523-rohs.pdf) (updated 2021-09-16)

### FCC (United States) - B523 B524 B-Series SoM

The B523 and B524 are not FCC certified as it does not support any cellular bands used in the United States. The B404X should be used instead.

### ISED (Canada) - B523 B524 B-Series SoM

The B523 and B524 are not ISED certified as it does not support any cellular bands used in the Canada. The B404X should be used instead.

### RoHS - B523 B524 B-Series SoM

- [RoHS 3.0 Test Report](/assets/pdfs/b523-rohs.pdf)

### UKCA (United Kingdom) - B523 B524 B-Series SoM

- [UKCA Certification](/assets/pdfs/b524-ukca.pdf) (updated 2022-11-09)

### Japan - B524 B-Series SoM

- [Japan D 24 0029 201](/assets/pdfs/b524-japan-d-24-0029-201.pdf)
- [Japan 201 240198](/assets/pdfs/b524-japan-201-240198.pdf)

{{!-- END shared-blurb --}}


## BRN310 BRN314 Boron 2G/3G

The Boron 2G/3G is not recommended for new designs and will be deprecated with the existing stock is depleted. You should use the B-Series SoM instead.

{{!-- BEGIN do not edit content below, it is automatically generated 785e45e8-9da4-45d9-a1f5-71add831195b --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| BRN310KIT | Boron 2G/3G (Global) Starter Kit, [x1] | Global | U201 |  | Deprecated | |
| BRN310TRAY50 | Boron 2G/3G (Global), Tray [x50] | Global | U201 |  | Deprecated | |
| BRN314KIT | Boron 2G/3G (Global) Starter Kit, [x1] | Global | U201 | &check; | Deprecated | |
| BRN314TRAY50 | Boron 2G/3G (Global), Tray [x50] | Global | U201 | &check; | Deprecated | |


{{!-- END do not edit content above, it is automatically generated --}}



### CE (Europe) - BRN310 BRN314 Boron 2G/3G

- [Summary](/assets/pdfs/boron310-ce-summary.pdf)
- [EMC Test Report](/assets/pdfs/boron310-ce-emc-test-report.pdf)
- [RED Mesh Test Report](/assets/pdfs/boron310-mesh-ce-test-report.pdf)
- [RED NFC Test Report](/assets/pdfs/boron310-nfc-ce-test-report.pdf)
- [RED Cellular Test Report](/assets/pdfs/boron310-cellular-ce-test-report.pdf)
- [EN-60950 Test Report](/assets/pdfs/boron310-EN60950-test-report.pdf)
- [EN-62311 Test Report](/assets/pdfs/boron310-EN62311-test-report.pdf)
- [EN-62368 Test Report](/assets/pdfs/boron310-EN62368-test-report.pdf)
- [EN-62479 Test Report](/assets/pdfs/boron310-EN62479-test-report.pdf)
- [RoHS 3.0 Test Report](/assets/pdfs/boron310-rohs.pdf)
- [EN 300 328 Test Report](/assets/pdfs/boron310-EN300-328-test-report.pdf) (2.4 GHz ISM band)
- [EN 300 330 Test Report](/assets/pdfs/boron310-EN300-330-test-report.pdf) (NFC)
- [EN 301 511 Test Report](/assets/pdfs/boron310-EN301-511-test-report.pdf) (GSM)
- [EN 301 908-1 Test Report](/assets/pdfs/boron310-EN301-908-1-test-report.pdf)
- [EN 301 908-2 Test Report](/assets/pdfs/boron310-EN301-908-2-test-report.pdf)


### FCC (United States) - BRN310 BRN314 Boron 2G/3G

802.15.4 certification:

- FCC ID: [2AEMI-BRN310](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=ga4Ga888rpYrKWc2fmsMbQ%3D%3D&fcc_id=2AEMI-BRN310)
- [Certificate of Conformity](/assets/pdfs/boron310-mesh-fcc.pdf)

Cellular certification:

- FCC ID: [2AEMI-BRN310](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=jUA%2B92M3x8s6Anv9YourlA%3D%3D&fcc_id=2AEMI-BRN310)
- [Certificate of Conformity](/assets/pdfs/boron310-cellular-fcc.pdf)

NFC certification:

- FCC ID: [2AEMI-BRN310](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=QK7%2B3lEbzOBEQeHzO7QnYg%3D%3D&fcc_id=2AEMI-BRN310)
- [Certificate of Conformity](/assets/pdfs/boron310-nfc-fcc.pdf)
- [Test reports](/assets/pdfs/boron310-nfc-fcc-test-report.pdf)

FCC Part 15 Subpart B, Class B (sDoC):

- [Certificate of Conformity](/assets/pdfs/boron310-fcc-part15b.pdf)
- [Test report](/assets/pdfs/boron310-fcc-part15b-test-report.pdf)

Additional FCC Test Reports:

- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/boron310-fcc-part15c.pdf)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/boron310-fcc-rf-exposure.pdf)
- [FCC Part 22](/assets/pdfs/boron310-fcc-part22-test-report.pdf)
- [FCC Part 24](/assets/pdfs/boron310-fcc-part24-test-report.pdf)


### ISED (Canada) - BRN310 BRN314 Boron 2G/3G

- ISED: **20127-BRN310**.
- [Certificate of Conformity](/assets/pdfs/boron310-ic.pdf)
- [Test Report Mesh](/assets/pdfs/boron310-mesh-ic-test-report.pdf)
- [Test Report NFC](/assets/pdfs/boron310-nfc-ic-test-report.pdf)
- [Test Report RS-132](/assets/pdfs/boron310-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/boron310-ic-rs133.pdf)
- [Test Report RSS-210 Issue 10, RSS-Gen Issue 5](/assets/pdfs/boron310-ic-rss210-10.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/boron310-ic-rss247-2.pdf)
- [ISED RF Exposure Report](/assets/pdfs/boron310-ic-ised-rf-exposure.pdf)
- [ICES-003 Issue 6:2016, Class B](/assets/pdfs/boron310-fcc-part15b.pdf)
- [ICES-003 Test report](/assets/pdfs/boron310-fcc-part15b-test-report.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/boron310-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/boron310-ic-ices003-7-test-report.pdf)

### JRL (Japan) - BRN310 BRN314 Boron 2G/3G

- [JRL 38.24.1 Certificate of Conformity](/assets/pdfs/boron310-jrl.pdf)
- [Test Report](/assets/pdfs/boron310-jrl-ble-test-report.pdf)
- Note: The BRN310 and BRN314 are not recommended in Japan due to 2G/3G sunset.

### RoHS - BRN310 BRN314 Boron 2G/3G

- [RoHS 3.0 Test Reports](/assets/pdfs/boron310-rohs.pdf)


## BRN402 BRN404 Boron LTE Cat M1


{{!-- BEGIN do not edit content below, it is automatically generated d1aa84ec-2018-4446-8bcf-2f0380abf834 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| BRN402TRAY50 | Boron LTE CAT-M1 (NorAm), Tray [x50] | NORAM | R410 |  | NRND | BRN404XTRAY50|
| BRN402 | Boron LTE CAT-M1 (NorAm), [x1] | NORAM | R410 |  | Deprecated | BRN404XKIT|
| BRN402-AQKT | Boron LTE CAT-M1 (NorAm) Air Quality Monitor Kit, [x1] | NORAM | R410 |  | Deprecated | |
| BRN402KIT | Boron LTE CAT-M1 (NorAm), Starter Kit [x1] | NORAM | R410 |  | Deprecated | BRN404XKIT|
| BRN404 | Boron LTE CAT-M1 (NorAm), [x1] | NORAM | R410 | &check; | Deprecated | BRN404XKIT|
| BRN404KIT | Boron LTE CAT-M1 (NorAm, EtherSIM), Starter Kit [x1] | NORAM | R410 | &check; | Deprecated | BRN404XKIT|
| BRN404TRAY50 | Boron LTE CAT-M1 (NorAm, EtherSIM), Tray [x50] | NORAM | R410 | &check; | Deprecated | BRN404XTRAY50|


{{!-- END do not edit content above, it is automatically generated --}}

### CE (Europe) - BRN402 BRN404 Boron LTE Cat M1

The BRN402 and BRN404 are not certified for use in Europe.


### FCC (United States) - BRN402 BRN404 Boron LTE Cat M1

802.15.4 certification:

- FCC ID: [2AEMI-BRN402](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=86FVMi%2FyRce7yQ4d9ekA2g%3D%3D&fcc_id=2AEMI-BRN402)
- [Certificate of Conformity](/assets/pdfs/boron402-mesh-fcc.pdf)
- [Test reports](/assets/pdfs/boron402-mesh-fcc-test-report.pdf)

Cellular certification:

- FCC ID: [2AEMI-BRN402](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=86FVMi%2FyRce7yQ4d9ekA2g%3D%3D&fcc_id=2AEMI-BRN402)
- [Certificate of Conformity](/assets/pdfs/boron402-cellular-fcc.pdf) (updated 2022-10-24, wrong document was previously linked)

NFC certification:

- FCC ID: [2AEMI-BR402](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=p5QojqJWtSkeBRjIcM9gyA%3D%3D&fcc_id=2AEMI-BRN402)
- [Certificate of Conformity](/assets/pdfs/boron402-nfc-fcc.pdf)
- [Test reports](/assets/pdfs/boron402-nfc-fcc-test-report.pdf)


FCC Part 15 Subpart B, Class B (sDoC):

- [Certificate of Conformity](/assets/pdfs/boron402-fcc-part15b.pdf)
- [Test report](/assets/pdfs/boron402-fcc-part15b-test-report.pdf)


Additional FCC Test Reports:

- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/boron402-fcc-part15c.pdf) (updated 2021-12-03)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/boron402-fcc-rf-exposure.pdf) (updated 2021-12-03)
- [Test report FCC part 22](/assets/pdfs/boron402-fcc-part22.pdf)
- [Test report FCC part 24](/assets/pdfs/boron402-fcc-part24.pdf)
- [Test report FCC part 27](/assets/pdfs/boron402-fcc-part27.pdf)


### ISED (Canada) - BRN402 BRN404 Boron LTE Cat M1

- ISED: **20127-BRN402**
- [Certificate of Conformity](/assets/pdfs/boron402-ic.pdf)
- [ISED RF Exposure Report](/assets/pdfs/boron402-ic-ised-rf-exposure.pdf)
- [ICES-003 Issue 6:2016, Class B](/assets/pdfs/boron402-fcc-part15b.pdf)
- [ICES-003 Test report](/assets/pdfs/boron402-fcc-part15b-test-report.pdf)
- [Test Report RS-130](/assets/pdfs/boron402-ic-rs130.pdf)
- [Test Report RS-133](/assets/pdfs/boron402-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/boron402-ic-rs139.pdf)
- [Test Report RSS-210 Issue 10, RSS-Gen Issue 5](/assets/pdfs/boron402-ic-rss210-10.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/boron402-ic-rss247-2.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/boron402-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/boron402-ic-ices003-7-test-report.pdf)

### RoHS - BRN402 Boron LTE Cat M1

- [Certified Device Detail](https://www.ptcrb.com/certified-devices/device-details/?model=40983)
- EtherSIM devices (BRN404) do not require PTCRB certification

### RoHS - BRN402 BRN404 Boron LTE Cat M1

- [RoHS 3.0 Test Reports](/assets/pdfs/boron402-rohs.pdf)



## BRN404X Boron LTE Cat M1

{{!-- BEGIN do not edit content below, it is automatically generated a7f02cc7-9035-489e-a7dc-15d4e915866f --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| BRN404XKIT | Boron LTE CAT-M1 (NorAm, EtherSIM), Starter Kit [x1] | NORAM | R510 | &check; | GA | |
| BRN404XTRAY50 | Boron LTE CAT-M1 (NorAm), Tray [x50] | NORAM | R510 | &check; | GA | |
| BRN404X | Boron LTE CAT-M1 (NorAm), [x1] | NORAM | R510 | &check; | Deprecated | BRN404XKIT|


{{!-- END do not edit content above, it is automatically generated --}}


{{!-- BEGIN shared-blurb cff57903-4acb-47bb-b0fa-78343034a2a6 --}}
### Australia - BRN404X Boron LTE Cat M1

- [Compliance declaration](/assets/pdfs/brn404x-au-compliance.pdf)
- [Letter of authorization](/assets/pdfs/brn404x-au-letter-of-authorization.pdf)
- [Supplier's declaration of conformity](/assets/pdfs/brn404x-au-suppliers-declaration-of-conformity.pdf)


### Bluetooth - BRN404X Boron LTE Cat M1

- [Bluetooth](/assets/pdfs/brn404x-bluetooth.pdf)


### CE (Europe) - BRN404X Boron LTE Cat M1

The BRN404X is not certified for use in Europe at this time.

### FCC (United States) - BRN404X Boron LTE Cat M1

- FCC ID: 2AEMI-BRN404X
- [Grant of equipment authorization (DTS)](/assets/pdfs/brn404x-fcc-dts.pdf)
- [Grant of equipment authorization (PCB)](/assets/pdfs/brn404x-fcc-pcb.pdf)
- [Attestation 15 Subpart B, Class B (sDoC)](/assets/pdfs/brn404x-fcc-part15b.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/brn404x-fcc-15-247.pdf)
- [Test report FCC Part 22, Part 24, Part 27](/assets/pdfs/brn404x-fcc-part22-24-27.pdf)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/brn404x-fcc-rf-exposure.pdf)


### ISED (Canada) - BRN404X Boron LTE Cat M1

- ISED: **20127-BRN404X**
- [Certificate of Conformity](/assets/pdfs/brn404x-ic.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/brn404x-ic-rss247-2.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/brn404x-ic-ices003-7-test-report.pdf)
- [Test Report RS-132 Issue 3, RSS-133 Issue 6, RSS-139 Issue 4](/assets/pdfs/brn404x-ic-rs132.pdf)
- [ISED RF Exposure Report](/assets/pdfs/brn404x-ic-ised-rf-exposure.pdf)
- [RSS-102 Annex A](/assets/pdfs/brn404x-ic-rss-102-annex-a.pdf)
- [RSS-102 Annex C](/assets/pdfs/brn404x-ic-rss-102-annex-c.pdf)
- [RSP-100 Appendix B](/assets/pdfs/brn404x-ic-rsp-100-appendix-b.pdf)


### RoHS - BRN404X Boron LTE Cat M1

- [RoHS 3.0 Test Reports](/assets/pdfs/brn404x-rohs.pdf)

{{!-- END shared-blurb --}}


## E260 Electron 2G/3G Americas (U260)


{{!-- BEGIN do not edit content below, it is automatically generated 2ed15218-3c7e-4866-b3f4-a27dff5ac592 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| ASSET3G260V2 | Asset Tracker 3G (Americas/Aus) | Americas | U260 |  | Deprecated | |
| E260KIT | Electron 2G/3G (Americas/Aus) Starter Kit, [x1] | Americas | U260 |  | Deprecated | BRN404XKIT|
| E260TRAY50 | Electron 2G/3G (Americas/Aus), Tray [x50] | Americas | U260 |  | Deprecated | BRN404XTRAY50|
| SNSRKIT3G260 | Electron 3G (Americas/Aus) Sensor Kit, [x1] | Americas | U260 |  | Deprecated | |


{{!-- END do not edit content above, it is automatically generated --}}

### FCC (United States) - E260 Electron 2G/3G Americas (U260)

- FCC ID: [XPYSARAU260](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=o2hW1PEmrUZn19QwwX8hCA%3D%3D&fcc_id=XPYSARAU260)
- [Certificate of Conformity - U260 v1.0](/assets/pdfs/electron/fcc-u260-certificate.pdf)
- [Test Reports - U260 v1.0](/assets/pdfs/electron/fcc-u260-test-report.pdf)
- [Certificate of Conformity - U260 v1.1](/assets/pdfs/new-certs/electron/FINAL_U260_FCC_DOC.pdf)
- [Test Reports - U260 v1.1](/assets/pdfs/new-certs/electron/FINAL_U260_FCC_REPORT.pdf)


### ISED (Canada) - E260 Electron 2G/3G Americas (U260)

- ISED: **8595A-SARAU260**.
- [Test Report - U260 v1.0](/assets/pdfs/electron/ic-u260-test-report.pdf)
- [Test Report - U260 v1.1](/assets/pdfs/new-certs/electron/FINAL_U260_ICES_REPORT.pdf)

### PTCRB  - E260 Electron 2G/3G Americas (U260)
- [Certified Device Detail](https://www.ptcrb.com/certified-devices/device-details/?model=33577)

### RoHS - E260 Electron 2G/3G Americas (U260)

- [RoHS Test Reports](/assets/pdfs/new-certs/rohs/electron-rohs-test-reports.pdf)


## E270 Electron 2G/3G EMEAA (U270)


{{!-- BEGIN do not edit content below, it is automatically generated ff7523c9-9847-44f7-a749-752bc2c2f22c --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| ASSET3G270V2 | Asset Tracker 3G (Eur/Asia/Afr) | EMEAA | U270 |  | Deprecated | |
| E270KIT | Electron 2G/3G (EMEA) Starter Kit, [x1] | EMEAA | U270 |  | Deprecated | B524MEA|
| E270TRAY50 | Electron 2G/3G (EMEA), Tray [x50] | EMEAA | U270 |  | Deprecated | B524MTY|
| SNSRKIT3G270 | Electron 3G (Eur/Asia/Afr) Sensor Kit, [x1] | EMEAA | U270 |  | Deprecated | |


{{!-- END do not edit content above, it is automatically generated --}}

### CE (Europe) - E270 Electron 2G/3G EMEAA (U270)

- [Certificate of Conformity](/assets/pdfs/electron/ce-u270-certificate.pdf)
- [Test Reports](/assets/pdfs/electron/ce-u270-test-reports.zip)

### FCC (United States) - E270 Electron 2G/3G EMEAA (U270)

The E270 is not certified by the FCC as it cannot be used in the United States as it does not support any cellular bands used in the United States.

### ISED (Canada) - E270 Electron 2G/3G EMEAA (U270)

The E270 is not certified by the ISED as it cannot be used in the Canada as it does not support any cellular bands used in the Canada.

### RoHS - E270 Electron 2G/3G EMEAA (U270)

- [RoHS Test Reports](/assets/pdfs/new-certs/rohs/electron-rohs-test-reports.pdf)


## E310 E314 E-Series (U201)

{{!-- BEGIN do not edit content below, it is automatically generated 32ab7e42-640f-462e-bcf5-be48681aa6ab --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| E310KIT | E-Series 2G/3G (Global - E310) Evaluation Kit, [x1] | Global | U201 |  | NRND | E314KIT|
| E314KIT | E-Series 2G/3G (Global - E314) Evaluation Kit, [x1] | Global | U201 | &check; | NRND | |
| E314TRAY50 | E-Series 2G/3G (Global - E314), Tray [x50] | Global | U201 | &check; | NRND | |
| E310MOD1 | E-Series 2G/3G (Global - E310), [x1] | Global | U201 |  | Deprecated | |
| E310TRAY50 | E-Series 2G/3G (Global - E310), Tray [x50] | Global | U201 |  | Deprecated | |
| E313EA | E-Series 2G/3G (Global - E313), [x1] | Global | U201 |  | Deprecated | |
| E314MOD1 | E-Series 2G/3G (Global - E314), [x1] | Global | U201 | &check; | Deprecated | |
| E313TRAY50 | E-Series 2G/3G (Global - E313), Tray [x50] | Global | U201 |  | End of life | |


{{!-- END do not edit content above, it is automatically generated --}}


### CE (Europe) - E310 E314 E-Series (U201)

- [Certificate of Conformity](/assets/pdfs/electron/ce-u201-certificate.pdf)
- [Test Reports](/assets/pdfs/electron/ce-u201-test-report.pdf)
- [EN 301 511/301 908-2 Test Report](/assets/pdfs/e310-en-301-511.pdf)
- [EN 301 908-1 Test Report](/assets/pdfs/e310-en-301-908-1.pdf)
- [EN-60950 Test Report](/assets/pdfs/e310-EN60950-test-report.pdf)


### FCC (United States) - E310 E314 E-Series (U201)

- FCC ID: [XPY1CGM5NNN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=3vkdOEQAe%2Fc2YGK%2FBZsiJQ%3D%3D&fcc_id=XPY1CGM5NNN)
- [Certificate of Conformity](/assets/pdfs/electron/fcc-u201-certificate.pdf)
- [Test Reports - E310](/assets/pdfs/electron/fcc-u201-test-report.pdf)

FCC Part 15 Subpart B, Class B (sDoC):

- [Certificate of Conformity](/assets/pdfs/e310-fcc-part15b.pdf)
- [Test report](/assets/pdfs/e310-fcc-part15b-test-report.pdf)

Additional FCC Test Reports:

- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/e310-fcc-rf-exposure.pdf)
- [FCC Part 22](/assets/pdfs/e310-fcc-part22-test-report.pdf)
- [FCC Part 24](/assets/pdfs/e310-fcc-part24-test-report.pdf)


### ISED (Canada) - E310 E314 E-Series (U201)

- ISED: **8595A-1CGM5NNN**.
- [Certificate of Conformity](/assets/pdfs/electron/ic-u201-certificate.pdf)
- [Test Report](/assets/pdfs/electron/ic-u201-test-report.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/e310-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/e310-ic-ices003-7-test-report.pdf)

### PTCRB - E310 E-Series (U201)

- [Certified Device Detail](https://www.ptcrb.com/certified-devices/device-details/?model=39636)
- [Certificate of Conformity](/assets/pdfs/electron/ptcrb-u201-certificate.pdf)
- [Test Reports](/assets/pdfs/electron/ptcrb-u201-test-report.pdf)
- EtherSIM devices (E314) do not require PTCRB certfication

### RoHS - E310 E314 E-Series (U201)

- [RoHS Test Reports](/assets/pdfs/electron/rohs-u201.pdf)



## E402 E404 E-Series LTE Cat M1 (R410M)

{{!-- BEGIN do not edit content below, it is automatically generated e2dcb80b-980f-400f-8151-672b236a194c --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| E402KIT | E-Series LTE CAT-M1 (NorAm) Evaluation Kit, [x1] | NORAM | R410 |  | NRND | |
| E402TRAY50 | E-Series LTE CAT-M1 (NorAm), Tray [x50] | NORAM | R410 |  | NRND | E404XTRAY50|
| E404KIT | E-Series LTE-M (NorAm, EtherSIM) Evaluation Kit, [x1] | NORAM | R410 | &check; | NRND | |
| E404MOD1 | E-Series LTE-M (NorAm, EtherSIM), [x1] | NORAM | R410 | &check; | NRND | |
| E402MOD1 | E-Series LTE CAT-M1 (NorAm), [x1] | NORAM | R410 |  | Deprecated | |
| E404TRAY50 | E-Series LTE CAT-M1 (NorAm, EtherSIM), Tray [x50] | NORAM | R410 | &check; | Deprecated | E404XTRAY50|


{{!-- END do not edit content above, it is automatically generated --}}




### FCC (United States) - E402 E404 E-Series LTE Cat M1 (R410M)

- FCC ID: [XPY2AGQN4NNN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=ikrR3FBKrpgwIGJS1sm7Bw%3D%3D&fcc_id=XPY2AGQN4NNN)
- [Certificate of Conformity](/assets/pdfs/e402-fcc.pdf)

FCC Part 15 Subpart B, Class B (sDoC):

- [Certificate of Conformity](/assets/pdfs/e402-fcc-part15b.pdf)
- [Test report](/assets/pdfs/e402-fcc-part15b-test-report.pdf)

Additional FCC Test Reports:

- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/e402-fcc-rf-exposure.pdf)
- [FCC Part 22](/assets/pdfs/e402-fcc-part22-test-report.pdf)
- [FCC Part 24](/assets/pdfs/e402-fcc-part24-test-report.pdf)
- [FCC Part 27](/assets/pdfs/e402-fcc-part27-test-report.pdf)


### ISED (Canada) - E402 E404 E-Series LTE Cat M1 (R410M)

- ISED: **8595A-2AGQN4NNN**.
- [Certificate of Conformity](/assets/pdfs/e402-ic.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/e402-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/e402-ic-ices003-7-test-report.pdf)
- [Test Report RS-130](/assets/pdfs/e402-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/e402-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/e402-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/e402-ic-rs139.pdf)
- [ISED RF Exposure Report](/assets/pdfs/e402-ic-ised-rf-exposure.pdf)

### PTCRB - E402 E-Series LTE Cat M1 (R410M)

- [Certified Device Detail](https://www.ptcrb.com/certified-devices/device-details/?model=41338)
- [Certificate of Conformity](/assets/pdfs/e402-ptcrb.pdf)
- [OTA test report for network certification](/assets/pdfs/e402-ota-att.pdf)
- EtherSIM devices (E404) do not require PTCRB certification

### RoHS - E402 E404 E-Series LTE Cat M1 (R410M)

- [RoHS 3.0 Test Reports](/assets/pdfs/e402-rohs.pdf)


## E404X E-Series LTE Cat M1 (R510)

{{!-- BEGIN do not edit content below, it is automatically generated d3744bfd-dee2-4722-8b14-624c4eca69ac --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| E404XTRAY50 | E-Series LTE CAT-M1 (NorAm, EtherSIM), Tray [x50] | NORAM | R510 | &check; | GA | |


{{!-- END do not edit content above, it is automatically generated --}}


### FCC (United States) - E404X E-Series LTE Cat M1 (R510)

- [FCC Grant 15B licensed receiver](/assets/pdfs/e404x-fcc-15b-receiver.pdf)
- [FCC Grant 15B peripheral](/assets/pdfs/e404x-fcc-15b-peripheral.pdf)
- [FCC Grant 15C DTS transmitter](/assets/pdfs/e404x-fcc-15c-dts.pdf)
- [FCC Grant 15C PCS transmitter](/assets/pdfs/e404x-fcc-15c-pcs.pdf)
- [FCC Grant 15B Licensed Receiver](/assets/pdfs/e404x-fcc-15b-receiver.pdf)
- [FCC Part 15 Subpart B, Class B Test report](/assets/pdfs/e402-fcc-part15b-test-report.pdf)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/e404x-fcc-rf-exposure.pdf)
- [FCC Part 22](/assets/pdfs/e404x-fcc-part22-test-report.pdf)
- [FCC Part 24](/assets/pdfs/e404x-fcc-part24-test-report.pdf)
- [FCC Part 27](/assets/pdfs/e404x-fcc-part27-test-report.pdf)
- [BLE test report](/assets/pdfs/e404x-ble-test-report.pdf)


### ISED (Canada) - E404X E-Series LTE Cat M1 (R510)

- ISED: **20127-E404X**
- [Certificate of conformity](/assets/pdfs/e404x-ic.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/e402-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/e404x-ic-ices003-7-test-report.pdf)
- [Test Report RS-130](/assets/pdfs/e404x-ic-rs130.pdf)
- [Test Report RS-133](/assets/pdfs/e404x-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/e404x-ic-rs139.pdf)
- [ISED RF Exposure Report](/assets/pdfs/e404x-ic-ised-rf-exposure.pdf)

### RoHS - E404X E-Series LTE Cat M1 (R510)

- [RoHS 3.0 Test Report](/assets/pdfs/e404x-rohs.pdf)



## ELC314 Electron 2G/3G (U201)

{{!-- BEGIN do not edit content below, it is automatically generated 0e3f5e76-cfaf-4215-8c3c-b764621ff10f --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| ELC314TY | Electron 2G/3G (Global - U201) , Tray [x50] | Global | U201 | &check; | Deprecated | |


{{!-- END do not edit content above, it is automatically generated --}}


### CE (Europe) - ELC314 Electron 2G/3G (U201)

- [EN-62311 Test Report](/assets/pdfs/elc314-EN62311-test-report.pdf)
- [EN-62368-1 Safety Compliance](/assets/pdfs/elc314-EN62368-1.pdf)
- [EN-62368-1 Test Report](/assets/pdfs/elc314-EN62368-1-test-report.pdf)
- [EN 301 489 Test Report](/assets/pdfs/elc314-EN301-489-test-report.pdf)
- [EN 301 511, EN 301 908-1, EN 301 908-2 Test Report](/assets/pdfs/elc314-EN301-511-test-report.pdf)


### FCC (United States) - ELC314 Electron 2G/3G (U201)

FCC Part 15 Subpart B, Class B (sDoC):

- [Test report](/assets/pdfs/elc314-fcc-part15b-test-report.pdf)

### ISED (Canada) - ELC314 Electron 2G/3G (U201)

- [ICES-003 Issue 6 Test report](/assets/pdfs/elc314-ices-3-6-test-report.pdf)



## ELC402 and ELC404 LTE Cat M1 (R410M)

### FCC (United States) - Electron ELC402 and ELC404 LTE Cat M1 (R410M)

FCC Part 15 Subpart B, Class B (sDoC):

- [Certificate of Conformity](/assets/pdfs/electron402-fcc-part15b.pdf)
- [Test report](/assets/pdfs/electron402-fcc-part15b-test-report.pdf)

Additional FCC Test Reports:

- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/elc402-fcc-rf-exposure.pdf)
- [FCC Part 22](/assets/pdfs/elc402-fcc-part22-test-report.pdf)
- [FCC Part 24](/assets/pdfs/elc402-fcc-part24-test-report.pdf)
- [FCC Part 27](/assets/pdfs/elc402-fcc-part27-test-report.pdf)


### ISED (Canada) - Electron ELC402 and ELC404 LTE Cat M1 (R410M)

- [ICES-003 Issue 6:2016, Class B](/assets/pdfs/electron402-fcc-part15b.pdf)
- [ICES-003 Test report](/assets/pdfs/electron402-fcc-part15b-test-report.pdf)
- [Test Report RS-130](/assets/pdfs/elc402-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/elc402-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/elc402-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/elc402-ic-rs139.pdf)
- [ICES-003 Issue 7:2020 Class B](/assets/pdfs/elc402-ic-ices003-7.pdf)
- [Test Report ICES-003 Issue 7:2020 Class B](/assets/pdfs/elc402-ic-ices003-7-test-report.pdf)
- [ISED RF Exposure Report](/assets/pdfs/elc402-ic-ised-rf-exposure.pdf)

### PTCRB - Electron ELC402 and ELC404 LTE Cat M1 (R410M)

- [Certified Device Detail](https://www.ptcrb.com/certified-devices/device-details/?model=43160)
- [Certificate of Conformity](/assets/pdfs/elc402-ptcrb.pdf)
- [OTA test report for network certification](/assets/pdfs/elc402-ota-att.pdf)


### RoHS - Electron ELC402 and ELC404 LTE Cat M1 (R410M)

- [RoHS Test Reports](/assets/pdfs/electron402-rohs.pdf)


## G350 Electron 2G

{{!-- BEGIN do not edit content below, it is automatically generated 10a242d8-273c-4d63-8aa1-69cc12bdc1fd --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| ASSET2GV2 | Asset Tracker 2G | Global | G350 |  | Deprecated | |
| E350KIT | Electron 2G Kit (Global) | Global | G350 |  | Deprecated | B524MEA|
| E350TRAY50 | Electron 2G (Global), Tray [x50] | Global | G350 |  | Deprecated | B524MTY|


{{!-- END do not edit content above, it is automatically generated --}}

### CE (Europe) - G350 Electron 2G
- [Certificate of Conformity](/assets/pdfs/electron/ce-g350-certificate.pdf)
- [Test Reports](/assets/pdfs/electron/ce-g350-test-reports.zip)


### FCC (United States) - G350 Electron 2G
- FCC ID: [XPYSARAG350](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=o2hW1PEmrUZn19QwwX8hCA%3D%3D&fcc_id=XPYSARAG350)
- [Certificate of Conformity - G350](/assets/pdfs/electron/fcc-g350-certificate.pdf)
- [Test Reports - G350](/assets/pdfs/electron/fcc-g350-test-report.pdf)

### ISED (Canada) - G350 Electron 2G

- ISED: **8595A-SARAG350**.
- [Test Report](/assets/pdfs/electron/ic-g350-test-report.pdf)

### RoHS - G350 Electron 2G

- [RoHS Test Reports](/assets/pdfs/new-certs/rohs/electron-rohs-test-reports.pdf)

## M1 Enclosure

{{!-- BEGIN do not edit content below, it is automatically generated 1ee1e229-4747-4ebe-9c86-90a2ddbb73af --}}

| SKU | Description | Lifecycle |
| :--- | :--- | :--- |
| M1ENCLEA | M1 Enclosure | GA |


{{!-- END do not edit content above, it is automatically generated  --}}

{{!-- BEGIN shared-blurb b7b7f127-a165-4c2b-a180-1ce2fd1b62a8 --}}
- [RoHS](/assets/pdfs/m1encl-rohs.pdf)
- [IP67](/assets/pdfs/m1encl-ip67.pdf)
{{!-- END shared-blurb --}}


## M404 M-SoM M-Series LTE-M/2G

{{!-- BEGIN do not edit content below, it is automatically generated b7b56d49-1e9a-496c-bf05-70d5b9957cf9 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| M404MEA | M-Series LTE-M/2G (NorAm, EtherSIM), [x1] | NORAM | BG95-M5 | &check; | GA | |
| M404MTY | M-Series LTE-M/2G (NorAm, EtherSIM), Tray [x50] | NORAM | BG95-M5 | &check; | GA | |


{{!-- END do not edit content above, it is automatically generated  --}}


{{!-- BEGIN shared-blurb 8d11397b-ce65-41f3-8a2a-70bad7cf18c3 --}}
### FCC (United States) - M404 M-SoM M-Series LTE-M/2G

- FCC ID: 2AEMI-M404
- [Part 15B](/assets/pdfs/m404-fcc-part15b.pdf)
- [Part 15C, Digital Transmission System 2.4 GHz](/assets/pdfs/m404-fcc-DTS.pdf)
- [Part 15E, Unlicensed national information infrastructure TX, 5 GHz](/assets/pdfs/m404-fcc-part15e.pdf)
- [Part 15B, Part 15 Class B Computing Device Peripheral](/assets/pdfs/m404-fcc-JBP.pdf)
- [Part 22H, 24E, 27, PCS Licensed Transmitter](/assets/pdfs/m404-fcc-PCB.pdf)

### ISED (Canada) - M404 M-SoM M-Series LTE-M/2G

- ISED: 20127-M504
- [Certificate](/assets/pdfs/m404-ised-certificate.pdf)
- [Test Report RS-130](/assets/pdfs/m404-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/m404-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/m404-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/m404-ic-rs139.pdf)
- [ICES-003 Issue 7:2020](/assets/pdfs/m404-ic-ices003.pdf)
- [Test Report RS-102](/assets/pdfs/m404-ic-rs102.pdf) (RF Exposure)


{{!-- 
CE (European Union) - M404 M-SoM M-Series LTE-M/2G

- [Summary](/assets/pdfs/m404-ce-summary.pdf)
- [EN-62368-1 Test Report](/assets/pdfs/m404-EN-62368-1-test-report.pdf)
- [EN 300 328 Test Report BLE](/assets/pdfs/m404-EN300-328-ble-test-report.pdf) (Bluetooth LE 2.4 GHz ISM band)
- [EN 300 328 Test Report Wi-Fi](/assets/pdfs/m404-EN300-328-wifi-test-report.pdf) (Wi-Fi 2.4 GHz ISM band)
- [EN 300 440 Test Report Wi-Fi](/assets/pdfs/m404-EN300-440-wifi-test-report.pdf) (Wi-Fi 5 GHz)
- [EN 301 893 Test Report Wi-Fi](/assets/pdfs/m404-EN301-893-wifi-test-report.pdf) (Wi-Fi 5 GHz)
- [EN 301 893 Test Report DFS](/assets/pdfs/m404-EN301-893-dfs-test-report.pdf) (Dynamic frequency selection clause 4.2.6)
- [EN 303 413 Test Report](/assets/pdfs/m404-EN303-413-gnss-test-report.pdf) (GNSS)
- [EN 301 489 Test Report](/assets/pdfs/m404-EN301-489-test-report.pdf)
- [EN 301 511 Test Report](/assets/pdfs/m404-EN301-511-test-report.pdf) (GSM)
- [EN 301 908 Test Report](/assets/pdfs/m404-EN301-908-test-report.pdf) 
- [EN-62311 Test Report](/assets/pdfs/m404-EN62311-test-report.pdf)
- [Test Report Photos](/assets/pdfs/m404-test-photos.pdf)
--}}


### RoHS - M404 M-SoM M-Series LTE-M/2G

- [RoHS 3.0 Test Reports](/assets/pdfs/m404-rohs.pdf)
{{!-- END shared-blurb --}}



## M.2 Breakout Board

{{!-- BEGIN do not edit content below, it is automatically generated 421a98df-e95f-4a4d-aa8b-3c690a6398d2 --}}

| SKU | Description | Lifecycle |
| :--- | :--- | :--- |
| [M2BREAKOUT](/reference/datasheets/m-series/m2-breakout-datasheet/) | Particle M.2 SoM Breakout Board [x1] | GA |


{{!-- END do not edit content above, it is automatically generated  --}}

### RoHS - M.2 Breakout Board

- [RoHS 3.0 Test Report](/assets/pdfs/m2breakout-rohs.pdf)



## M524 M-SoM M-Series LTE Cat 1

{{!-- BEGIN do not edit content below, it is automatically generated 3edc7960-f3e7-4034-a557-838ff3b7a480 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| M524MEA | M-Series LTE CAT1/3G/2G (Europe, EtherSIM), [x1] | EMEAA | EG91-EX | &check; | GA | |
| M524MTY | M-Series LTE CAT1/3G/2G (Europe, EtherSIM), Tray [x50] | EMEAA | EG91-EX | &check; | GA | |


{{!-- END do not edit content above, it is automatically generated  --}}

{{!-- BEGIN shared-blurb 8f4d899f-2ed4-47fc-9b45-e28fd55e245c --}}

### CE (European Union) - M524 M-SoM M-Series LTE Cat 1

- [EU Declaration of Conformity](/assets/pdfs/particle-M524-EU-DoC-RED-Cyber.pdf) (updated 2026-05-18)
- [Summary](/assets/pdfs/m524-ce-summary.pdf)
- [EN-62368-1 Test Report](/assets/pdfs/m524-EN-62368-1-test-report.pdf)
- [EN 300 328 Test Report BLE](/assets/pdfs/m524-EN300-328-ble-test-report.pdf) (Bluetooth LE 2.4 GHz ISM band)
- [EN 300 328 Test Report Wi-Fi](/assets/pdfs/m524-EN300-328-wifi-test-report.pdf) (Wi-Fi 2.4 GHz ISM band)
- [EN 301 893 Test Report Wi-Fi](/assets/pdfs/m524-EN301-893-wifi-test-report.pdf) (Wi-Fi 5 GHz)
- [EN 300 440 Test Report Wi-Fi](/assets/pdfs/m524-EN300-440-wifi-test-report.pdf) (Wi-Fi 5 GHz)
- [EN 301 893 Test Report DFS](/assets/pdfs/m524-EN301-893-dfs-test-report.pdf) (Dynamic frequency selection clause 4.2.6)
- [EN 303 413 Test Report](/assets/pdfs/m524-EN303-413-gnss-test-report.pdf) (GNSS)
- [EN 301 489 Test Report](/assets/pdfs/m524-EN301-489-test-report.pdf)
- [EN 301 511 Test Report](/assets/pdfs/m524-EN301-511-test-report.pdf) (GSM)
- [EN 301 908 Test Report](/assets/pdfs/m524-EN301-908-test-report.pdf) 
- [EN-62311 Test Report](/assets/pdfs/m524-EN62311-test-report.pdf)
- [Test Report Photos](/assets/pdfs/m524-test-photos.pdf)



### RoHS - M524 M-SoM M-Series LTE Cat 1

- [RoHS 3.0 Test Reports](/assets/pdfs/m524-rohs.pdf)
{{!-- END shared-blurb --}}

## M635e M-SoM M-Series LTE Cat M1/2G/NTN

{{!-- BEGIN do not edit content below, it is automatically generated df47809f-e391-4a0d-9773-ec1eb844a144 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| M635EMEA | M-Series LTE M1/2G/Satellite Kit (Global, EtherSIM), [x1] | Global | BG95-S5 | &check; | In development | |


{{!-- END do not edit content above, it is automatically generated  --}}

{{!-- BEGIN shared-blurb b8d5df0f-a691-4bdd-accf-20dd7e1861b8 --}}
### FCC (United States) - M635e M-SoM M-Series LTE Cat M1/2G/NTN

- FCC ID: 2AEMI-M635
- [Test report FCC - Cellular](/assets/pdfs/m635e-fcc-cellular-test-report.pdf)
- [Test report FCC - BLE](/assets/pdfs/m635e-fcc-ble-test-report.pdf)
- [Test report FCC - 2.4 GHz Wi-Fi](/assets/pdfs/m635e-fcc-2-4g-wifi-test-report.pdf)
- [Test report FCC - 5 GHz Wi-Fi](/assets/pdfs/m635e-fcc-5g-wifi-test-report.pdf)
- [Test report FCC - DFS](/assets/pdfs/m635e-fcc-dfs-test-report.pdf)
- [Test report FCC - MPE](/assets/pdfs/m635e-fcc-mpe-test-report.pdf)
- [Test report FCC Part 15 Subpart B](/assets/pdfs/m635e-fcc-15b-test-report.pdf)

### ISED (Canada) - M635e M-SoM M-Series LTE Cat M1/2G/NTN

- ISED ID: 20127-M635
- [Test report ISED - Cellular](/assets/pdfs/m635e-ised-cellular-test-report.pdf)
- [Test report ISED - BLE](/assets/pdfs/m635e-ised-ble-test-report.pdf)
- [Test report ISED - 2.4 GHz Wi-Fi](/assets/pdfs/m635e-ised-2-4g-wifi-test-report.pdf)
- [Test report ISED - 5 GHz Wi-Fi](/assets/pdfs/m635e-ised-5g-wifi-test-report.pdf)
- [Test report ISED - DFS](/assets/pdfs/m635e-ised-dfs-test-report.pdf)
- [Test report ISED - MPE](/assets/pdfs/m635e-ised-mpe-test-report.pdf)
- [ICES-003 Test Report](/assets/pdfs/m635e-ices-003-test-report.pdf)

### CE (European Union) - M635e M-SoM M-Series LTE Cat M1/2G/NTN

- [RED Evaluation](/assets/pdfs/m635e-red-evaluation.pdf)
- [EMC Test Report](/assets/pdfs/m635e-ce-emc-test-report.pdf)
- [EN-62368-1 Test Report](/assets/pdfs/m635e-EN62368-1-test-report.pdf) (safety)
- [EN 301 511 Test Report](/assets/pdfs/m635e-EN301-511-test-report.pdf) (2G GSM)
- [EN 301 908-1 Test Report](/assets/pdfs/m635e-EN301-908-1-test-report.pdf)
- [EN 301 908-13 Test Report](/assets/pdfs/m635e-EN301-908-13-test-report.pdf) (4G)
- [EN 301 681 Test Report](/assets/pdfs/m635e-EN301-681-test-report.pdf) (satellite)
- [EN 302 574-3 Test Report](/assets/pdfs/m635e-EN302-574-3-test-report.pdf) (satellite)
- [EN 300 328 Test Report - BLE](/assets/pdfs/m635e-EN300-328-ble-test-report.pdf)
- [EN 300 328 Test Report - Wi-Fi 2.4 GHz](/assets/pdfs/m635e-EN300-328-wifi-2-4-test-report.pdf)
- [EN 301 893 Test Report - Wi-Fi 5 GHz](/assets/pdfs/m635e-EN301-893-wifi-test-report.pdf)
- [EN 300 440 Test Report - Wi-Fi 5.8 GHz](/assets/pdfs/m635e-EN300-440-wifi-test-report.pdf)
- [EN 303 413 Test Report](/assets/pdfs/m635e-EN303-413-test-report.pdf) (GNSS)
- [EN-62311 Test Report](/assets/pdfs/m635e-EN62311-test-report.pdf)

### RoHS - M635e M-SoM M-Series LTE Cat M1/2G/NTN

- [RoHS Certificate](/assets/pdfs/m635e-rohs-certificate.pdf)
- [RoHS Test Reports](/assets/pdfs/m635e-rohs-test-report.pdf)


{{!-- END shared-blurb --}}


## Monitor One 404 NorAm

{{!-- BEGIN do not edit content below, it is automatically generated fa286927-e333-41ee-9c2c-585f6729873b --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| MON404E01C01KIT | Monitor One LTE CAT-M1 (NorAm, EtherSIM), Particle Transparent Enclosure, IO Card, Developer Edition [x1] | NORAM | BG96-MC | &check; | GA | |
| MON404E02C01KIT | Monitor One LTE CAT-M1 (NorAm, EtherSIM), Particle Blue Enclosure, IO Card, Developer Edition [x1] | NORAM | BG96-MC | &check; | In development | |


{{!-- END do not edit content above, it is automatically generated  --}}

{{!-- BEGIN shared-blurb 6a430768-2dae-4fd8-afb1-c989c0ac2e64 --}}
### FCC (United States) - MON404DE Monitor One Developer Edition NorAm

- FCC ID: 2AEMI-MONEDE
- [Part 15B, 746 MHz - 894 MHz](/assets/pdfs/mon404de-fcc-CXX.pdf)
- [Part 15C, Digital Transmission System 2.4 GHz](/assets/pdfs/mon404de-fcc-DTS.pdf)
- [Part 15B, Part 15 Class B Computing Device Peripheral](/assets/pdfs/mon404de-fcc-JBP.pdf)
- [Part 22H, 24E, 27, PCS Licensed Transmitter](/assets/pdfs/mon404de-fcc-PCB.pdf)
- [Test report FCC Part 15, Subpart B, Class B](/assets/pdfs/mon404de-fcc-part15b-test.pdf)
- [Test report FCC Part 22](/assets/pdfs/mon404de-fcc-part22-test.pdf)
- [Test report FCC Part 24](/assets/pdfs/mon404de-fcc-part24-test.pdf)
- [Test report FCC Part 27](/assets/pdfs/mon404de-fcc-part27-test.pdf)
- [Test photos, FCC Part 15B](/assets/pdfs/mon404de-fcc-15b-test-photos.pdf)
- [Test photos, FCC External](/assets/pdfs/mon404de-fcc-external-photos.pdf)
- [Test photos, FCC Internal](/assets/pdfs/mon404de-fcc-internal-photos.pdf)
- [Test photos, FCC RF Test Setup](/assets/pdfs/mon404de-fcc-rf-test-photos.pdf)


### ISED (Canada) - MON404 Monitor One Developer Edition NorAm

- ISED: **20127-MONEDE**
- [Certificate of Conformity](/assets/pdfs/mon404de-ised-certificate.pdf)
- [Test Report RS-130](/assets/pdfs/mon404de-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/mon404de-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/mon404de-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/mon404de-ic-rs139.pdf)
- [ICES-003 Issue 7:2020](/assets/pdfs/mon404de-ic-ices003.pdf)
- [Test photos, ISED ICES003](/assets/pdfs/mon404de-ised-ices003-test-photos.pdf)
- [Test photos, ISED External](/assets/pdfs/mon404de-ised-external-photos.pdf)
- [Test photos, ISED Internal](/assets/pdfs/mon404de-ised-internal-photos.pdf)
- [Test photos, ISED RF Test Setup](/assets/pdfs/mon404de-ised-rf-test-photos.pdf)


### RoHS - MON404 Monitor One Developer Edition NorAm

- [RoHS 3.0 Test Reports](/assets/pdfs/mon404de-rohs.pdf)
{{!-- END shared-blurb --}}


## Muon

{{!-- BEGIN do not edit content below, it is automatically generated f4a91103-4428-4732-a1bc-83784f9bf207 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| MUON404 | Muon LTE-M/2G Dev Board (Global, EtherSIM), [x1] | Global | BG95-M5 | &check; | GA | |
| MUON404EA | Muon LTE-M/2G Kit (Global, EtherSIM), [x1] | Global | BG95-M5 | &check; | GA | |
| MUON524 | Muon LTE CAT1/3G/2G Dev Board (Europe, EtherSIM), [x1] | Global | EG91-EX | &check; | GA | |
| MUON524EA | Muon LTE CAT1/3G/2G Kit (Europe, EtherSIM), [x1] | Global | EG91-EX | &check; | GA | |
| MUON635 | Muon LTE M1/2G/Satellite Dev Board (Global, EtherSIM), [x1] | Global | BG95-S5 | &check; | In development | |
| MUON635EA | Muon LTE M1/2G/Satellite Kit (Global, EtherSIM), [x1] | Global | BG95-S5 | &check; | In development | |


{{!-- END do not edit content above, it is automatically generated  --}}


### RoHS - Muon

- [RoHS 3.0 Test Report](/assets/pdfs/muon-rohs.pdf)

## ONE402 ONE404 Tracker One NorAm


{{!-- BEGIN do not edit content below, it is automatically generated e63f1897-f6da-4b67-a67d-045960454fd6 --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| ONE404MEA | Tracker One LTE M1 (NorAm, EtherSIM), [x1] | NORAM | BG96-MC | &check; | GA | |
| ONE404MTY | Tracker One LTE M1 (NorAm, EtherSIM), Bulk [x40] | NORAM | BG96-MC | &check; | GA | |
| ONE402MEA | Tracker One LTE M1 (NorAm), [x1] | NORAM | BG96-MC |  | Deprecated | ONE404MEA|
| ONE402MTY | Tracker One LTE M1 (NorAm), Bulk [x40] | NORAM | BG96-MC |  | Deprecated | ONE404MTY|


{{!-- END do not edit content above, it is automatically generated --}}


{{!-- BEGIN shared-blurb 1a043076-6022-4f12-9e4c-372a99819e1e --}}
### FCC (United States) - ONE402 ONE404 Tracker One NorAm

- FCC ID: 2AEMI-T40X
- [Attestation 15 Subpart B, Class B (sDoC)](/assets/pdfs/one402-fcc-part15b.pdf)
- [Test report FCC Part 15 Subpart B, Class B (sDoC)](/assets/pdfs/one402-fcc-part15b-test.pdf)
- [RF exposure report FCC Part 2, Section 2.1091](/assets/pdfs/one402-fcc-rf-exposure-report.pdf)
- [RF exposure test report FCC Part 2, Section 2.1091](/assets/pdfs/one402-fcc-rf-exposure-test-report.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/one402-fcc-part15c.pdf)
- [Test report FCC Part 22](/assets/pdfs/one402-fcc-part22.pdf)
- [Test report FCC Part 24](/assets/pdfs/one402-fcc-part24.pdf)
- [Test report FCC Part 27](/assets/pdfs/one402-fcc-part27.pdf)


### ISED (Canada) - ONE402 ONE404 Tracker One NorAm

- ISED: **20127-ONE40X**.
- [Certificate of Conformity](/assets/pdfs/one402-ic-certificate.pdf)
- [Test Report RS-130](/assets/pdfs/one402-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/one402-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/one402-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/one402-ic-rs139.pdf)
- [Test Report RSS-247 Issue 2, RSS-Gen Issue 5](/assets/pdfs/one402-ic-rss247-2.pdf)
- [RF Exposure Report](/assets/pdfs/one402-ic-rf-exposure.pdf)
- [ISED RF Exposure Report](/assets/pdfs/one402-ic-ised-rf-exposure.pdf)
- [ICES-003 Issue 6:2019](/assets/pdfs/one402-ic-ices003.pdf)
- [ICES-003 Issue 6:2019 Test Report](/assets/pdfs/one402-ic-ices003-test-report.pdf)

### RoHS - ONE402 ONE404 Tracker One NorAm

- [RoHS 3.0 Test Reports](/assets/pdfs/one402-rohs.pdf)

{{!-- END shared-blurb --}}


## ONE523 ONE524 Tracker One EMEAA


{{!-- BEGIN do not edit content below, it is automatically generated 1bd8150d-c605-497c-b973-14aaae0ddada --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| ONE523MEA | Tracker One LTE CAT1/3G/2G (Europe), [x1] | EMEAA | EG91-EX |  | GA | ONE524MEA|
| ONE523MTY | Tracker One CAT1/3G/2G (Europe), Bulk [x40] | EMEAA | EG91-EX |  | GA | ONE524MTY|
| ONE524MEA | Tracker One LTE CAT1/3G/2G (Europe, EtherSIM), [x1] | EMEAA | EG91-EX | &check; | GA | |
| ONE524MTY | Tracker One CAT1/3G/2G (Europe, EtherSIM), Bulk [x40] | EMEAA | EG91-EX | &check; | GA | |


{{!-- END do not edit content above, it is automatically generated --}}

{{!-- BEGIN shared-blurb faa27f3e-5324-433a-b425-5041bc07f6ef --}}
### CE (Europe) - ONE523 ONE524 Tracker One EMEAA

- [Summary](/assets/pdfs/one523-ce-summary.pdf)
- [EN 300 328 Test Report](/assets/pdfs/one523-EN300-328-test-report.pdf) (2.4 GHz ISM band) (updated 2022-11-15)
- [EN 300 330 Test Report](/assets/pdfs/one523-EN300-330-test-report.pdf) (NFC) (updated 2022-11-15)
- [EN 303 413 Test Report](/assets/pdfs/one523-EN303-413-test-report.pdf)
- [EN 301 489 Test Report](/assets/pdfs/one523-EN301-489-test-report.pdf) (updated 2022-11-15)
- [EN 301 511 Test Report](/assets/pdfs/one523-EN301-511-test-report.pdf) (GSM) (updated 2022-11-15)
- [EN 301 908 Test Report](/assets/pdfs/one523-EN301-908-test-report.pdf) (updated 2022-11-15)
- [EN-55032, EN 55035, EN 301 498 Test Report](/assets/pdfs/one523-EN-55032-test-report.pdf) (updated 2022-11-15)
- [EN-60950-1 Test Report](/assets/pdfs/one523-EN-60950-1-test-report.pdf)
- [EN-62311 Test Report](/assets/pdfs/one523-EN62311-test-report.pdf) (updated 2022-11-15)
- [EN-62311, EN-50665 Test Report](/assets/pdfs/one523-EN50665-test-report.pdf) (updated 2022-11-15)
- [EN-62638-1 Test Report](/assets/pdfs/one523-EN-62638-1-test-report.pdf)
- [EN-62479, EN-50663 Test Report](/assets/pdfs/one523-EN62479-test-report.pdf) (updated 2022-11-15)
- [RoHS 3.0 Test Reports](/assets/pdfs/one523-rohs.pdf)


### FCC (United States) - ONE523 ONE524 Tracker One EMEAA

The ONE523 and ONE524 are not FCC certified as the cellular modem does not support the cellular bands used in the United States. The ONE404 should be used instead.

### ISED (Canada) - ONE523 ONE524 Tracker One EMEAA

The ONE523 and ONE524 are not ISED certified as the cellular modem does not support the cellular bands used in the Canada. The ONE404 should be used instead.

### RoHS - ONE523 ONE524 Tracker One EMEAA

- [RoHS 3.0 Test Reports](/assets/pdfs/one523-rohs.pdf)


### UKCA (United Kingdom) - ONE523 ONE524 Tracker One EMEAA

- [UKCA Certification](/assets/pdfs/one523-ukca.pdf) (updated 2022-11-15)

{{!-- END shared-blurb --}}


## P1

The P1 module is deprecated. All designs should use the P2 module instead.

{{!-- BEGIN do not edit content below, it is automatically generated 797577ac-7751-11eb-9439-0242ac130002 --}}

| SKU | Description | Region | Lifecycle | Replacement |
| :--- | :--- | :--- | :--- | :--- |
| P1REEL | P1 Wi-Fi Module, Reel [x500] | Global | NRND | |
| P1MOD10 | P1 Wi-Fi Module, Cut tape [x10] | Global | Deprecated | |


{{!-- END do not edit content above, it is automatically generated 797577ac-7751-11eb-9439-0242ac130002 --}}

### CE (Europe) - P1

- [Summary](/assets/pdfs/p1-ce-summary2.pdf) (2021-09-16)
- [EN 300-328 Test Report](/assets/pdfs/p1-EN300-328-test-report.pdf) (2021-09-16)
- [EN 301-489 Test Report](/assets/pdfs/p1-EN301-489-test-report.pdf) (2021-09-16)
- [EN62311 and EN50665 Test Report](/assets/pdfs/p1-EN62311-test-report.pdf) (2021-09-16)
- [EN62368 Test Report](/assets/pdfs/p1-EN62368-test-report.pdf) (2021-09-16)
- [RoHS Test Report](/assets/pdfs/p1-rohs.pdf) (2021-09-16)
- [Declaration of Conformity](/assets/pdfs/new-certs/ce/p1-declaration.pdf) (2018-06-19)
- [Certificate of Conformity](/assets/pdfs/new-certs/ce/p1-ce-certification2017.pdf) (2018-06-19)

### FCC (United States) - P1

- FCC ID: [COFWMNBM11](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=VG3YVqF5xjUgj%2BOio7CoOw%3D%3D&fcc_id=COFWMNBM11)  
- [Test Reports](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=VG3YVqF5xjUgj%2BOio7CoOw%3D%3D&fcc_id=COFWMNBM11)
- [Test Firmware and Instructions](/assets/files/P0_P1_FCC_Firmware.zip)

### ISED (Canada) - P1

- ISED: **10293A-WMNB11**.
- [Certificate of Conformity](/assets/pdfs/p1-ic-certificate.pdf)

### RoHS - P1

- [RoHS Test Report](/assets/pdfs/p1-rohs.pdf) (2021-09-16)


## P2 

{{!-- BEGIN do not edit content below, it is automatically generated a201cbf3-f21d-4b34-ac10-a713ef5a857e --}}

| SKU | Description | Region | Lifecycle | Replacement |
| :--- | :--- | :--- | :--- | :--- |
| P2MOD10 | P2 Wi-Fi Module, Cut tape [x10] | Global | GA | |
| P2REEL | P2 Wi-Fi Module, Reel [x600] | Global | GA | |


{{!-- END do not edit content above, it is automatically generated a201cbf3-f21d-4b34-ac10-a713ef5a857e --}}

{{!-- BEGIN shared-blurb ddf2d8dc-06ca-459e-9639-fe4c0f7d1519 --}}
### Bluetooth - P2

- [Bluetooth RF Test Report](/assets/pdfs/p2-bt-rf-test-report.pdf)
- [Bluetooth Profile and Service Test Report](/assets/pdfs/p2-bt-profile-test-report.pdf)
- [Bluetooth Module Submission](/assets/pdfs/p2-bt-module-submission.pdf)

### CE (Europe) - P2

- [EU Declaration of Conformity](/assets/pdfs/particle-P2-Photon2-EU-DoC-RED-Cyber.pdf) (updated 2026-05-18)
- [Certificate of Conformity](/assets/pdfs/p2-ce-certificate.pdf)
- [EN 300-328 Bluetooth LE Test Report](/assets/pdfs/p2-EN300-328-btle-test-report.pdf)
- [EN 300-328 Wi-Fi Test Report](/assets/pdfs/p2-EN300-328-wifi-test-report.pdf)
- [EN 300-440 Wi-Fi 5 GHz Test Report](/assets/pdfs/p2-EN300-440-wifi-test-report.pdf)
- [EN 301-489 Test Report](/assets/pdfs/p2-EN301-489-test-report.pdf)
- [EN 301-893 Wi-Fi 5 GHz Test Report](/assets/pdfs/p2-EN301-893-wifi-test-report.pdf)
- [EN 301-893 Dynamic Frequency Selection DFS Test Report](/assets/pdfs/p2-EN301-893-dfs-test-report.pdf)
- [EN62311 Test Report](/assets/pdfs/p2-EN62311-test-report.pdf)
- [EN62368 Test Report](/assets/pdfs/p2-EN62368-test-report.pdf)
- [EN62479 Test Report](/assets/pdfs/p2-EN62479-test-report.pdf)



### FCC (United States) - P2

- FCC ID: 2AEMI-P2
- [FCC Grant of Equipment Authorization (DTS)](/assets/pdfs/p2-fcc-grant-dts.pdf)
- [FCC Grant of Equipment Authorization (NII)](/assets/pdfs/p2-fcc-grant-nii.pdf)
- [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/p2-fcc-rf-exposure.pdf)
- [FCC 15.247 Bluetooth LE Test Report](/assets/pdfs/p2-fcc-15-247-btle.pdf)
- [FCC 15.247 Wi-Fi Test Report](/assets/pdfs/p2-fcc-15-247-wifi.pdf)
- [FCC 15.407 Test Report](/assets/pdfs/p2-fcc-15-407.pdf)
- [FCC 15.407 Test Report (5 GHz Wi-Fi)](/assets/pdfs/p2-fcc-15-407-5-ghz.pdf)


### ISED (Canada) - P2

- ISED: **20127-P2**
- [Certificate of Conformity](/assets/pdfs/p2-ic-certificate.pdf)
- [ISED RSS-247 BTLE Test Report](/assets/pdfs/p2-ic-rss247-btle.pdf)
- [ISED RSS-247 Wi-Fi 2.4 GHz Test Report](/assets/pdfs/p2-ic-rss247-wifi.pdf)
- [ISED RSS-247 Wi-Fi 5 GHz Test Report](/assets/pdfs/p2-ic-rss247-wifi5.pdf)
- [ISED RSS-247 DFS Test Report](/assets/pdfs/p2-ic-rss247-dfs.pdf);
- [ISED RSS-102 RF Exposure Report](/assets/pdfs/p2-ic-rf-exposure.pdf)


### RoHS - P2

- [RoHS Test Report](/assets/pdfs/p2-rohs.pdf)


### UKCA (United Kingdom) - P2

- [UKCA Certification](/assets/pdfs/p2-ukca.pdf)

### Japan - P2

- [Japan Certificate of Compliance R210-274205](/assets/pdfs/p2-japan-certificate.pdf)
- [Japan MIC Bluetooth LE Test Report](/assets/pdfs/p2-japan-ble-test-report.pdf)
- [Japan MIC Wi-Fi 2.4 GHz Test Report](/assets/pdfs/p2-japan-wifi-2-4ghz-test-report.pdf)
- [Japan MIC Wi-Fi 5 GHz Test Report (part 1)](/assets/pdfs/p2-japan-wifi-5ghz-test-report-part1.pdf)
- [Japan MIC Wi-Fi 5 GHz Test Report (part 2)](/assets/pdfs/p2-japan-wifi-5ghz-test-report-part2.pdf)

### Trace antenna test report - P2

- [P2 trace antenna test report](/assets/pdfs/p2-trace-antenna-test-report.pdf)

{{!-- END shared-blurb --}}


## Photon/PØ - (updated 3/20/17)

The Photon is deprecated. The Photon 2 or P2 should be used in all new designs.

{{!-- BEGIN do not edit content below, it is automatically generated c9a47b1a-7751-11eb-9439-0242ac130002 --}}

| SKU | Description | Region | Lifecycle | Replacement |
| :--- | :--- | :--- | :--- | :--- |
| PHNTRAYH | Photon with Headers, Tray [x50] | Global | Deprecated | |
| PHNTRAYNOH | Photon without Headers, Tray [x50] | Global | Deprecated | |
| PHOTONH | Photon with Headers, [x1] | Global | Deprecated | |
| PHOTONKIT | Photon with Headers Starter Kit, [x1] | Global | Deprecated | |
| PHOTONNOH | Photon without Headers, Dev board Kit [x1] | Global | Deprecated | |


{{!-- END do not edit content above, it is automatically generated c9a47b1a-7751-11eb-9439-0242ac130002 --}}

### CE (Europe) - Photon/PØ
- [Certificate of Conformity](/assets/pdfs/new-certs/ce/photon-ce-certification-201708.pdf)
- [Test Reports](/assets/pdfs/new-certs/ce/photon-ce-test-reports-201708.zip)
- [RoHS 3.0 Test Report](/assets/pdfs/photon-rohs.pdf)


### FCC (United States) - Photon/PØ

- FCC ID: [2AEMI-PHOTON](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=o2hW1PEmrUZn19QwwX8hCA%3D%3D&fcc_id=2AEMI-PHOTON)
- [Certificate of Conformity](/assets/pdfs/new-certs/fcc/photon-fcc-certificate2017.pdf)
- [Test Reports](/assets/pdfs/new-certs/fcc/photon-test-reports.zip)
- [Test Firmware and Instructions](/assets/files/P0_P1_FCC_Firmware.zip)

### ISED (Canada) - Photon/PØ

- ISED: **20127-PHOTON**.
- [Certificate of Conformity](/assets/pdfs/new-certs/ic/photon-ic-certificate2017.pdf)
- [Test Report](/assets/pdfs/new-certs/ic/photon-test-reports.zip)

### RoHS - Photon/PØ

- [RoHS 3.0 Test Reports](/assets/pdfs/photon-rohs.pdf)
- [Test Reports](/assets/pdfs/p0-rohs-test-reports.zip)

### TELEC (Japan) - Photon/PØ

- [Certificate of Conformity](/assets/pdfs/p0-telec-certificate.pdf)
- [Test Report](/assets/pdfs/p0-telec-test-report.pdf)

## Photon 2

{{!-- BEGIN do not edit content below, it is automatically generated 097ba52c-0c46-4ec0-827d-3c5880d3fd3a --}}

| SKU | Description | Region | Lifecycle | Replacement |
| :--- | :--- | :--- | :--- | :--- |
| PHN2KIT | Photon 2, Kit [x1] | Global | GA | |
| PHN2MEA | Photon 2 [x1] | Global | GA | |
| PHN2MTY | Photon 2, Tray [x50] | Global | GA | |
| PHN2EDGEKIT | Edge ML Kit for Photon 2 (Photon 2 included) | Global | Deprecated | |


{{!-- END do not edit content above, it is automatically generated  --}}

{{!-- BEGIN shared-blurb f6f8ed58-0c5d-4fb4-a850-34ec5bcc4075 --}}
### CE (Europe) - Photon 2

- [EU Declaration of Conformity](/assets/pdfs/particle-P2-Photon2-EU-DoC-RED-Cyber.pdf) (updated 2026-05-18)
- [Certificate of Conformity](/assets/pdfs/phn2-ce-certificate.pdf) 
- [Attestation](/assets/pdfs/phn2-ce-attestation.pdf)
- [EN 300-328 Bluetooth LE Test Report](/assets/pdfs/phn2-EN300-328-btle-test-report.pdf)
- [EN 300-328 Wi-Fi Test Report](/assets/pdfs/phn2-EN300-328-wifi-test-report.pdf)
- [EN 300-440 Wi-Fi 5 GHz Test Report](/assets/pdfs/phn2-EN300-440-wifi-test-report.pdf)
- [EN 301-489 Test Report](/assets/pdfs/phn2-EN301-489-test-report.pdf)
- [EN 301-893 Wi-Fi 5 GHz Test Report](/assets/pdfs/phn2-EN301-893-wifi-test-report.pdf)
- [EN 301-893 Dynamic Frequency Selection DFS Test Report](/assets/pdfs/phn2-EN301-893-dfs-test-report.pdf)
- [EN62311 Test Report](/assets/pdfs/phn2-EN62311-test-report.pdf)
- [EN62368 Test Report](/assets/pdfs/phn2-EN62368-test-report.pdf)
- [EN62479 Test Report](/assets/pdfs/phn2-EN62479-test-report.pdf)


### FCC (United States) - Photon 2

- FCC ID: 2AEMI-P2 (this is the same as the P2 because the Photon 2 includes the P2 module)
- [FCC Grant of Equipment Authorization (DTS)](/assets/pdfs/phn2-fcc-grant-dts.pdf)
- [FCC Grant of Equipment Authorization (NII)](/assets/pdfs/phn2-fcc-grant-nii.pdf)
{{!-- - [RF Exposure Report FCC Part 2, Section 2.1091](/assets/pdfs/phn2-fcc-rf-exposure.pdf) --}}
- [FCC 15.247 Bluetooth LE Test Report](/assets/pdfs/phn2-fcc-15-247-btle.pdf)
- [FCC 15.247 Wi-Fi Test Report](/assets/pdfs/phn2-fcc-15-247-wifi.pdf)
- [FCC 15.407 Test Report](/assets/pdfs/phn2-fcc-15-407.pdf)


### ISED (Canada) - Photon 2

- ISED: **20127-P2** (this is the same as the P2 because the Photon 2 includes the P2 module)
- [Certificate of Conformity](/assets/pdfs/phn2-ic-certificate.pdf)
- [ISED RSS-247 BTLE Test Report](/assets/pdfs/phn2-ic-rss247-btle.pdf)
- [ISED RSS-247 Wi-Fi 2.4 GHz Test Report](/assets/pdfs/phn2-ic-rss247-wifi.pdf)
- [ISED RSS-247 Wi-Fi 5 GHz Test Report](/assets/pdfs/phn2-ic-rss247-wifi5.pdf)
{{!-- - [ISED RSS-247 DFS Test Report](/assets/pdfs/phn2-ic-rss247-dfs.pdf)
  - [ISED RSS-102 RF Exposure Report](/assets/pdfs/phn2-ic-rf-exposure.pdf) --}}

### RoHS - Photon 2

- [RoHS Test Report](/assets/pdfs/phn2-rohs3.pdf)


### UKCA (United Kingdom) - Photon 2

- [UKCA Certification](/assets/pdfs/phn2-ukca.pdf)

### Japan - Photon 2

- [Japan Certificate of Compliance R210-274205](/assets/pdfs/p2-japan-certificate.pdf)
- [Japan MIC Bluetooth LE Test Report](/assets/pdfs/p2-japan-ble-test-report.pdf)
- [Japan MIC Wi-Fi 2.4 GHz Test Report](/assets/pdfs/p2-japan-wifi-2-4ghz-test-report.pdf)
- [Japan MIC Wi-Fi 5 GHz Test Report (part 1)](/assets/pdfs/p2-japan-wifi-5ghz-test-report-part1.pdf)
- [Japan MIC Wi-Fi 5 GHz Test Report (part 2)](/assets/pdfs/p2-japan-wifi-5ghz-test-report-part2.pdf)

### Trace antenna test report - Photon 2

- [P2 trace antenna test report](/assets/pdfs/p2-trace-antenna-test-report.pdf)

{{!-- END shared-blurb --}}


## T402 T404 Tracker SoM NorAm

{{!-- BEGIN do not edit content below, it is automatically generated ff0124f9-1fef-464c-ad08-4d1379202ede --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| T404MEA | Tracker SoM LTE M1 (NorAm, EtherSIM), [x1] | NORAM | BG96-MC | &check; | GA | |
| T404MKIT | Tracker SoM LTE M1 (NorAm, EtherSIM) Evaluation Kit, [x1] | NORAM | BG96-MC | &check; | GA | |
| T404MTY | Tracker SoM LTE M1 (NorAm, EtherSIM), Tray [x50] | NORAM | BG96-MC | &check; | GA | |
| T402MTY | Tracker SoM LTE M1 (NorAm), Tray [x50] | NORAM | BG96-MC |  | NRND | T404MTY|
| T402MEA | Tracker SoM LTE M1 (NorAm), [x1] | NORAM | BG96-MC |  | Deprecated | T404MEA|
| T402MKIT | Tracker SoM LTE M1 (NorAm) Evaluation Kit, [x1] | NORAM | BG96-MC |  | Deprecated | T404MKIT|


{{!-- END do not edit content above, it is automatically generated  --}}

### Bluetooth - T402 T404 Tracker SoM NorAm

- [Bluetooth](/assets/pdfs/t402-bluetooth.pdf)

### CE (Europe) - T402 T404 Tracker SoM NorAm

The T402 and T404 are not certified for use in Europe.

### FCC (United States) - T402 T404 Tracker SoM NorAm

- FCC ID: 2AEMI-T40X
- [Grant of equipment authorization (DTS)](/assets/pdfs/t402-fcc-dts.pdf)
- [Grant of equipment authorization (PCB)](/assets/pdfs/t402-fcc-pcb.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/t402-fcc-part15c.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247, Wi-Fi](/assets/pdfs/t402-fcc-wifi-part15c.pdf)
- [RF exposure report FCC Part 2, Section 2.1091](/assets/pdfs/t402-fcc-part2.pdf)
- [Attestation 15 Subpart B, Class B (sDoC)](/assets/pdfs/t402-fcc-part15b.pdf)
- [Test report FCC Part 15 Subpart B, Class B (sDoC)](/assets/pdfs/t402-fcc-part15b-test.pdf)
- [EMC Test report FCC Part 15 Subpart B, Class B (sDoC)](/assets/pdfs/t402-fcc-emc-part15b.pdf)
- [Test report FCC Part 15 Subpart C, Section 15.247](/assets/pdfs/t402-fcc-part15c.pdf)
- [Test report FCC Part 22](/assets/pdfs/t402-fcc-part22.pdf)
- [Test report FCC Part 24](/assets/pdfs/t402-fcc-part24.pdf)
- [Test report FCC Part 27](/assets/pdfs/t402-fcc-part27.pdf)


### ISED (Canada) - T402 T404 Tracker SoM NorAm

- ISED: **20127-T40X**.
- [Certificate of Conformity](/assets/pdfs/t402-ic-certificate.pdf)
- [Test Report BLE](/assets/pdfs/t402-ic-ble-test-report.pdf)
- [Test Report Wi-Fi](/assets/pdfs/t402-ic-wifi-test-report.pdf)
- [Test Report RS-130](/assets/pdfs/t402-ic-rs130.pdf)
- [Test Report RS-132](/assets/pdfs/t402-ic-rs132.pdf)
- [Test Report RS-133](/assets/pdfs/t402-ic-rs133.pdf)
- [Test Report RS-139](/assets/pdfs/t402-ic-rs139.pdf)
- [RF Exposure Report](/assets/pdfs/t402-ic-rf-exposure.pdf)
- [ISED RF Exposure Report](/assets/pdfs/t402-ic-ised-rf-exposure.pdf)
- [ICES-003 Issue 6:2016](/assets/pdfs/t402-ic-ices003.pdf)

### PTCRB - T402 Tracker SoM NorAm

- [Certificate of Conformity](/assets/pdfs/t402-ptcrb.pdf)
- EtherSIM devices (T404) do not require PTCRB certification

### RoHS - T402 T404 Tracker SoM NorAm

- [RoHS 3.0 Test Reports](/assets/pdfs/t402-rohs.pdf)



## T523 T524 Tracker SoM EMEAA

{{!-- BEGIN do not edit content below, it is automatically generated 33d26d3d-613c-4ebc-96d0-cc1488f6ce4d --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| T524MEA | Tracker SoM LTE CAT1/3G/2G (Europe, EtherSIM), [x1] | EMEAA | EG91-EX | &check; | GA | |
| T524MKIT | Tracker SoM LTE CAT1/3G/2G (Europe, EtherSIM) Evaluation Kit, [x1] | EMEAA | EG91-EX | &check; | GA | |
| T524MTY | Tracker SoM LTE CAT1/3G/2G (Europe, EtherSIM), Tray [x50] | EMEAA | EG91-EX | &check; | GA | |
| T523MKIT | Tracker SoM LTE CAT1/3G/2G (Europe) Evaluation Kit, [x1] | EMEAA | EG91-EX |  | NRND | T524MKIT|
| T523MEA | Tracker SoM LTE CAT1/3G/2G (Europe), [x1] | EMEAA | EG91-EX |  | Deprecated | T524MEA|
| T523MTY | Tracker SoM LTE CAT1/3G/2G (Europe), Tray [x50] | EMEAA | EG91-EX |  | Deprecated | T524MTY|


{{!-- END do not edit content above, it is automatically generated  --}}


### Bluetooth - T523 T524 Tracker SoM EMEAA

- [Bluetooth](/assets/pdfs/t523-bluetooth.pdf)


### CE (Europe) - T523 T524 Tracker SoM EMEAA

- [Summary](/assets/pdfs/t523-ce-summary.pdf)
- [EMC Test Report](/assets/pdfs/t523-ce-emc-test-report.pdf) (updated 2022-11-16)
- [EN 300 328 Test Report](/assets/pdfs/t523-EN300-328-test-report.pdf) (2.4 GHz ISM band) (updated 2022-11-16)
- [EN 300 330 Test Report](/assets/pdfs/t523-EN300-330-test-report.pdf) (NFC) (updated 2022-11-16)
- [EN 303 413 Test Report](/assets/pdfs/t523-EN303-413-test-report.pdf)
- [EN 301 489 Test Report](/assets/pdfs/t523-EN301-489-test-report.pdf) (updated 2022-11-16)
- [EN 301 511 Test Report](/assets/pdfs/t523-EN301-511-test-report.pdf) (GSM) (updated 2022-11-16)
- [EN 301 908 Test Report](/assets/pdfs/t523-EN301-908-test-report.pdf) (updated 2022-11-16)
- [EN-62311 Test Report](/assets/pdfs/t523-EN62311-test-report.pdf) (updated 2022-11-16)
- [EN-62311, EN-50665 Test Report](/assets/pdfs/t523-EN50665-test-report.pdf) (updated 2022-11-16)
- [EN-62368 Test Report](/assets/pdfs/t523-EN62368-test-report.pdf) (updated 2022-11-16)
- [EN-62479, EN-50663 Test Report](/assets/pdfs/t523-EN62479-test-report.pdf) (updated 2022-11-16)
- [RoHS 3.0 Test Reports](/assets/pdfs/t523-rohs.pdf)

### FCC (United States) - T523 T524 Tracker SoM EMEAA

The T523 and T524 is not FCC certified as it does not support the cellular bands used in the United States. The T404 should be used instead.

### ISED (Canada) - T523 T524 Tracker SoM EMEAA

The T523 and T524 is not FCC certified as it does not support the cellular bands used in the Canada. The T404 should be used instead.

### RoHS - T523 T524 Tracker SoM EMEAA

- [RoHS 3.0 Test Reports](/assets/pdfs/t523-rohs.pdf)


### UKCA (United Kingdom) - T523 T524 Tracker SoM EMEAA

- [UKCA Certification](/assets/pdfs/t524-ukca.pdf) (updated 2022-11-16)


## Tachyon


{{!-- BEGIN do not edit content below, it is automatically generated 17be9816-9d0d-48f4-ba5e-8d192ba4300d --}}

| SKU | Description | Region  | Modem | EtherSIM | Lifecycle | Replacement |
| :--- | :--- | :---  | :--- | :---: | :--- | :--- |
| TACH4NA | Tachyon 4GB RAM / 64GB Flash (NorAm), [x1] | NORAM | SG560D-NA |  | In development | |
| TACH4ROW | Tachyon 4GB RAM / 64GB Flash (EMEA), [x1] | EMEAA | SG560D-EM |  | In development | |
| TACH8NA | Tachyon 8GB RAM / 128GB Flash (NorAm), [x1] | NORAM | SG560D-NA |  | In development | |
| TACH8ROW | Tachyon 8GB RAM / 128GB Flash (EMEA), [x1] | EMEAA | SG560D-EM |  | In development | |


{{!-- END do not edit content above, it is automatically generated  --}}

{{!-- BEGIN shared-blurb 7592ab73-1be1-4f08-bd25-2923a6fb9e73 --}}
### FCC (United States) - TACH4NA TACH8NA

- FCC ID: 2AEMI-TACHYON
- [Grant of equipment authorization (DTS)](/assets/pdfs/tach8na-fcc-dts.pdf)
- [Grant of equipment authorization (PCB)](/assets/pdfs/tach8na-fcc-pcb.pdf)
- [Grant of equipment authorization (NII)](/assets/pdfs/tach8na-fcc-nii.pdf)
- [Grant of equipment authorization (DSS)](/assets/pdfs/tach8na-fcc-dss.pdf)
- [Grant of equipment authorization (CBE)](/assets/pdfs/tach8na-fcc-cbe.pdf)
- [Grant of equipment authorization (6ID)](/assets/pdfs/tach8na-fcc-6id.pdf)
- [Test report FCC Part 15 Subpart B](/assets/pdfs/tach8na-fcc-15b.pdf)
- [Test report FCC - Bluetooth](/assets/pdfs/tach8na-fcc-bluetooth.pdf)
- [Test report FCC - BLE](/assets/pdfs/tach8na-fcc-ble.pdf)
- [Test report FCC - 2.4 GHz Wi-Fi ](/assets/pdfs/tach8na-fcc-2_4g-wifi.pdf)
- [Test report FCC - 5 GHz Wi-Fi - Part 1](/assets/pdfs/tach8na-fcc-5g-wifi-1.pdf)
- [Test report FCC - 5 GHz Wi-Fi - Part 2](/assets/pdfs/tach8na-fcc-5g-wifi-2.pdf)
- [Test report FCC - 5 GHz Wi-Fi - Part 3](/assets/pdfs/tach8na-fcc-5g-wifi-3.pdf)
- [Test report FCC - 6 GHz Wi-Fi - Part 1](/assets/pdfs/tach8na-fcc-6g-wifi-1.pdf)
- [Test report FCC - 6 GHz Wi-Fi - Part 2](/assets/pdfs/tach8na-fcc-6g-wifi-2.pdf)
- [Test report FCC - 6 GHz Wi-Fi - Part 1](/assets/pdfs/tach8na-fcc-6g-wifi-3.pdf)
- [Test report FCC - DFS](/assets/pdfs/tach8na-fcc-dfs.pdf)
- [Test report FCC - Cellular](/assets/pdfs/tach8na-fcc-cellular.pdf)
- [Test report FCC - Cellular - NR](/assets/pdfs/tach8na-fcc-cellular-nr.pdf)
- [Test report FCC - MPE](/assets/pdfs/tach8na-fcc-mpe.pdf)
- [Test report FCC - Title 47 Part 96.47](/assets/pdfs/tach8na-fcc-47-96-47.pdf)


### ISED (Canada) - TACH4NA TACH8NA
- ISED ID: 20127-TACHYON
- [Certificate](/assets/pdfs/tach8na-ised.pdf)
- The test reports are the same as the testing for for FCC (United States)


### CE (Europe) - TACH4ROW TACH8ROW
- [EU Declaration of Conformity](/assets/pdfs/particle-Tachyon-EU-DoC-RED-Cyber-May_19_2026.pdf) (updated 2026-06-01)
- [Summary](/assets/pdfs/tach8row-ce-summary.pdf)
- [EMC Test Report](/assets/pdfs/tach8row-ce-emc-test-report.pdf)
- [EN-62311 Test Report](/assets/pdfs/tach8row-EN62311-test-report.pdf) 
- [EN 301 511 Test Report](/assets/pdfs/tach8row-EN301-511-test-report.pdf) (2G GSM) 
- [EN 301 908-1 Test Report](/assets/pdfs/tach8row-EN301-908-1-test-report.pdf) 
- [EN 301 908-2 Test Report](/assets/pdfs/tach8row-EN301-908-2-test-report.pdf) (3G)
- [EN 301 908-13 Test Report](/assets/pdfs/tach8row-EN301-908-13-test-report.pdf) (4G)
- [EN 301 908-25 Test Report](/assets/pdfs/tach8row-EN301-908-25-test-report.pdf) (5G)
- [EN 300 328 Test Report - BT](/assets/pdfs/tach8row-EN300-328-bt-test-report.pdf)
- [EN 300 328 Test Report - BLE](/assets/pdfs/tach8row-EN300-328-ble-test-report.pdf)
- [EN 300 328 Test Report - Wi-Fi 2.4 GHz](/assets/pdfs/tach8row-EN300-328-wifi-2-4-test-report.pdf)
- [EN 300 328 Test Report - Wi-Fi 5 GHz](/assets/pdfs/tach8row-EN300-328-wifi-5-test-report.pdf)
- [EN 300 328 Test Report - Wi-Fi 5.8 GHz](/assets/pdfs/tach8row-EN300-328-wifi-5-8-test-report.pdf)
- [EN 303 413 Test Report](/assets/pdfs/tach8row-EN303-413-test-report.pdf)
- [EN 303 687 Test Report](/assets/pdfs/tach8row-EN303-687-test-report.pdf)
- [EN-62368 Test Report](/assets/pdfs/tach8row-EN62368-test-report.pdf) (safety)


### RoHS - TACH4ROW TACH8ROW
- [RoHS Certificate](/assets/pdfs/tach8row-rohs-certificate.pdf)
- [RoHS Test Reports](/assets/pdfs/tach8row-rohs-test-report.pdf)

{{!-- END shared-blurb --}}

## Xenon

The Xenon is deprecated. 

### CE (Europe) - Xenon

- [Summary](/assets/pdfs/xenon-ce-summary.pdf)
- [EMC Test Report](/assets/pdfs/xenon-ce-emc-test-report.pdf)
- [RED Mesh Test Report](/assets/pdfs/xenon-mesh-ce-test-report.pdf)
- [RED NFC Test Report](/assets/pdfs/xenon-nfc-ce-test-report.pdf)
- [EN-60950 Test Report](/assets/pdfs/xenon-EN60950-test-report.pdf)
- [EN-62311 Test Report](/assets/pdfs/xenon-EN62311-test-report.pdf)
- [EN-62479 Test Report](/assets/pdfs/xenon-EN62479-test-report.pdf)
- [RoHS 3.0 Test Report](/assets/pdfs/xenon-rohs.pdf)

### FCC (United States) - Xenon

802.15.4 certification:

- FCC ID: [2AEMI-XENN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=ugNeG69Gjl0KuJ%2Fo9IiqNg%3D%3D&fcc_id=2AEMI-XENN)
- [Certificate of Conformity](/assets/pdfs/xenon-mesh-fcc.pdf)
- [Test reports](/assets/pdfs/xenon-mesh-fcc-test-report.pdf)

NFC certification:

- FCC ID: [2AEMI-XENN](https://apps.fcc.gov/oetcf/eas/reports/ViewExhibitReport.cfm?mode=Exhibits&RequestTimeout=500&calledFromFrame=N&application_id=BsbBaeGLV6xp1u%2BNfGYUDw%3D%3D&fcc_id=2AEMI-XENN)
- [Certificate of Conformity](/assets/pdfs/xenon-nfc-fcc.pdf)
- [Test reports](/assets/pdfs/xenon-nfc-fcc-test-report.pdf)


### ISED (Canada) - Xenon
- ISED: **20127-XENN**.
- [Certificate of Conformity](/assets/pdfs/xenon-ic.pdf)
- [Test Report Mesh](/assets/pdfs/xenon-mesh-ic-test-report.pdf)
- [Test Report NFC](/assets/pdfs/xenon-nfc-ic-test-report.pdf)


### JRL (Japan) - Xenon

- [JRL 38.24.1 Certificate of Conformity](/assets/pdfs/xenon-jrl.pdf)
- [Test Report](/assets/pdfs/xenon-jrl-ble-test-report.pdf)


### RoHS - Xenon

- [RoHS 3.0 Test Reports](/assets/pdfs/xenon-rohs.pdf)
