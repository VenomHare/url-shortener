"use client"

import type React from "react"
import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { urlAPI } from "@/lib/api-client"
import { AlertCircle, CheckCircle2, Copy } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ShortenPage() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [shortId, setShortId] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setShortId("")

    if (!url.trim()) {
      setError("Please enter a valid URL")
      return
    }

    try {
      setLoading(true)
      const response = await urlAPI.create(url)
      setShortId(response.data.id)
      setSuccess("URL shortened successfully!")
      setUrl("")
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Failed to shorten URL"
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setSuccess("Copied to clipboard!")
    setTimeout(() => setSuccess(""), 2000)
  }

  const shortUrl = shortId ? `${"http://localhost:3000"}/${shortId}` : ""

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 border border-border">
            <h1 className="text-3xl font-bold mb-2 text-foreground">Shorten Your URL</h1>
            <p className="text-muted-foreground mb-8">
              Enter a long URL below and we'll create a short, shareable link for you.
            </p>

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 mb-8">
              <div>
                <label htmlFor="url" className="block text-sm font-medium mb-2 text-foreground">
                  URL to Shorten
                </label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://example.com/very/long/url/path"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={loading}
                  className="text-base"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading} size="lg">
                {loading ? "Shortening..." : "Shorten URL"}
              </Button>
            </form>

            {shortId && (
              <div className="border-t border-border pt-8">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-foreground">URL Shortened</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">Original URL</p>
                  <div className="bg-muted p-3 rounded-lg overflow-hidden">
                    <p className="text-sm text-foreground break-all">{url}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-muted-foreground mb-3">Your Short URL</p>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-muted p-3 rounded-lg">
                      <p className="text-sm font-mono text-primary break-all">{shortUrl}</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(shortUrl)}
                      className="flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      Copy
                    </Button>
                  </div>
                </div>

                {success && (
                  <Alert className="bg-green-50 border-green-200">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">{success}</AlertDescription>
                  </Alert>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
