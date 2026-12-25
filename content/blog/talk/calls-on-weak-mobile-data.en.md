---
title: Why calls break on weak mobile data (2G and 3G)
description: Why voice calls cut out on weak 2G and 3G mobile data, what you can do about it, and how AbabilX Talk adapts the call.
date: 2026-12-26
updated: 2026-12-26
---
Calls break on weak mobile data mostly because the call needs more room than the link has, so parts of the voice are thrown away. Delay and short signal drops make it worse. Turning off video, stopping other downloads and using an app that shrinks the call to fit the link all help.

## What goes wrong
An internet call sends your voice as many small packets. Each packet also carries addressing and security data, called headers. These take up space however little speech is inside.

A typical setup sends 50 packets a second. In our calculation for this kind of call, 32 kbps of voice plus 23.2 kbps of headers comes to 55.2 kbps. A 2G link often carries only about 20 to 45 kbps. The call does not fit.

Three other problems show up:

- **Delay.** Voices arrive late and both people talk over each other.
- **Changing signal.** Walking, a lift or a switch between Wi-Fi and mobile data can break the path.
- **A busy link.** A cloud backup, app update or video can take the room your call needs.

A full signal bar does not guarantee a good call. Bars show radio strength, not how crowded the tower is.

## What you can do
1. Turn off video. Voice needs far less data.
2. Stop downloads, updates and photo backup during the call. Ask others on your hotspot to do the same.
3. Stay in one place, near a window or outdoors if you are inside a concrete building.
4. Try Wi-Fi if it is good, or try mobile data if the Wi-Fi is crowded.
5. Turn off a VPN for a test call, if you can safely do so. It can add delay.
6. Call again after a minute. You may get a better path.
7. Ask the other person to do these too. One weak side is enough to spoil a call.

If the line still cannot carry a live call, send short voice messages. They can wait and arrive late without breaking.

## How AbabilX Talk handles it
The Android app of [AbabilX Talk](/talk) changes how it packs the voice:

- On a slow link it puts 60 milliseconds of speech in each packet instead of 20. Fewer packets means fewer headers.
- It lets the voice take less data when the link is full, and raises it again when there is room.
- It checks the link every two seconds.
- A slow-link call needs about 13.7 to 27.7 kbps while you talk. The voice sounds narrower, like a phone line.

For a dropped path, the Android and desktop apps show "Reconnecting" and keep trying for up to two minutes instead of hanging up at once. You will not hear what was said during the gap.

## What the test numbers mean
These are not results from a live mobile tower. In one test, a real call engine on a deliberately throttled link lowered its voice rate from 32 to 16 kbps within 6 seconds. In a simulation of a GPRS link of about 20 kbps, a standard call lost 55 percent of voice and the AbabilX settings lost 3 percent. Your network may behave differently. The method is on the [calls on weak networks page](https://chat.ababilx.com/docs/calls-on-weak-networks).

## Limits
- The voice packing described here runs in the Android app. The desktop app uses standard settings for now.
- The web version has no calling, and there is no iPhone app yet.
- No app can make a call work with no signal.
- AbabilX Talk has had no independent security audit yet.

One-to-one calls go device to device when the networks allow it. When they do not, a relay passes encrypted packets it cannot read.

You can start an account [without a phone number or email](/talk/blog/chat-without-phone-number) if you want to try it.
