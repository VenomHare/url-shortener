import { Router, type NextFunction, type Request, type Response } from "express";
import { NODE_ENV, supabase } from "./env";

//Refrence Types from supabase
export type UserClaims = {
    iss: string
    sub: string
    aud: string | string[]
    exp: number
    iat: number
    role: string
    session_id: string,

    email?: string
    phone?: string
    is_anonymous?: boolean

    jti?: string
    nbf?: number
    app_metadata?: any
    user_metadata?: any

    ref?: string

    [key: string]: any
}

export interface AuthRequest extends Request {
    user?: UserClaims
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const access_token = req.cookies.access_token;

        if (!access_token) {
            res.status(401).json({
                message: "Unauthorized",
                errorCode: "TK_01"
            });
            return
        }

        const { data } = await supabase.auth.getClaims(access_token);

        if (!data || !data.claims) {
            res.status(401).json({
                message: "Unauthorized",
                errorCode: "TK_02"
            });
            return
        }

        // console.log(`User claims`, data.claims);
        req.user = data.claims;
        next();

    }
    catch (err) {
        console.log(err);
        res.status(401).json({
            message: "Unauthorized",
            errorCode: "DB_01"
        })
        return
    }
}

const authRouter = Router();

authRouter.post("/signup", async (req, res) => {
    try {

        const { email, password } = req.body;

        const { data, error } = await supabase.auth.signUp({
            email,
            password
        });

        if (error) {
            res.status(400).json({
                error: error.message
            })
            return
        }

        if (data.session) {
            res.cookie("access_token", data.session.access_token, {
                sameSite: "lax",
                httpOnly: NODE_ENV == "production",
                secure: NODE_ENV == "production",
                maxAge: (data.session.expires_in || 600) * 1000,
            })
        }


        res.json({
            message: 'Signup successful. Check your email for verification.',
            user: data.user
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong!"
        })
    }
})

authRouter.post("/signin", async (req, res) => {
    try {
        const { email, password } = req.body;
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
        console.log(data, error);
        if (error) {
            res.status(400).json({
                error: error.message
            })
            return
        }

        if (data.session) {
            res.cookie("access_token", data.session.access_token, {
                sameSite: "lax",
                httpOnly: true,
                secure: true,
                maxAge: (data.session.expires_in || 60 * 60 * 24 * 7) * 1000,
            })
            return
        }

        res.json({
            message: "login successful"
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Something went wrong!"
        })
    }
})

authRouter.get('/me', authMiddleware, async (req: AuthRequest, res) => {
    try {
        res.json({ user: req.user });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get user' });
    }
});

export default authRouter
