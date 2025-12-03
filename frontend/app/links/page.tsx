"use client"

import { useState, useEffect } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { urlAPI } from "@/lib/api-client"
import { AlertCircle, Copy, ExternalLink, Trash2, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface Link {
  id: string
  url: string
}

export default function LinksPage() {
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [copySuccess, setCopySuccess] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    fetchLinks()
  }, [])

  const fetchLinks = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await urlAPI.getMyLinks()
      setLinks(response.data.links || [])
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Failed to load links"
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (shortId: string) => {
    const shortUrl = `http://localhost:3000/${shortId}`
    navigator.clipboard.writeText(shortUrl)
    setCopySuccess(shortId)
    setTimeout(() => setCopySuccess(null), 2000)
  }

  const getShortUrl = (id: string) => {
    return `http://localhost:3000/${id}`
  }

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">My Links</h1>
            <p className="text-muted-foreground mt-2">Manage all your shortened URLs in one place</p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {links.length === 0 ? (
            <Card className="p-12 border border-border text-center">
              <h2 className="text-xl font-semibold text-foreground mb-2">No links yet</h2>
              <p className="text-muted-foreground">Create your first shortened URL to see it here</p>
              <Button className="mt-6" onClick={() => (window.location.href = "/shorten")}>
                Create Your First Link
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {links.map((link) => (
                <Card key={link.id} className="p-6 border border-border hover:border-primary/50 transition">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="mb-2">
                        <p className="text-xs text-muted-foreground mb-1">Original URL</p>
                        <p className="text-sm text-foreground break-all">{link.url}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Short URL</p>
                        <a
                          href={getShortUrl(link.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-mono text-primary hover:underline flex items-center gap-1"
                        >
                          {getShortUrl(link.id)}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(link.id)}
                        className="flex items-center gap-2"
                      >
                        <Copy className="w-4 h-4" />
                        {copySuccess === link.id ? "Copied" : "Copy"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        disabled={deleting === link.id}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
