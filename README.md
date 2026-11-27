# brightvue

The web front end of a place-review app, built for a client in the local discovery / reviews space. Users find places through Google Places, read and write reviews with photos, vote on reviews, tip reviewers through a HandCash wallet, save favourite places and reviewers, and fill in a profile survey. The app talks to a separate back-end API, which is not part of this repo.

**Built on** a [Vue CLI](https://cli.vuejs.org/) project scaffold (Vue 2, TypeScript, Babel, ESLint, Cypress plugin). The views, components, services and styles are the application code.

## Features

- **Public pages**: home, privacy policy, terms of service.
- **Dashboard** (`/dashboard`): landing feed of recent reviews, place detail and photo gallery, new review with image upload, user profile, and a not-found page.
- **Places**: search and autocomplete with Google Maps/Places, reverse geocoding, and Google results merged with the app's own place records.
- **Reviews**: create, edit, upvote/downvote and tip (`ReviewsService`).
- **Accounts**: email sign-up and login, plus HandCash wallet connect; profile photo upload and an onboarding survey.
- **Favourites and notifications** for places and reviewers.

The code is organised as typed service classes (`src/services/`) with interfaces for the API payloads (`src/interfaces/`), class-style components (`vue-property-decorator`), and Bootstrap-Vue with SCSS.

## Stack

Vue 2, TypeScript, Vue Router, Bootstrap-Vue / Bootstrap 4, SCSS, Axios, Google Maps JavaScript API, Font Awesome Pro, Docker (Nginx), Kubernetes manifests, GitLab CI.

## Running locally

Configuration comes from environment variables: `VUE_APP_BV_API_HOST` (back-end URL), `VUE_APP_HC_APP_ID` (HandCash app ID), `VUE_APP_MB_APP_ID` and `VUE_APP_MB_REDIRECT_URI`.

```bash
npm install           # needs a Font Awesome Pro npm token
npm run serve         # dev server
npm run build         # production build
npm run lint
```

`make run` starts the dev server with local default values for these variables.

## Deployment

The `Dockerfile` builds the app with Node 14 and serves `dist/` with Nginx. `deploy/kubernetes/` contains a Deployment and a Service. `.gitlab-ci.yml` builds and pushes images per branch and restarts the pods.
