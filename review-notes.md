Bugs

1. Incident card repeats the district per address — src/features/home/components/IncidentCard/IncidentCard.tsx:55. districtList maps every impacted address with no de-duplication or limit, and the subtitle has no numberOfLines. An incident with 5 addresses in one district renders "Stari grad, Stari grad, Stari grad, Stari grad, Stari grad" (the ManyAddresses story shows it).
2. Save can be submitted twice — src/features/onboarding/pages/AddressSetupPage.tsx:60. isLoading only covers the mutation, not the initializeNotifications() phase before it (permission dialog, token fetch). AppButton also does not block presses while loading (AppButton.tsx:72, same on main). A second tap sends a second registration.
3. A failed token sync is recorded as successful — src/features/device-info-sync/refresh-push-token.ts:43-49. The PATCH error is swallowed and the token is then written to storage anyway. After one failed sync, the "token hasn't changed" check skips every later attempt, so the backend keeps the stale token and notifications stop silently. The logic is carried over from main, but this branch adds a second trigger:
   - The listener is now registered regardless of onboarding state, so a token event before registration sends an unauthenticated PATCH and still stores the token.
   - The initial sync and the listener can also both pass the check and send the PATCH twice.
4. Bottom sheet can be dragged upward — src/ui-kit/AppBottomSheet/AppBottomSheet.tsx:44. translationY is not clamped at 0, so pulling the grabber up lifts the sheet off the bottom edge and shows a gap. Math.max(0, event.translationY) fixes it.
5. Added addresses can overflow the page — AddressSetupPage.tsx:162. The list is uncapped and not scrollable, below three fields and a button. On a small screen a few addresses will push into the Save button.
6. Neighborhood cannot be cleared — src/features/onboarding/views/AddressForm.tsx:65. It is optional, but once picked the only way back to "none" is to change district. Changing neighborhood also keeps the previously selected address, while changing district resets it.

Three smaller things to check on a device:
- Keyboard over results: the address sheet is a translucent Modal with an auto-focused input, so the keyboard probably covers the bottom of the results with no way to scroll them into view.
- Home transition: animation: 'simple_push' in src/app/pages/home/index.ts probe transition into Home happens on the root stack.
- Skeleton flash: search results show the skeleton on every keystroke; placeholld smooth that.

Architectural pitfalls

- Imports bypass the alias and barrel. src/features/onboarding/hooks/district-s../../../core/address/constants and /types. The barrel exports the same constants under different names (CITY_DISTRICTS, CITY_COUNTRIES) that nothing uses. Welinto @/core/address/types.
- District data has two sources of truth.
  - Search takes the District enum, but Address.district is a free string from edAddressItem and the incident card.
  - Display labels are hardcoded in a feature hook.
  - DISTRICT_NEIGHBORHOODS in core is three hand-typed names per district, sentlter.

  This will drift, and it does not fit the "many locations" bet; serve it from  labels next to the constants in core.
- Both onboarding screens are transparentModal. Welcome stays mounted under AddFocused opacity hack (WelcomePage.tsx:32), with its looping notification
  animation still running.
- Leftover dependencies. react-native-screen-transitions is no longer imported on/stack was added but never imported.
- AppSelect render-prop variant looks unused. AddressSelect composes trigger, sd. Drop the variant until the remake noted in todo.md.
- Housekeeping.
  - package.json and package-lock.json were reformatted to 4 spaces, which is m. npm will rewrite the lock on the next install, so add it to .prettierignore.
  - todo.md is back after main removed it.
  - The feature is now device-info-sync, but the hook and logger tag still say
  - TimezoneName lost legacy aliases such as Asia/Calcutta and Europe/Kiev, whiThis is only hidden by the as TimezoneName cast in AddressSetupPage.tsx:63.
