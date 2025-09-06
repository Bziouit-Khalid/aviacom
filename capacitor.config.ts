import { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "ma.aviacom.app",
  appName: "AVIACOM SA",
  webDir: "dist/spa",
  server: {
    androidScheme: "https",
  },
};

export default config;
