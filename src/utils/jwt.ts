// set up jwt
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;    

export interface userPayload {
    id: number,
    role: string
}

// cek token
export function signToken(payload: userPayload) {
    // kirim parameter 
    return jwt.sign(payload, JWT_SECRET, {expiresIn: "1h"})
}

export function verifyToken(token: string) {
    // token dari api di bandingkan dengan jwt secret
    return jwt.verify(token, JWT_SECRET) as userPayload;
}