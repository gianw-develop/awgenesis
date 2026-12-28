import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Sin caché incremental persistente: el sitio no usa ISR.
export default defineCloudflareConfig({});
