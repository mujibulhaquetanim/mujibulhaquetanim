import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";

// Node only waits 250 ms per address, too short from Bangladesh to the contributions API.
// Also imported by lib/github.ts because build workers skip instrumentation.
setDefaultAutoSelectFamilyAttemptTimeout(2000);
