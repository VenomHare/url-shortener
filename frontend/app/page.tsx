"use client"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LinkIcon, Zap, BarChart3 } from "lucide-react"

export default function Home() {
  const { user } = useAuth()
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
              <LinkIcon className="w-8 h-8 text-primary" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Shorten Your URLs Instantly</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Convert long, complex URLs into short, shareable links. Track your links and manage them all in one place.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <>
                <Button size="lg" onClick={() => router.push("/shorten")} className="rounded-lg">
                  Start Shortening
                </Button>
                <Button size="lg" variant="outline" onClick={() => router.push("/links")} className="rounded-lg">
                  View My Links
                </Button>
              </>
            ) : (
              <>
                <Button size="lg" onClick={() => router.push("/signup")} className="rounded-lg">
                  Get Started
                </Button>
                <Button size="lg" variant="outline" onClick={() => router.push("/signin")} className="rounded-lg">
                  Sign In
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Why Choose LinkChop?</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 border border-border">
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <Zap className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-center mb-2 text-foreground">Instant Shortening</h3>
            <p className="text-center text-muted-foreground">
              Convert any URL to a short link in seconds. No complicated setup required.
            </p>
          </Card>

          <Card className="p-6 border border-border">
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-center mb-2 text-foreground">Easy Management</h3>
            <p className="text-center text-muted-foreground">
              Keep all your shortened links organized in one dashboard for easy access.
            </p>
          </Card>

          <Card className="p-6 border border-border">
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <LinkIcon className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-center mb-2 text-foreground">Shareable Links</h3>
            <p className="text-center text-muted-foreground">
              Get clean, memorable short URLs perfect for sharing on social media and messages.
            </p>
          </Card>
        </div>
      </section>
    </div>
  )
}
