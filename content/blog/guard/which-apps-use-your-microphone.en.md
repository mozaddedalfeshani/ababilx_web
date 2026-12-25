---
title: How to see which apps use your microphone and camera
description: Check which Android apps used your microphone, camera and location with the built-in Privacy dashboard.
date: 2026-12-26
updated: 2026-12-26
---
On Android 12 or later, open Settings, go to Security and privacy (or Privacy), and tap Privacy dashboard. Choose Microphone, Camera or Location to see which apps used it and when. You do not need to install anything for this.

## Check the Privacy dashboard

1. Open **Settings**.
2. Tap **Security and privacy** or **Privacy**. On some phones you have to tap Privacy again.
3. Tap **Privacy dashboard**.
4. Choose Microphone, Camera or Location.
5. Tap an app in the list to change its permission.

Android 12 shows the last 24 hours. Android 13 can show the last 7 days. Menu names differ between phone brands, so if you cannot find it, type "privacy dashboard" in the search box inside Settings.

## Watch for the green indicator

On Android 12 and later, a green indicator appears at the top right when an app uses the camera or microphone. If you see it while you are not recording, calling or taking a photo, open the dashboard and check which app it was.

## Turn off what an app does not need

In the list of permissions, you can often pick between allowing only while the app is in use, asking every time, and not allowing. A calling app needs the microphone. A simple calculator does not.

You can also turn the microphone or camera off for the whole phone. Swipe down twice from the top and tap the microphone or camera tile. If the tile is missing, add it with the edit button in Quick Settings.

## How to read what you find

An entry in the list does not prove an app is spying. Maps uses location to guide you. A video call uses the camera and microphone. Ask two questions of each entry: were you using the app at that time, and does it need this to do its job.

If the answer to both is no, remove the permission. If you do not trust the app or no longer use it, uninstall it.

## What AbabilX Guard adds

[AbabilX Guard](/guard) is our open source app for Android 12 and later. It reads the record Android keeps of which app used which permission, and saves its own copy.

- A longer history, kept for 30 days, with filters for 24 hours, 7 days and 30 days.
- A mark that shows when an app used something in the background.
- Contacts, SMS, call log, clipboard and notification access, as well as microphone, camera and location.
- A page for each app showing what it did, day by day.
- Records stay on your phone, and the app is locked with a PIN.

## Honest limits before you try it

Guard is not on Google Play, and we have not published a ready APK yet. For now you build it yourself from the [source code on GitHub](https://github.com/AbabilX/ababilx_gurd), which needs Android developer tools. If that is new to you, stay with the Privacy dashboard.

It also needs a one time setup through **Wireless debugging** on the phone. Setup asks you to allow all of its permissions, including call log and notification access, because it saves those histories too. Read the list before you agree.

Guard checks every 15 minutes, so it is not a live alarm. Android's own record keeps only the latest use, so repeated uses between two checks may not all be listed. It records what happened. It does not block an app from using the microphone.

The app has no ads and no analytics. It only uses the internet if you turn on the optional daily report to your own AbabilX chat link.
