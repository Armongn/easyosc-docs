---
sources:
  - easyOSC/Platforms/Android/MainApplication.cs
  - easyOSC/Platforms/Android/AndroidManifest.xml
  - easyOSC/Services/NodeDownload.cs
checked: 605bee80
---

# Privacy policy

For **easyOSC** and **easyOSC Pro** on Android, **easyOSC for Windows** and **easyOSCNode**, made by Vincent Le Moigne and offered "as is".
*Last updated: 14 December 2026.*

<div class="grid cards" markdown>

-   :material-account-off-outline:{ .lg .middle } **No account**

    No sign-up, no advertising, no analytics in the app.

-   :material-server-off:{ .lg .middle } **No server**

    Nothing you do in easyOSC is sent to us.

-   :material-cellphone-lock:{ .lg .middle } **On your device**

    Your layouts and settings stay with you.

-   :material-hand-pointing-right:{ .lg .middle } **You choose**

    It sends only what you set up, where you decide.

</div>

## What stays on your device

Your layouts, settings, images, videos, themes and recent addresses stay on your phone or your computer. Passwords (a projector, a TCP
device) are kept in the system's secure storage, and are sent only to that device.

!!! info "Android's own backup, easyOSC Pro only"
    If backup is on in your phone's settings, Android copies your easyOSC settings, layouts and themes to **your own** Google account,
    and to a new phone when you change. Images, videos, logs and passwords are left out. You can turn it off in Android's settings. The
    free edition is not backed up.

## What easyOSC sends

| What | Where it goes |
| --- | --- |
| **OSC, DMX, MIDI, TCP, infrared** | to the addresses and devices you set, normally on your own network |
| **Bluetooth** | to the computer you pair, no other |
| **NETWORK SCAN** | when you tap SCAN, it asks your network's addresses who they are. Their names and addresses show on your screen and never leave your network. |
| **The NODE** | a phone you pair tells that computer its name, an identifier made for the pairing and its screen size. REVOKE ends its access. |

**Incoming OSC** is listened for only when RECEIVE PORT is on. It moves your controls and is never stored.

## When it goes on the internet

Only in these cases. As with any web request, the site you reach sees your IP address.

| What | When | Who answers |
| --- | --- | --- |
| **FEED** | when you tap it, and at the interval you set | the web address you typed |
| **Chinese, Japanese and Korean fonts** | when you choose one | GitHub |
| **The easyOSCNode download** | when you tap its link | GitHub |
| **The notice of a new version** | once a day at most, for an app installed from Play | Google Play |

## Permissions on Android

| Permission | What it is for |
| --- | --- |
| :material-wifi: **Network, Wi-Fi** | to send and receive what is described above |
| :material-bluetooth: **Bluetooth** | to act as a gamepad, keyboard or mouse for a computer you pair, and to send OSC. easyOSC does not scan for nearby devices. |
| :material-bell-outline: **Notifications** | to show that easyOSC is still connected in the background, and to let you stop it |
| :material-microphone-outline: **Microphone**, Pro only | for the sensors **SOUND** and **ULTRASOUND DOPPLER**, if you choose one for a control |
| :material-screen-rotation: **Motion and light sensors** | to move a control, if you set one up that way |
| :material-vibrate: **Vibration** | for the feedback under your finger, if you turn it on |

!!! note "The microphone"
    It is asked for when you pick one of those two sensors, never at launch. The sound is analysed in memory while the app is on screen:
    **nothing is recorded, kept or sent**. Only the value it gives is sent, where you decide.

easyOSC does not access your location, your contacts or your calendar. It opens a file, an image or a video only when you pick it yourself.

## On a computer

- **easyOSC for Windows** keeps everything in your Windows user folder. Unlocking it with your phone uses a code made from your computer's
  identifier: nothing goes over the internet.
- **easyOSCNode** passes on what your phones send. Its MONITOR shows the OSC, DMX and MIDI that reach that computer, and keeps them only if
  you save them yourself.

## What Google does

- **Payment**: easyOSC Pro is bought once on Google Play. Google handles all of it: we never see your payment details.
- **The QR scanner** is Google's: Google Play services opens the camera and gives easyOSC the code it read, never the picture.
- **Google Play** gives every developer anonymous totals, such as installs and crashes, from users who agreed to it with Google. They do not
  tell us who you are.

## Logs, e-mails, children, this site

- **Logs**: easyOSC keeps a technical log on your device to help find a fault. It can hold addresses of your network. It leaves your device
  only if you send it yourself.
- **If you write to us**, your e-mail is used only to answer you.
- **Children**: easyOSC is made for a general and professional audience, and collects no personal data from anyone.
- **This site** has no analytics. It is hosted by GitHub and uses fonts from Google, which see your IP address as any website does.

## Changes and contact

Any change is posted on this page, with its date. Questions: [vincent.armongn@gmail.com](mailto:vincent.armongn@gmail.com).
