const { config: baseConfig } = require("./wdio.base.conf");

exports.config = {
  ...baseConfig,

  capabilities: [
    {
      browserName: "MicrosoftEdge",
      "ms:edgeOptions": {
        args: [
          "--headless",
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--window-size=1920,1080",
        ],
      },
    },
  ],

  services: [],
};
