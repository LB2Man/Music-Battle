# Music Battle

[Open Music Battle](https://music-battle-arena.netlify.app)

A two-player music recommendation game with Google sign-in and live scores. Choose **Song for** under the listener. When the listener likes the song, the person who recommended it earns a point. Rejected songs stay in the history.

## Features

- Private battles with editable player photos, names and starting scores
- Song search, artwork, manual entry and duplicate warnings
- Shared playlist, recommendation streaks and score progression
- Single-use invitations that expire after 24 hours

## Development

The app lives in `index.html` and requires no build step. Serve it over HTTPS on a domain authorized in Firebase Authentication. For independent development, replace the Firebase web configuration with your own project, enable Google sign-in and deploy `firestore.rules` to Firestore. The included configuration points to the live project.

Run `node check.cjs` from the repository root with Node 22 to test the dashboard, account switching and scoring with mock data.

## Deployment

Publish `index.html` as the site entry point. The favicon and logo are embedded. The standalone vector is in `Music-Battle.svg`. Firebase rules are deployed separately from the site.

Both participants can edit or delete a battle. Each battle uses one Firestore document, so very long histories are subject to the document size limit.
