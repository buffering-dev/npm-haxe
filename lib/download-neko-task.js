var Cache = require(__dirname + "/cache");
var vars = require(__dirname + "/vars");
const os = require("os");
const arch = os.arch();
const platform = os.platform();

var DownloadNekoTask = function (version) {
  this.nekoVersion = version;
};

DownloadNekoTask.prototype.run = function (executeNextStep) {
  console.log("Getting NekoVM " + this.nekoVersion);
  var version = this.nekoVersion.split(".").join("-");

  switch (platform) {
    case "linux":
      platform_suffix = "linux.tar.gz";
      if (arch === "x64") {
        platform_suffix = "linux64.tar.gz";
      } else if (arch === "arm64") {
        platform_suffix = "linux-arm64.tar.gz";
      }
      break;
    case "darwin":
      platform_suffix = "osx64.tar.gz";
      if (arch === "arm64") {
        platform_suffix = "osx-arm64.tar.gz";
      }
      break;
    case "win32":
      platform_suffix = "win.zip";
      break;
    case "win64":
      platform_suffix = "win64.zip";
      break;
    default:
      console.error("Haxe is not compatible with your platform");
      throw "error";
  }
  var url =
    "https://github.com/HaxeFoundation/neko/releases/download/v" +
    version +
    "/neko-" +
    this.nekoVersion +
    "-" +
    platform_suffix;
  var cache = new Cache();
  cache.download(url, vars.neko.dir, executeNextStep, (err) => {
    if (platform == "win64") {
      // fallback to win32
      platform_suffix = "win.zip";
      url =
        "https://github.com/HaxeFoundation/neko/releases/download/v" +
        version +
        "/neko-" +
        this.nekoVersion +
        "-" +
        platform_suffix;
      cache.download(url, vars.neko.dir, executeNextStep);
    } else {
      console.error(err + " : Unable to download or extract " + url);
      process.exit(9);
    }
  });
};

module.exports.DownloadNekoTask = DownloadNekoTask;
