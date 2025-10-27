import { resolve, dirname } from "node:path"
import { defineConfig } from "tsup"

export default defineConfig({
    entry: ["nodejs/source/main.ts"],
    outDir: "nodejs/dist",
    target: "node20",
    platform: "node",
    format: "esm",
    sourcemap: true,
    dts: true,
    clean: true,
    tsconfig: "nodejs/tsconfig.json"
})