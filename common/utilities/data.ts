export function createDataURL(data: string,type: string): string
{
    // @ts-ignore
    return `data:${type};base64,${btoa(data)}`
}

export function s8(value: bigint | number): ArrayBufferLike
{
    return new Int8Array([Number(value)]).buffer
}

export function u8(value: bigint | number,clamped?: true): ArrayBufferLike
export function u8(value: bigint | number,clamped?: false): ArrayBufferLike
export function u8(value: bigint | number,clamped = true): ArrayBufferLike
{
    return new (clamped ? Uint8ClampedArray : Uint8Array)([Number(value)]).buffer
}

export function s16(value: bigint | number): ArrayBufferLike
{
    return new Int16Array([Number(value)]).buffer
}

export function u16(value: bigint | number): ArrayBufferLike
{
    return new Uint16Array([Number(value)]).buffer
}

export function s32(value: bigint | number): ArrayBufferLike
{
    return new Int32Array([Number(value)]).buffer
}

export function u32(value: bigint | number): ArrayBufferLike
{
    return new Uint32Array([Number(value)]).buffer
}

export function s64(value: bigint | number): ArrayBufferLike
{
    return new BigInt64Array([BigInt(value)]).buffer
}

export function u64(value: bigint | number): ArrayBufferLike
{
    return new BigUint64Array([BigInt(value)]).buffer
}

export function f16(value: bigint | number): ArrayBufferLike
{
    return new Float16Array([Number(value)]).buffer
}

export function f32(value: bigint | number): ArrayBufferLike
{
    return new Float32Array([Number(value)]).buffer
}

export function f64(value: bigint | number): ArrayBufferLike
{
    return new Float64Array([Number(value)]).buffer
}

export function concatBuffers(...buffers: Array<ArrayBufferLike>): ArrayBuffer
{
    const length = buffers.reduce((a,b) => a + b.byteLength,0)
    const merged = new ArrayBuffer(length)
    let offset = 0
    for(const buffer of buffers)
    {
        new Uint8Array(merged).set(new Uint8Array(buffer),offset)
        offset += buffer.byteLength
    }
    return merged
}