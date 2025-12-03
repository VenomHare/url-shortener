import cookieParser from 'cookie-parser';
import express from 'express'
import authRouter, { authMiddleware, type AuthRequest } from './auth';
import { HOSTNAME, supabase } from './env';
import { randomId } from './helper';
import cors from 'cors'

const app = express();
app.use(cors({
    origin: "http://localhost:3001",
    credentials: true
}))
app.use(express.json());
app.use(cookieParser());

app.use((req, _, next) => {
    console.log(`${req.method} ${req.url} ${JSON.stringify(req.body)}`);
    next();
});

app.use("/auth", authRouter);

app.post("/create", authMiddleware, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "user not logged in!"
            });
        }

        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                message: "Invalid Inputs"
            })
        }

        const id = randomId();
        const { error } = await supabase.from("urls").insert({
            id,
            user_id: req.user.sub,
            url
        })

        if (error) {
            return res.status(500).json({
                message: "Failed to shorten url"
            });
        }

        return res.json({
            id
        })
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Something went wrong!"
        })
    }
})

app.get("/mylinks", authMiddleware, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "user not logged in!"
            });
        }

        const { data, error } = await supabase.from("urls").select("*").eq("user_id", req.user.sub);

        if (error) {
            throw error
        }

        return res.json({
            links: data.map(i => ({
                id: i.id,
                url: i.url
            }))
        })

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Something went wrong!"
        })
    }
})

app.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase.from("urls").select("url").eq("id", id).single();

        if (error) {
            throw error;
        }

        return res.redirect(data.url);
    }
    catch {
        return res.redirect(`${HOSTNAME}/not-found`);
    }
})

app.listen(3000, () => {
    console.log("Url Shortner Server running on port 3000");
})  