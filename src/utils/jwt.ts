import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;    

export interface userPayload {
	id: number;
	role: string;
	profile: string
}

// kirim token lalu di cek tokennya ini bener/ga?

// token buat akses sebagai apa dan siapa
export function signToken(payload: userPayload) {
	// 3 parameter (payloadnya boleh string/obj, secretkey, konfig buat masa berlaku token)
	return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}

export function verifyToken(token: string) {
	// token dari api dan dibandingkan dengan jwt secret
	return jwt.verify(token, JWT_SECRET) as userPayload;
}
