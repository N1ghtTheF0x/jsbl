import IFileSystemDirectory from "./directory"

interface IFileSystemHandle
{
    name: string
    readonly type: IFileSystemHandle.Type
    readonly path: string
    readonly parent?: IFileSystemDirectory
}

namespace IFileSystemHandle
{
    export enum Type
    {
        File,
        Directory,
        Link
    }
}

export default IFileSystemHandle