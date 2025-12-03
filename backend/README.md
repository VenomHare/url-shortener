# url-shortner

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.1. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.


## AUTH

### POST /auth/signup
request body: { email: string, password: string }

response:
- 200: { message: "Signup successful. Check your email for verification.", user: object }
- 400: { error: string }
- 500: { message: "Something went wrong!" }

### POST /auth/signin
request body: { email: string, password: string }

response:
- 200: { message: "login successful" }
- 400: { error: string }
- 500: { message: "Something went wrong!" }

### GET /auth/me
request body: {} (requires authentication via cookie)

response:
- 200: { user: object }
- 401: { message: "Unauthorized", errorCode: "TK_01" } (missing access token)
- 401: { message: "Unauthorized", errorCode: "TK_02" } (invalid access token)
- 401: { message: "Unauthorized", errorCode: "DB_01" } (database error)
- 500: { error: "Failed to get user" }

## URL SHORTENER

### POST /create
request body: { url: string } (requires authentication via cookie)

response:
- 200: { id: string }
- 400: { message: "Invalid Inputs" }
- 401: { message: "user not logged in!" }
- 401: { message: "Unauthorized", errorCode: "TK_01" } (missing access token)
- 401: { message: "Unauthorized", errorCode: "TK_02" } (invalid access token)
- 401: { message: "Unauthorized", errorCode: "DB_01" } (database error)
- 500: { message: "Failed to shorten url" }
- 500: { message: "Something went wrong!" }

### GET /:id
request body: {} (id is a URL parameter)

response:
- 302: Redirects to the original URL
- 302: Redirects to HOSTNAME/not-found if URL not found or error occurs

### GET /mylinks
request body: {} (requires authentication via cookie)

response:
- 200: { links: [{ id: string, url: string }] }
- 401: { message: "user not logged in!" }
- 401: { message: "Unauthorized", errorCode: "TK_01" } (missing access token)
- 401: { message: "Unauthorized", errorCode: "TK_02" } (invalid access token)
- 401: { message: "Unauthorized", errorCode: "DB_01" } (database error)
- 500: { message: "Something went wrong!" }