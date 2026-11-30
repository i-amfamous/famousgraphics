// tsx does not load .env automatically. Import this module first so that
// configuration is available while database and storage modules initialise.
try {
  process.loadEnvFile();
} catch {
  // Environment variables may be provided by the shell instead.
}
