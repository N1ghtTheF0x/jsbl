export const PATH_SEPERATOR = "/"
export const PATH_CURRENTDIRECTORY = "."
export const PATH_SUBDIRECTORY = ".."

export function resolve(...pathSegments: Array<string>): string
{
    if(pathSegments.length === 1 && pathSegments[0] === PATH_SUBDIRECTORY)
        return PATH_SEPERATOR
    const segs: Array<string> = []
    for(const seg of pathSegments)
        segs.push(...seg.split(PATH_SEPERATOR))
    const paths: Array<string> = []
    for(let i = 0;i < segs.length;i++)
    {
        const seg = segs[i]
        if(seg === PATH_CURRENTDIRECTORY || seg.length === 0)
            continue
        if(seg === PATH_SUBDIRECTORY)
        {
            paths.pop()
            continue
        }
        paths.push(seg)
    }

    return PATH_SEPERATOR + paths.join(PATH_SEPERATOR)
}

export function dirname(path: string): string
{
    path = resolve(path)
    const segs = path.split(PATH_SEPERATOR)
    segs.pop()
    return segs.length === 0 ? PATH_SEPERATOR : segs.join(PATH_SEPERATOR)
}