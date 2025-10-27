interface IEncoder
{
    encode(string: string): ArrayBuffer
    decode(buffer: ArrayBufferLike): string
}

export default IEncoder

export const ASCII: IEncoder = {
    encode(string)
    {
        return Uint8Array.from(string,char => char.charCodeAt(0) & 0x7f).buffer
    },
    decode(buffer)
    {
        const chars: Array<number> = []
        for(const v of new Uint8Array(buffer))
            chars.push(v)
        return String.fromCharCode(...chars)
    }
}

// https://gist.github.com/skratchdot/e095036fad80597f1c1a
export const UTF16: IEncoder = {
    encode(string)
    {
        const view = new Uint16Array(string.length * 2)
        for(let i = 0;i < string.length;i++)
            view[i] = string.charCodeAt(i)
        return view.buffer
    },
    decode(buffer)
    {
        return String.fromCharCode.apply(null,[...new Uint16Array(buffer)])
    }
}