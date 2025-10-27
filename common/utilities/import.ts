import { createDataURL } from "./data"

export async function importString<T>(content: string): Promise<T>
{
    return await import(createDataURL(content,"text/javascript"))
}