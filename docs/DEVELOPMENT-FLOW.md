# Development flow

Project follows **trunk-based development**:

- `main` is a trunk branch that contains all up-to-date changes. It's always in **release ready state** and must not contain any errors or
  broken/unfinished code (usual practice is to hide via feature flag)
- Features are developed in short-lived branches, which are reviewed as PRs and tested through CI, then merged to _trunk_
