# QSuite privacy policy

One privacy policy page for all five QSuite apps: QSuite 360, QSuite PDF Reader & Editor, QWrite, QSheets and QSlides.
Plain HTML and CSS. No framework, no build step, no trackers, no third-party requests
(fonts are self-hosted), so it works on GitHub Pages as is.

```
index.html            the policy
assets/style.css      all styling (light + dark mode, print)
assets/toc.js         optional: highlights the current section in the contents
assets/fonts/         Instrument Serif, Instrument Sans, JetBrains Mono (SIL OFL, licences included)
assets/apps/          app icons (144×144 WebP: qsuite360, pdf, qwrite, qsheets, qslides). Replace a file to change an icon
.nojekyll             tells GitHub Pages to serve files untouched
```

## Before publishing: fill these in

Developer name (HoloCrux), contact email and location (Salem, India) are already filled in. Make sure "HoloCrux" matches the
developer name on Google Play exactly. Then replace what is left:

| Placeholder | Replace with | Where |
|---|---|---|
| `13 December 2026` / `2026-12-13` | The date the policy takes effect | masthead, hero |

Package names in §2 are `com.qsuite.qsuite360`, `.pdfq`, `.qwrite`, `.qsheets`, `.qslides`. If they change
before the first upload, update them here too.

## Publish on GitHub Pages

1. Create a public repository, e.g. `qsuite-privacy`, and push these files to its root.
2. Repository → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. After a minute the page is live at `https://<your-username>.github.io/qsuite-privacy/`.
4. Paste that URL into:
   - Play Console → each app → *Policy and programs → App content → Privacy policy*
   - Play Console → each app → *Store presence → Store settings* (optional, shown on the listing)
   - AdMob → *Apps → each app → App settings* is not required, but the URL is needed for the
     Privacy & messaging (consent) messages.
5. Deep links per app also work, e.g. `…/qsuite-privacy/#app-pdf` (also `#app-qsuite360`, `#app-qwrite`, `#app-qsheets`, `#app-qslides`).

## Keep the apps and the policy in sync

Google Play asks for the privacy policy **inside the app** as well as in the listing. Add a
*Privacy policy* row in Profile → *Storage & privacy* (qcore `settings_screen.dart`) that opens this URL.

Update this page (and the date) whenever an app starts collecting something new, e.g. a crash
reporter, analytics, an account system or a new ad network.

## Data safety form: answers that match this policy

Per app, in Play Console → App content → Data safety:

- **Does your app collect or share any of the required user data types?** Yes (because of AdMob).
- **Is all user data encrypted in transit?** Yes.
- **Do you provide a way for users to request deletion?** No account exists; answer per Google's guidance
  (data is on-device or handled by Google).
- **Device or other IDs** (advertising ID): collected and shared, for *Advertising or marketing*,
  *Analytics* and *Fraud prevention, security and compliance*. Not optional while ads are on.
- **App info and performance → Crash logs / Diagnostics**: collected by the Google Mobile Ads SDK,
  for *Analytics*.
- **Location → Approximate location**: Google derives it from the IP address for ads; Google's
  own Data safety guidance for the Mobile Ads SDK lists it, so declare it for *Advertising*.
- **App activity → App interactions** (ad views/taps): collected for *Advertising* and *Analytics*.
- **Financial info → Purchase history**: Google Play Billing handles the purchase; follow Google's
  guidance for Play Billing (usually not declared by the developer, since Google collects it).
- **Files and docs, Photos (QSuite PDF camera), Personal info (name)**: *not collected*. They stay on the device,
  which Google's definition does not count as collection.

Check Google's current Data safety guidance for the Google Mobile Ads SDK before you submit:
https://developers.google.com/admob/android/privacy/play-data-disclosure

## app-ads.txt

AdMob verifies `app-ads.txt` at the **root** of the developer website listed in your Play listing
(`https://example.com/app-ads.txt`). A project page like `username.github.io/qsuite-privacy/` is not a
root. If you want GitHub Pages to host it, put `app-ads.txt` in a repository named
`<your-username>.github.io` and use `https://<your-username>.github.io` as the website in Play Console.
The line comes from AdMob → *Apps → View all apps → app-ads.txt*.
