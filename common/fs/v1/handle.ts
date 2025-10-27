import { concatBuffers, u64, u8 } from "../../utilities/data"
import { UTF16 } from "../../utilities/encoding"
import IFileSystemDirectory from "../directory"
import IFileSystemHandle from "../handle"
import { PATH_SEPERATOR } from "../path"
import { FS_V1_SIG } from "./utilities"

abstract class FileSystemHandleV1 implements IFileSystemHandle
{
    public get path(): string
    {
        return `${this.parent?.path ?? PATH_SEPERATOR}${this.name}`
    }
    protected constructor(public readonly type: IFileSystemHandle.Type,public name: string,public parent?: IFileSystemDirectory)
    {

    }
    public toArrayBuffer(): ArrayBuffer
    {
        return concatBuffers(
            UTF16.encode(FS_V1_SIG),
            u8(this.type),
            u64(this.name.length),
            UTF16.encode(this.name)
        )
    }
}

export default FileSystemHandleV1