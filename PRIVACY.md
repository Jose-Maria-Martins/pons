# Pons privacy

Pons lets AI apps such as Claude, ChatGPT and Gemini read your Garmin Connect data. It is a hobby project run by one person. It is not affiliated with Garmin, Anthropic, OpenAI or Google. It is open source: the code is in this repository. The same text is served at `/privacy`.

In short:

- **Your password** goes straight to Garmin. Pons never saves it.
- **Your health data** is read from Garmin when you ask, passed to your AI app, and never kept.
- **Statistics:** which tool ran and whether it worked. Nothing about your health.

## What Pons collects

Usage statistics and problem reports, and nothing about your health:

- Each time your AI app uses a Pons tool: which tool, whether it worked (or the kind of error), how long it took, a user code, and the name of the AI app, if the app sends it.
- Each time an AI app connects: the name and version of the app.
- Each sign-in attempt: the outcome, such as ok or wrong password, and the kind of device (desktop, web, mobile or other).
- When your AI app reports a problem with Pons or asks for something Pons can't do: the report it writes, the user code and the name of the AI app. Pons asks the app to leave out personal and health data. Reports are kept for 90 days so the problem can be fixed, and disconnecting doesn't delete them.

The user code is a scrambled code made from your Garmin account id and a secret key. It is not your Garmin id, name or email. Cloudflare keeps these statistics for about three months.

To limit abuse, Pons also counts sign-in attempts per IP address and per scrambled email for a minute. Cloudflare keeps those counters briefly.

## What Pons stores

- A Garmin login token (not your password), encrypted, in the connection that lets your AI app keep reading your data. It is kept for up to 90 days.
- Your Garmin time zone (for example Europe/London), in the same connection, so "today" means your local date.
- If your account uses two-step verification, the half-finished sign-in, encrypted, for up to 10 minutes.
- Your language choice, if you pick one, in a cookie in your own browser for one year.
- Your light or dark choice, if you pick one, in your own browser. It is never sent to Pons.

## What Pons never stores

- Your Garmin password. It goes straight to Garmin and is held in memory for that one request.
- Your health data. Pons reads it from Garmin when your AI app asks and passes it on; it does not keep a copy. What your AI app does with it is covered by that app's own privacy policy.

## Delete everything

Ask your AI app to disconnect Pons. That deletes the stored connection and the Garmin token. Then remove Pons from the app's connector settings.

## Contact

Questions or problems: open an issue in this repository.

The `/privacy` page shows the same contact line only when the person running Pons has set `SOURCE_URL`. Without it, the page says to contact the person who shared Pons with you.
