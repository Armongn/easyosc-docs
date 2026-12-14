---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 5170d0cc
---

# Privacy policy

*Last updated: 14 December 2026*

This policy covers **easyOSC** (free) and **easyOSC Pro** (paid) for Android, **easyOSC for Windows**, and **easyOSCNode**. All four are made by Vincent Le Moigne and offered "as is".

## In short

- No account, no analytics, no advertising.
- easyOSC has no server: nothing you do in it is sent to us.
- It sends only what you set up, to the addresses you choose.

## What stays on your device

Your layouts, settings, images, videos, themes and recent addresses stay on your phone or your computer. Passwords (a projector, a TCP device) are kept in the system's secure storage and are sent only to that device.

**Android's own backup, easyOSC Pro only.** If backup is turned on in your phone's settings, Android copies your easyOSC settings, layouts and themes to **your** Google account, and to a new phone when you change. Images, videos, logs and passwords are left out. You can turn this off in Android's settings. The free edition is not backed up.

## What easyOSC sends, and where

- **OSC, DMX, MIDI and TCP** go to the addresses and devices you enter, normally on your own local network.
- **Incoming OSC** is listened for only when RECEIVE PORT is on. It is shown on your controls, never stored.
- **Bluetooth** goes only to the computer you pair.
- **NETWORK SCAN** asks the addresses of your local network who they are, when you tap SCAN: it shows their names and addresses on your screen, and sends them nowhere else.
- **The NODE**: a phone you pair with easyOSCNode tells that computer its name, an identifier made for this pairing and its screen size. They stay on that computer, and REVOKE removes the phone.

## When it goes on the internet

Only for these, and as with any web request, the site you reach sees your IP address:

- **FEED**: reads the web address you give it, when you tap it and at the interval you set.
- **Fonts**: a Chinese, Japanese or Korean font, not shipped in the app, is downloaded from GitHub when you choose it.
- **easyOSCNode**: its download link asks GitHub for the latest version when you tap it.
- **Google Play**: tells the app that an update is available, for an app installed from Play.

## Permissions on Android

| Permission | What it is for |
| --- | --- |
| **Network and Wi-Fi** | to send and receive what is described above |
| **Bluetooth** | to act as a gamepad, keyboard or mouse for a computer you pair, and to send OSC. easyOSC does not scan for nearby devices. |
| **Notifications** | to show that easyOSC is still connected in the background, and to let you stop it |
| **Microphone**, easyOSC Pro only | for two sensors, **SOUND** and **ULTRASOUND DOPPLER**, and only if you choose one for a control. The sound is analysed in memory while the app is on screen: nothing is recorded, kept or sent. Only the resulting value is sent, where you decide. It is asked for when you pick the sensor, never at launch. |
| **Motion and light sensors** | to drive a control, if you set one up that way |
| **Infrared** | to send the codes of the INFRARED remote |
| **Vibration** | for the feedback under your finger, if you turn it on |

easyOSC does not access your location, your contacts or your calendar. It opens a file, an image or a video only when you pick it yourself, through your device's own file picker.

**The QR scanner** is Google's: Google Play services opens the camera and gives easyOSC the code it read, never the picture.

## Logs

easyOSC keeps a technical log on your device to help find a fault. It can hold addresses of your local network. It leaves your device only if you share it yourself.

## On a computer

- **easyOSC for Windows** keeps everything in your Windows user folder. Unlocking it with your phone uses a code made from your computer's identifier: nothing is sent over the internet.
- **easyOSCNode** passes on what your phones send. Its MONITOR shows the OSC, DMX and MIDI that reach that computer; it keeps them only if you save them yourself. Its technical log stays on that computer.

## Payment

easyOSC Pro is bought once on Google Play. The payment is handled entirely by Google: we never see your payment details.

## Children

easyOSC is a tool for a general and professional audience. It collects no personal data from anyone, children included.

## Changes and contact

Any change is posted on this page, with its date. Questions: [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com).
