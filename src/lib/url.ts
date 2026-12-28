import Sqids from "sqids";

const sqids = new Sqids({ minLength: 5 });


export function encodeId(id: number) {
    const encodedId = sqids.encode([id])
    return encodedId
}

export function decodeId (encodedId:string){
    const decodedId = sqids.decode(encodedId)
    return decodedId?.at(0)
}