# Release flow

This doc describes the practices for releasing and versioning of Avertir mobile app

This is not a contributing guide, but more of a set of conventions

## Versioning

Releases are labelled via [Semantic Versioning](https://semver.org/):

- Patch version increments for small backward-compatible fixes of incorrect behavior
- Minor version increments for new backward-compatible functionality
- Major version increments for backward-incompatible changes
    - _It's hard to define such changes, but think of dropping some legacy Android version support or large rework that requires complete re-installing_

## Release preparation

### 1. Bump version

Increment the version in [trunk](./DEVELOPMENT-FLOW.md) accordingly with changes in [`package.json`](../package.json)
and [`app.config.js`](../app.config.js)

### 2. Release branch

Branch off a trunk, creating a **staging** branch named in this format - `release/<MAJOR>.<MINOR>`

It should contain production-ready changes for your release

### 3. Testing

- [ ] Run automated tests
- [ ] Build preview APK: `npx eas build --platform android --profile preview`
- [ ] Apply and test OTA updates for old versions: `npx eas update --platform android --channel preview --message "{VERSION}"`
- [ ] Manual testing

### 4. Document the changes

Create a tag (`v1.5.0`) along with a Github release describing what's new

### 5. Deployment

#### 1. Build and distribute

App is built through Expo services (EAS)

Create a new build:

```sh
npx eas build --platform android --profile production
```

Apply OTA updates:

```sh
npx eas update --channel production --platform android --profile production --message "{VERSION}"
```

#### 2. Post-release

Gradually roll out features and monitor Sentry logs

### Rollback

If something goes wrong, before developing a hotfix, rollback OTA updates:

```sh
# interactive, pick the last known working update group id
npx eas update:republish --channel production --profile production
```

This will rollback the bad version for some compatible installations of the app

> **If new version contains native code changes, users who updated the APK (not via OTA) won't be rolled back**
> Repoint download link on a landing page to the working version and mark broken release as _"yanked"_ in Github Releases

## Developing a hotfix/patch

- [ ] Implement a hotfix in a **trunk**
- [ ] Cherry-pick the hotfix into release branch (e.g. `release/1.5`)
- [ ] Bump patch version on the release branch (`package.json`, `app.config.js`)
- [ ] Test (same flow)
- [ ] Create a patch tag (`v1.5.1`) along with a Github release describing the changes
- [ ] Deploy
