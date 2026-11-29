// Fretted-instrument chord shapes. Pure data and logic: profiles, the shape
// library, and the resolver. Nothing here touches the DOM or the screen.

export { guitar, ukulele, instruments, getInstrument } from "./profiles.js?v=2026.11.29.12-d5cc15a";
export { shapesFor } from "./shapes.js?v=2026.11.29.12-d5cc15a";
export { resolveVoicings, handSpan, fingerCount } from "./resolve.js?v=2026.11.29.12-d5cc15a";
