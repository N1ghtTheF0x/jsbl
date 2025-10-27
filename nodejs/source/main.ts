import { dirname, resolve } from "../../common/fs/path"
import { importString } from "../../common/utilities/import"

const a = await importString<{balls(a: unknown): void}>("export function balls(a) {console.info(a)}")

a.balls("test")