/* eslint-disable @typescript-eslint/no-require-imports -- Plesk runs this file with plain Node (CommonJS). */
/**
 * Plesk "Application Startup File": server.js
 *
 * Starts the built site. The real server (.next/standalone/server.js) is created by
 * `npm run build`, which scripts/plesk-deploy.sh runs after every Git deploy, so it is
 * not stored in Git. This file just hands over to it.
 */
const fs = require("node:fs");
const path = require("node:path");

const built = path.join(__dirname, ".next", "standalone", "server.js");

if (!fs.existsSync(built)) {
  console.error(
    "The site has not been built yet: " + built + " is missing.\n" +
      "In Plesk → Git, deploy the repository with the additional deployment action\n" +
      "`bash scripts/plesk-deploy.sh`, then click Restart App in Node.js.",
  );
  process.exit(1);
}

require(built);
