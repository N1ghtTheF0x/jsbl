import { UTF16 } from "../utilities/encoding"
import IFileSystemHandle from "./handle"

interface IFileSystemFile extends IFileSystemHandle
{
    getContent(): ArrayBufferLike
    setContent(data: IFileSystemFile.Data): this
}

namespace IFileSystemFile
{
    export type Data = ArrayBufferLike | string | ArrayBufferView
    export function resolveData(data: Data): ArrayBufferLike
    {
        if(typeof data == "string")
            return UTF16.encode(data)
        if("buffer" in data)
            return data.buffer
        return data
    }
    export function is(handle: IFileSystemHandle): handle is IFileSystemFile
    {
        return handle.type === IFileSystemHandle.Type.File
    }
}

export default IFileSystemFile