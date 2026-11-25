# Release flow

This doc describes the practices for releasing and versioning of Avertir mobile app

This is not a contributing guide, but more of a set of conventions

## Versioning

Releases are labelled via [Semantic Versioning](https://semver.org/):

- Patch version increments for small backward-compatible fixes of incorrect behavior
- Minor version increments for new backward-compatible functionality
- Major version increments for backward-incompatible changes
  - *It's hard to define such changes, but think of dropping some legacy Android version support or large rework that requires complete re-installing*

## Release preparation

### 1. Release branch

Branch off a trunk (see [development-flow](./DEVELOPMENT-FLOW.md)), creating a **staging** branch named in this format - `release/<MAJOR>.<MINOR>`

It should contain production-ready changes for your release

### 2. Testing

- [ ] Run automated tests
- [ ] Build preview APK
- [ ] Manual testing

### 3. Document the changes

Create a tag (`v1.5.0`) along with a Github release describing what's new

### 4. Deployment

#todo

## Developing a hotfix/patch

- [ ] Implement a hotfix in a **trunk**
- [ ] Cherry-pick the hotfix into release branch (e.g. `release/1.5`)
- [ ] Test (same testing flow as in regular release described above)
- [ ] Create a patch tag (`v1.5.1`) along with a Github release describing the changes
- [ ] Deploy
