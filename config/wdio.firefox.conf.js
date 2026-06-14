const { config: baseConfig } = require("./wdio.base.conf");

exports.config = {
  ...baseConfig,

  capabilities: [
    {
      browserName: "firefox",
      "moz:firefoxOptions": {
        args: ["-headless"],
      },
    },
  ],

  services: ["geckodriver"],
};
