import colorMix from "@csstools/postcss-color-mix-function";
import oklab from "@csstools/postcss-oklab-function";
import colorConverter from "postcss-color-converter";

export default {
  plugins: [
    colorMix({ preserve: false }),
    oklab({ preserve: false, subFeatures: { displayP3: false } }),
    colorConverter({ outputColorFormat: "hex" }),
  ],
};
