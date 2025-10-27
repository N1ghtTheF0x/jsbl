import { concatBuffers, u64 } from "../../utilities/data"
import IFileSystemDirectory from "../directory"
import IFileSystemFile from "../file"
import IFileSystemHandle from "../handle"
import FileSystemHandleV1 from "./handle"

class FileSystemFileV1 extends FileSystemHandleV1 implements IFileSystemFile
{
    private _data: ArrayBufferLike
    public constructor(name: string,data: IFileSystemFile.Data,parent?: IFileSystemDirectory)
    {
        super(IFileSystemHandle.Type.File,name,parent)
        this._data = IFileSystemFile.resolveData(data)
    }
    public getContent(): ArrayBufferLike
    {
        return this._data
    }
    public setContent(data: IFileSystemFile.Data): this
    {
        this._data = IFileSystemFile.resolveData(data)
        return this
    }
    public override toArrayBuffer(): ArrayBuffer
    {
        return concatBuffers(
            super.toArrayBuffer(),
            u64(this._data.byteLength),
            this._data
        )
    }
}

export default FileSystemFileV1