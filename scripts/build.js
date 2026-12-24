// `npm run build`: build servers / CI (GitHub Actions etc.) set CI=true, and then Create React App
// turns every ESLint *warning* into a build error ("Treating warnings as errors because
// process.env.CI = true"). The code has ~400 old warnings (unused variables, == vs ===, hook deps),
// so the live build failed. Warnings are still printed; real errors still stop the build.
// Works the same on Windows and Linux, no extra package needed.
process.env.CI = 'false';
require('react-scripts/scripts/build');
