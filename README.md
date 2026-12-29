# CodeIt

A coding school in the browser: full stack development, software engineering, then finance and marketing.
Lessons, coding challenges with tests, quizzes and projects. Plain HTML, CSS and JavaScript, with no build step.

## Run it

    npx serve .

Open the address it prints. Opening index.html directly works too, but without install or offline use.

## Files

- index.html: page shell and styles
- app.js: progress, routing, views, and the challenge runner
- fullstack.js, engineering.js, business.js: the curriculum. Edit these to change lessons
- figures.js, checks.js, art.js: lesson exercises, quick checks and matching pairs, pictures
- pwa.js, sw.js, manifest.webmanifest: installing and offline use
- config.js, account.js: optional sign-in and syncing. Off until config.js has a url and key
- supabase/setup.sql: the accounts database and its access rules
- vercel.json: security headers

## Publishing

- Push to the preview branch: Vercel builds a private preview link.
- Merge preview into main: Vercel puts it live.

## Good to know

- Progress lives in each visitor's own browser. Copy progress and Add progress move it between devices.
- Challenge code runs in a separate worker that is stopped after 4 seconds.

Built by [Finnitrex](https://www.finnitrex.com/).
