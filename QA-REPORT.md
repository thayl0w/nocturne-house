# NOCTURNE HOUSE — QA Report

## Completed checks
- JavaScript syntax: PASS (`site.js`, `soundprint.js`, `audition.js`)
- Local asset references: PASS
- Duplicate HTML IDs: PASS
- Responsive breakpoints included for desktop, tablet, and mobile
- Mobile navigation includes state reset and Escape closing
- Tone Lab uses Web Audio only after user interaction
- Tone modes update visual/readout state and ARIA pressed state
- Soundprint requires an answer before progressing
- Soundprint stores a personalized result in localStorage
- Audition page reads the Soundprint and personalizes the summary
- Booking calendar opens on the current month and disables past dates/weekends
- Session length and time selection maintain selected state
- Audition form validates name, email, date, and time before local confirmation
- Reduced-motion CSS included
- All core instrument imagery is local to the project

## Intentional prototype behavior
The audition form is a front-end concept. It stores a held session locally and does not send customer data to an external booking service.
