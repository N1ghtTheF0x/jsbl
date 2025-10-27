import IFileSystemHandle from "./handle"

interface IFileSystemLink extends IFileSystemHandle
{
    getTarget(): IFileSystemHandle
    setTarget(target: IFileSystemHandle): this
}

namespace IFileSystemLink
{
    export function is(handle: IFileSystemHandle): handle is IFileSystemLink
    {
        return handle.type === IFileSystemHandle.Type.Link
    }
}

export default IFileSystemLink