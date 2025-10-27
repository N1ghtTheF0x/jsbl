import IFileSystemHandle from "./handle"

interface IFileSystemDirectory extends IFileSystemHandle
{
    getContent(): Array<IFileSystemHandle>
    setContent(content: Array<IFileSystemHandle>): this
    addHandle(handle: IFileSystemHandle): this
    removeHandle(handle: IFileSystemHandle): this
}

namespace IFileSystemDirectory
{
    export function is(handle: IFileSystemHandle): handle is IFileSystemDirectory
    {
        return handle.type === IFileSystemHandle.Type.Directory
    }
}

export default IFileSystemDirectory