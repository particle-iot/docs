# Zendesk ticket form to HubSpot mapping (Phase 0 export)

Generated from src/assets/files/ticketForms.json. Draft for review. "Always shown" = fields not controlled by a condition; "Branch on" = conditional child fields per parent option. Option names are the human-readable `name` values.

## Help With My Order (360001073373)
Always shown:
  - 'Select a category' (tagger, 360026060074) [Placing an Order; Pricing; Shipping; Issues and Returns]
  - 'Attachments' (textarea, 8688454802459)
Branch on 'Select a category' (tagger, 360026060074) [Placing an Order; Pricing; Shipping; Issues and Returns]:
  * Placing an Order:
      - 'Order number (if applicable)' (text, 360025997694) optional
      - 'Select a question' (tagger, 360026631653) optional [I am having trouble accessing the retail store; I am having trouble accessing the wholesale store; I can't find the product(s) I am looking for; I have another question about order placement]
  * Pricing:
      - 'Order number (if applicable)' (text, 360025997694) optional
      - 'Select a question' (tagger, 360026658914) optional [I have a question about shipping and handling rates; I have a question about product pricing; I need my account to be marked as tax-exempt; I have another pricing question]
  * Shipping:
      - 'Order number (if applicable)' (text, 360025997694) optional
      - 'Select a question' (tagger, 360026658994) optional [My international order is stuck in customs and I need help.; What is the shipping status of my order?; I have a question about shipping options.; I have another shipping question.]
  * Issues and Returns:
      - 'Order number (if applicable)' (text, 360025997694) optional
      - 'Select a question' (tagger, 360026659254) optional [I'd like more information on returns; I am missing items from my order; I received the wrong items in my order; The items that I received are broken; I have another returns question]

## Managing Billing & Subscriptions (360001730794)
Always shown:
  - 'Select an Issue:' (tagger, 360026632133) [I need an invoice for my subscription service.; I need a copy of my invoice for my order.; I have a question about an invoice that I received.; I need my account to be marked as tax-exempt.; I would like to discuss my contract.; I am experiencing technical difficulties with billing.; I would like to submit a purchase order (enterprise only); I have a question about a recent subscription charge; I have another billing question.]
  - 'Order number (if applicable)' (text, 360025997694)
  - 'Attachments' (textarea, 8688454802459)

## I Am Unable to Log In to My Account (incl. 2FA Issues) (360006636853)
Always shown:
  - 'Account ID' (text, 360056036113)
  - 'Login Issue Type' (tagger, 360056120693) [Cannot Log In (Error in Login Page); Blocked from Logging In Due to 2FA/MFA Issue; I Don't Know My Login Credentials]
Branch on 'Login Issue Type' (tagger, 360056120693) [Cannot Log In (Error in Login Page); Blocked from Logging In Due to 2FA/MFA Issue; I Don't Know My Login Credentials]:
  * Blocked from Logging In Due to 2FA/MFA Issue:
      - 'Last Four Digits and Expiration Date of CC' (text, 360055034734) REQUIRED
  * Cannot Log In (Error in Login Page):
      - 'Browser Type' (textarea, 360055034774) optional
      - 'Are you connecting via a VPN?' (text, 1500000021382) REQUIRED

## Cellular Connectivity Issues (360006631353)
Always shown:
  - 'At the Status Page, there are no ongoing incidents.' (tagger, 5777314619035) [No ongoing incidents]
  - 'Related to 3G sunset?' (tagger, 5799117305499) [I have read the below links.]
  - 'Device Type' (tagger, 360055071054) [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Something Else]
  - 'Device ID(s)' (textarea, 360056043053)
  - 'Device OS Version' (multiselect, 360056039773) [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
  - 'LED Status' (multiselect, 360055033874) [Breathing Cyan / Light Blue; Cannot Verify Status LED (No Access to Device); Blinking Cyan / Light Blue (Trying to Connect to the Cloud); Blinking Green (Trying to Connect to the Network); Breathing Magenta (Safe Mode); Blinking Yellow (DFU Mode); Blinking Red; Blinking Red SOS Code (Please Specify SOS Code); Breathing White (Modem Off); Blinking Dark Blue (Listening Mode); Frozen Status LED; No Status LED]
  - 'GPS Coordinates or Street Address' (textarea, 360055034214)
  - 'Nearby Devices That Can Connect' (textarea, 360056043073)
  - 'Expected Firmware Behavior (e.g. Sleep Cycle)' (textarea, 360056043093)
  - 'Community Post Link' (textarea, 360026958653)
Branch on 'Device Type' (tagger, 360055071054) [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Something Else]:
  * Tracker One:
      - 'Are You Able to Source Debug Logs From Your Tracker?' (textarea, 360055104874) optional
      - 'Tracker Edge Firmware Version' (text, 1500000014802) REQUIRED
  * Tracker SoM LTE Cat-M1 (NorAm):
      - 'Are You Able to Source Debug Logs From Your Tracker?' (textarea, 360055104874) optional
      - 'Tracker Edge Firmware Version' (text, 1500000014802) REQUIRED
  * Tracker SoM LTE Cat-1 (EMEA):
      - 'Are You Able to Source Debug Logs From Your Tracker?' (textarea, 360055104874) optional
      - 'Tracker Edge Firmware Version' (text, 1500000014802) REQUIRED
  * B-Series LTE Cat-M1 (B402):
      - 'Are You Able to Source Logs from Boron Cloud Debug?' (textarea, 1500000047961) optional
  * B-Series LTE Cat-1 (B523):
      - 'Are You Able to Source Logs from Boron Cloud Debug?' (textarea, 1500000047961) optional
  * Boron LTE Cat-M1:
      - 'Are You Able to Source Logs from Boron Cloud Debug?' (textarea, 1500000047961) optional
  * Boron 2G/3G:
      - 'Are You Able to Source Logs from Boron Cloud Debug?' (textarea, 1500000047961) optional
  * E-Series LTE Cat-M1:
      - 'Are You Able to Source Logs from Electron Cloud Debug?' (textarea, 1500000050462) optional
  * E-Series 2G/3G:
      - 'Are You Able to Source Logs from Electron Cloud Debug?' (textarea, 1500000050462) optional
  * Electron 2G/3G:
      - 'Are You Able to Source Logs from Electron Cloud Debug?' (textarea, 1500000050462) optional

## WiFi Connectivity Issues (1500000002842)
Always shown:
  - 'Device Type' (multiselect, 360055033134) [Argon; Photon; P1; Spark Core (Discontinued); Something Else]
  - 'Device ID(s)' (textarea, 360056043053)
  - 'Device OS Version' (multiselect, 360056039773) [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
  - 'LED Status' (multiselect, 360055033874) [Breathing Cyan / Light Blue; Cannot Verify Status LED (No Access to Device); Blinking Cyan / Light Blue (Trying to Connect to the Cloud); Blinking Green (Trying to Connect to the Network); Breathing Magenta (Safe Mode); Blinking Yellow (DFU Mode); Blinking Red; Blinking Red SOS Code (Please Specify SOS Code); Breathing White (Modem Off); Blinking Dark Blue (Listening Mode); Frozen Status LED; No Status LED]
  - 'Network Information' (tagger, 360026963213) [I am using a home WiFi connection.; I am using a corporate WiFi connection.]
  - 'Does Your Network Involve a Captive Portal?' (text, 360055076154)
  - 'Are There Firewalls Active on Your Network?' (text, 1500000021082)
  - 'Have You Been Able to Connect this Device to a Mobile Hotspot?' (tagger, 360056043193) [Yes; No; Have Not Attempted]
  - 'Devices on the Same Network that Can Connect' (textarea, 360056043233)
  - 'Are You Able to Source Logs from WiFi Cloud Debug?' (textarea, 1500000048761)
  - 'Community Post Link' (textarea, 360026958653)

## Cannot Set Up My New Device (360005653294)
Always shown:
  - 'The "Setup Troubleshooting" Doc Does Not Resolve My Issue' (tagger, 1260805645709) [Yes; No]
  - 'Account ID' (text, 360056036113)
  - 'Device Type' (multiselect, 360055029414) [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
  - 'Device ID(s)' (textarea, 360056043053)
  - 'LED Status' (multiselect, 360055033874) [Breathing Cyan / Light Blue; Cannot Verify Status LED (No Access to Device); Blinking Cyan / Light Blue (Trying to Connect to the Cloud); Blinking Green (Trying to Connect to the Network); Breathing Magenta (Safe Mode); Blinking Yellow (DFU Mode); Blinking Red; Blinking Red SOS Code (Please Specify SOS Code); Breathing White (Modem Off); Blinking Dark Blue (Listening Mode); Frozen Status LED; No Status LED]
  - 'Setup Method' (multiselect, 1500000016641) [setup.particle.io; Mobile App; CLI; Console / Product Import; Web IDE; Another Method]
  - 'Where is the Issue in the Setup Process ?' (multiselect, 1500000016661) [Cannot Activate My SIM; Cannot Get My Device to Connect; Cannot Claim My Device; Cannot Import My Device into a Product; Something Else]
  - 'Community Post Link' (textarea, 360026958653)

## SIM Not Activating / Deactivating / Unpausing (1500000002902)
Always shown:
  - 'At the Status Page, there are no ongoing incidents.' (tagger, 5777314619035) [No ongoing incidents]
  - 'SIM Issues' (multiselect, 360056045853) [SIM Stuck In "Updating"; SIM Overran Data Limit; SIM Did Not Import; SIM Will Not Activate; SIM Will Not Deactivate; Another Issue]
  - 'ICCID(s)' (textarea, 360026982714)

## My Device's Status LED is Blinking Cyan, Red, Yellow, or Dark Blue (360005659054)
Always shown:
  - 'Device Restore' (checkbox, 1260817480909)
  - 'Device Type' (tagger, 360056081933) [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
  - 'LED Status' (tagger, 1500000056042) [Breathing Cyan / Light Blue; Cannot Verify Status LED (No Access to Device); Blinking Cyan / Light Blue (Trying to Connect to the Cloud); Blinking Green (Trying to Connect to the Network); Breathing Magenta (Safe Mode); Blinking Yellow (DFU Mode); Blinking Red; Blinking Red SOS Code (Please Specify SOS Code); Breathing White (Modem Off); Blinking Dark Blue (Listening Mode); Frozen Status LED; No Status LED]
  - 'Device ID(s)' (textarea, 360056043053)
  - 'Device OS Version' (multiselect, 360056039773) [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
  - 'Community Post Link' (textarea, 360026958653)
Branch on 'LED Status' (tagger, 1500000056042) [Breathing Cyan / Light Blue; Cannot Verify Status LED (No Access to Device); Blinking Cyan / Light Blue (Trying to Connect to the Cloud); Blinking Green (Trying to Connect to the Network); Breathing Magenta (Safe Mode); Blinking Yellow (DFU Mode); Blinking Red; Blinking Red SOS Code (Please Specify SOS Code); Breathing White (Modem Off); Blinking Dark Blue (Listening Mode); Frozen Status LED; No Status LED]:
  * Blinking Red:
      - 'How Is Your Device Powered?' (textarea, 360056120253) REQUIRED
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
      - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) REQUIRED [Yes; No]
      - 'What Is Your Device Mounted On?' (tagger, 1500000053121) REQUIRED [Breadboard (please check for shorts); Custom PCB; Consumer PCB (please specify); Standalone (nothing); Foam Packaging (please remove from foam!); Other]
  * Blinking Red SOS Code (Please Specify SOS Code):
      - 'How Is Your Device Powered?' (textarea, 360056120253) REQUIRED
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
      - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) REQUIRED [Yes; No]
      - 'What Is Your Device Mounted On?' (tagger, 1500000053121) REQUIRED [Breadboard (please check for shorts); Custom PCB; Consumer PCB (please specify); Standalone (nothing); Foam Packaging (please remove from foam!); Other]
  * Frozen Status LED:
      - 'How Is Your Device Powered?' (textarea, 360056120253) REQUIRED
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
      - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) REQUIRED [Yes; No]
      - 'What Is Your Device Mounted On?' (tagger, 1500000053121) REQUIRED [Breadboard (please check for shorts); Custom PCB; Consumer PCB (please specify); Standalone (nothing); Foam Packaging (please remove from foam!); Other]
  * No Status LED:
      - 'How Is Your Device Powered?' (textarea, 360056120253) REQUIRED
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
      - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) REQUIRED [Yes; No]
      - 'What Is Your Device Mounted On?' (tagger, 1500000053121) REQUIRED [Breadboard (please check for shorts); Custom PCB; Consumer PCB (please specify); Standalone (nothing); Foam Packaging (please remove from foam!); Other]
  * Breathing Magenta (Safe Mode):
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
      - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) REQUIRED [Yes; No]
  * Blinking Yellow (DFU Mode):
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
      - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) REQUIRED [Yes; No]
  * Breathing White (Modem Off):
      - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) REQUIRED [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]
  * Blinking Cyan / Light Blue (Trying to Connect to the Cloud):
      - 'The "Device Blinking Cyan" Support Article Does Not Resolve My Issue' (tagger, 360056141253) REQUIRED [Yes; No]
  * Blinking Dark Blue (Listening Mode):
      - 'The "Device Blinking Dark Blue" Support Article Does Not Resolve My Issue' (tagger, 360056141433) REQUIRED [Yes; No]

## My Device is Unresponsive (Frozen or No Status LED) (1500000008462)
Always shown:
  - 'Device Restore' (checkbox, 1260817480909)
  - 'Device Type' (tagger, 360056081933) [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
  - 'Device ID(s)' (textarea, 360056043053)
  - 'Device OS Version' (multiselect, 360056039773) [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
  - 'LED Status' (multiselect, 360055033874) [Breathing Cyan / Light Blue; Cannot Verify Status LED (No Access to Device); Blinking Cyan / Light Blue (Trying to Connect to the Cloud); Blinking Green (Trying to Connect to the Network); Breathing Magenta (Safe Mode); Blinking Yellow (DFU Mode); Blinking Red; Blinking Red SOS Code (Please Specify SOS Code); Breathing White (Modem Off); Blinking Dark Blue (Listening Mode); Frozen Status LED; No Status LED]
  - 'I Have Reviewed the "Device Blinking Red, Yellow, or Frozen/No LED" Support Article' (tagger, 360056141453) [Yes; No]
  - 'How Is Your Device Powered?' (textarea, 360056120253)
  - 'What Is Your Device Mounted On?' (tagger, 1500000053121) [Breadboard (please check for shorts); Custom PCB; Consumer PCB (please specify); Standalone (nothing); Foam Packaging (please remove from foam!); Other]
  - 'How Did this Device Most Recently Receive its Application Firmware?' (tagger, 360056120293) [Never Been Flashed (Factory); Via Web IDE; Via Workbench/CLI OTA; Via Workbench/CLI Local Flash (DFU); Via Product Firmware Release; Via JTAG/SWD or Some Other Means]

## Console / Web IDE Issue (1500000002882)
Always shown:
  - 'Account ID' (text, 360056036113)
  - 'Error Messaging' (textarea, 360056043733)
  - 'URL to Page' (textarea, 360055034754)
  - 'Browser Type' (textarea, 360055034774)
  - 'Are There Firewalls Active on Your Network?' (text, 1500000021082)
  - 'Are you connecting via a VPN?' (text, 1500000021382)
  - 'Computer OS' (textarea, 360056043773)

## Workbench / CLI Issue (360006636893)
Always shown:
  - 'Developer Tool Issue Category' (tagger, 360056044093) [Workbench; CLI; Dev (Deprecated)]
  - 'Account ID' (text, 360056036113)
  - 'Issue Type' (tagger, 1500000020141) [Installation; Local Compile; Cloud Compile; Local Flash; Cloud Flash; Debug; Other]
  - 'Computer OS' (textarea, 360056043773)
Branch on 'Developer Tool Issue Category' (tagger, 360056044093) [Workbench; CLI; Dev (Deprecated)]:
  * CLI:
      - 'CLI Version' (text, 360055035894) REQUIRED
      - 'Particle Directory Contents' (textarea, 360055036034) optional
      - 'CLI Installation Type' (tagger, 360055036194) REQUIRED [Normal Installation; Advanced Installation; I Don't Remember]
      - 'CLI Issue Referral' (tagger, 1260802583329) REQUIRED [Yes; No]
  * Workbench:
      - 'Workbench Issue Referral' (tagger, 1260802583309) REQUIRED [Yes; No]
      - 'I Have Updated to the Most Recent Version of Particle Workbench and VSCode' (tagger, 1500000072801) optional [Yes; No; I Don't Know]
      - 'I Have Tried Disabling Other Extensions in VSCode' (tagger, 1500000072961) REQUIRED [Yes; No]
Branch on 'Issue Type' (tagger, 1500000020141) [Installation; Local Compile; Cloud Compile; Local Flash; Cloud Flash; Debug; Other]:
  * Local Compile:
      - 'Device Type' (multiselect, 360055029414) REQUIRED [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
      - 'Device OS Version' (multiselect, 360056039773) REQUIRED [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
  * Cloud Compile:
      - 'Device Type' (multiselect, 360055029414) REQUIRED [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
      - 'Device OS Version' (multiselect, 360056039773) REQUIRED [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
  * Local Flash:
      - 'Device Type' (multiselect, 360055029414) REQUIRED [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
      - 'Device OS Version' (multiselect, 360056039773) REQUIRED [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
      - 'Device ID(s)' (textarea, 360056043053) REQUIRED
  * Cloud Flash:
      - 'Device Type' (multiselect, 360055029414) REQUIRED [Tracker One; Tracker SoM LTE Cat-M1 (NorAm); Tracker SoM LTE Cat-1 (EMEA); B-Series LTE Cat-M1 (B402); B-Series LTE Cat-1 (B523); Boron LTE Cat-M1; Boron 2G/3G; Argon; E-Series LTE Cat-M1; E-Series 2G/3G; Electron 2G/3G; Photon; P1; Xenon (Discontinued); Spark Core (Discontinued); Something Else]
      - 'Device OS Version' (multiselect, 360056039773) REQUIRED [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
      - 'Device ID(s)' (textarea, 360056043053) REQUIRED

## Cloud API Not Performing As Expected  (360005653314)
Always shown:
  - 'Cloud API Guide' (checkbox, 1260817424610)
  - 'Account ID' (text, 360056036113)
  - 'Error Messaging' (textarea, 360056043733)

## Webhooks / Integrations Not Performing As Expected  (1500000002701)
Always shown:
  - 'At the Status Page, there are no ongoing incidents.' (tagger, 5777314619035) [No ongoing incidents]
  - 'Account ID' (text, 360056036113)
  - 'Product Name or ID (If Applicable)' (textarea, 360056045453)
  - 'The "Webhooks/Integrations Troubleshooting Guide" Support Article Does Not Resolve My Issue' (tagger, 1260804097730) [Yes; No]
  - 'Webhook Name' (text, 360055036274)
  - 'Error Code from Webhook' (textarea, 360056045473)

## I Have Another Technical Issue (360006636913)
Always shown:
  - 'Select an Issue:' (tagger, 1500000019321) [I have a question about cellular carriers.; I need help understanding my data consumption.; I would like to use my device with at 3rd Party SIM card.; I need help with a transfer of device ownership.; I need help with getting a GPS lock for my Tracker.; I have a question about peripherals (e.g. SPI, I2C).; I have a question about Particle hardware.; I have a question about Particle's firmware APIs.; I need help with the "u-blox 124-Day Issue".; I need help with Certifications.; I am experiencing an issue with the Mobile App.; I have another issue.; I have a question about Power Management.; I have a question about Sleep.]
  - 'Community Post Link' (textarea, 360026958653)
Branch on 'Select an Issue:' (tagger, 1500000019321) [I have a question about cellular carriers.; I need help understanding my data consumption.; I would like to use my device with at 3rd Party SIM card.; I need help with a transfer of device ownership.; I need help with getting a GPS lock for my Tracker.; I have a question about peripherals (e.g. SPI, I2C).; I have a question about Particle hardware.; I have a question about Particle's firmware APIs.; I need help with the "u-blox 124-Day Issue".; I need help with Certifications.; I am experiencing an issue with the Mobile App.; I have another issue.; I have a question about Power Management.; I have a question about Sleep.]:
  * I need help with the "u-blox 124-Day Issue".:
      - 'Device Type' (multiselect, 360048593434) REQUIRED [Electron LTE; E-Series LTE; Boron LTE; Something Else]
      - 'Serial Number(s)' (text, 360056084113) REQUIRED
  * I need help understanding my data consumption.:
      - 'My Question is Not Resolved by the "Understanding My Data Consumption" Support Article' (checkbox, 360055073414) optional
  * I need help with getting a GPS lock for my Tracker.:
      - 'Device OS Version' (multiselect, 360056039773) REQUIRED [3.2.0; 3.1.0; 3.0.0; 3.0.0-rc.2/rc.1/beta; 2.3.0-rc.1; 2.2.0; 2.1.0; 2.0.2; 2.0.1; 2.0.0; 2.0.0-rc.1-4; 1.5.0 - 1.5.4; 1.4.0 - 1.4.4; 1.3.0 - 1.3.1; 1.2.0 - 1.2.1; < 1.2.1; N/A]
      - 'Device ID(s)' (textarea, 360056043053) REQUIRED
      - 'Tracker Edge Firmware Version' (text, 1500000014802) REQUIRED
  * I have a question about Particle hardware.:
      - "My Question is Not Resolved by Reviewing Particle's Datasheets" (checkbox, 1500000019002) optional
  * I have a question about Particle's firmware APIs.:
      - "My Question is Not Resolved by Reviewing Particle's API Reference Page" (checkbox, 1500000019042) optional
  * I have a question about cellular carriers.:
      - 'My Question is not resolved by the cellular carrier reference guide' (checkbox, 1500000019481) optional
  * I need help with a transfer of device ownership.:
      - 'My Question is Not Resolved by the "How Can I Transfer My Device to Another Account?" Support Article' (checkbox, 1500000019501) optional
  * I am experiencing an issue with the Mobile App.:
      - 'Select a Mobile App Issue Type:' (tagger, 1500000073181) REQUIRED [Setting Up My Device; Using Tinker; The Mobile App Doesn't Work on My Phone (Please Specify Make & Model); Something Else]
  * I would like to use my device with at 3rd Party SIM card.:
      - "Particle's 3rd Party SIM Documentation Does Not Address My Issue" (tagger, 1500000220882) REQUIRED [Yes; No]
  * I need help with Certifications.:
      - "Particle's Certification Documentation Does Not Address My Issue" (tagger, 1500000222461) optional [Yes; No]

## I Have Another Non-Technical Issue (360000327294)
Always shown:
  - 'Select an Issue:' (tagger, 360026994354) [I need help deactivating my SIM card(s).; I am an Educator/Not-for-Profit and am looking for a discount.; I would like to become a Particle distributor and am unsure of where to start.; I submitted my resume and would like to follow up.; I'd like Particle to sponsor or attend my event.; I have a question about a current promotion or about a promotional e-mail that I received.]
Branch on 'Select an Issue:' (tagger, 360026994354) [I need help deactivating my SIM card(s).; I am an Educator/Not-for-Profit and am looking for a discount.; I would like to become a Particle distributor and am unsure of where to start.; I submitted my resume and would like to follow up.; I'd like Particle to sponsor or attend my event.; I have a question about a current promotion or about a promotional e-mail that I received.]:
  * I need help deactivating my SIM card(s).:
      - 'Account ID' (text, 360026688693) optional
      - 'Device ID(s)' (textarea, 360026688713) optional
      - 'Community Post Link' (textarea, 360026958653) optional
  * I am an Educator/Not-for-Profit and am looking for a discount.:
      - 'Community Post Link' (textarea, 360026958653) optional
      - 'Account ID' (text, 360026688693) optional
  * I would like to become a Particle distributor and am unsure of where to start.:
      - 'Account ID' (text, 360026688693) optional
      - 'Community Post Link' (textarea, 360026958653) optional
  * I submitted my resume and would like to follow up.:
      - 'Account ID' (text, 360026688693) optional
      - 'Community Post Link' (textarea, 360026958653) optional
  * I'd like Particle to sponsor or attend my event.:
      - 'Account ID' (text, 360026688693) optional
      - 'Community Post Link' (textarea, 360026958653) optional

## Upgrading My Account to the Basic Plan (1260809279669)
Always shown:
  - 'Account ID' (text, 360026688693)
  - 'Organization Name' (text, 1260816805770)
  - 'Product IDs' (textarea, 1260816805710)
  - 'Number of Blocks Requested' (integer, 35857529914907)

## Cancel my basic/plus plan (35853786106395)
Always shown:
  - 'Organization Name' (text, 1260816805770)
  - 'Why are you cancelling your Basic/Plus plan?' (tagger, 37958334330779) [Project or Business Lost Funding; Particle Pricing Too Expensive; Product/Feature Gap(s); Unrelated development issue (for example, power supply issues); Found Other Product Solution; My project or business is seasonal in nature; Lack of Demand from End Customers; Other - please enter reason when submitting cancellation request]
  - 'I confirm that I would like to cancel my Basic/Plus plan' (checkbox, 35853606540187)
  - 'Basic/Plus plan cancellation date' (text, 35853686140699)

## Request from device doctor tool (7521710158235)
Always shown:
  - 'Device ID(s)' (textarea, 360056043053)
  - 'ICCID(s)' (textarea, 360026982714)
  - 'Organization' (text, 7522488707227)
  - 'Account information' (textarea, 7521824368795)
  - 'Network information' (textarea, 7521832693787)
  - 'GNSS Information' (textarea, 7521793229083)
  - 'Debug logs' (textarea, 7521822852635)

## Sample request (11779868461851)
Always shown:
  - 'Attachments' (textarea, 8688454802459)

## Help with my Kickstarter Pledge (28756428183451)
Always shown:
  - 'Kickstarter Question Type' (tagger, 28756345509275) [Add on to my pledge.; Update my shipping address.; Cancel my order.; Other (non-technical) question.]
  - 'Order number (if applicable)' (text, 360025997694)
