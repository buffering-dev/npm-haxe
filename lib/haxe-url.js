module.exports = function (platform, arch, majorVersion, nightly) {
  var version = majorVersion;
  var isNightly = !!nightly;

  var url;
  switch (isNightly) {
    case true:
      url = "https://build.haxe.org/builds/haxe/";
      switch (platform) {
        case "linux":
          url += "linux";
          switch (arch) {
            case "x64":
            case "arm64":
              url += "64";
              break;
            case "ia32":
              url += "32";
              break;
            default:
              url += "64";
              break;
          }
          break;
        case "darwin":
          url += "mac";
          break;
        case "win32":
        case "win64":
          url += "windows";
          break;
      }
      url += "/haxe_" + nightly + ".tar.gz";
      break;
    default:
      url =
        "https://haxe.org/website-content/downloads/" +
        version +
        "/downloads/haxe-" +
        version +
        "-";
      switch (platform) {
        case "linux":
          url += "linux";
          switch (arch) {
            case "x64":
            case "arm64":
              url += "64";
              break;
            case "ia32":
              // Note: 32-bit builds may not be available for newer versions
              url += "32";
              break;
            default:
              // Default to 64-bit for unknown architectures
              url += "64";
              break;
          }
          url += ".tar.gz";
          break;
        case "darwin":
          url += "osx";
          url += ".tar.gz";
          break;
        case "win32":
          url += "win";
          if (arch === "x64" || arch === "arm64") {
            url += "64";
          }
          url += ".zip";
          break;
        case "win64":
          url += "win64";
          url += ".zip";
          break;
        default:
          console.error("Haxe is not compatible with your platform");
          throw "error";
      }
  }

  return url;
};
