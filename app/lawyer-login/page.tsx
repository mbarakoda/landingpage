"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"
import { Check } from "lucide-react"

export default function LawyerLogin() {
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  const lawyerFeatures = [
    "Centralized case management dashboard",
    "Client document repository and sharing",
    "Time tracking and billing tools",
    "Deal lifecycle management",
    "Team collaboration and communications",
    "Matter-specific task management",
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <Link href="/" className="flex items-center justify-center mb-4">
            <img src="/images/legandra-logo.png" alt="Legandra Legal Services" className="h-12 w-auto" />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Lawyers Portal</h1>
          <p className="text-gray-600 mt-2">Exclusive for Legandra firm members</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg">What You'll Access</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 mb-4">
                The Lawyers Portal is designed to streamline case management, enhance collaboration, and optimize the
                delivery of high-quality legal services to our clients.
              </p>
              <ul className="space-y-3">
                {lawyerFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Login / Waitlist Card */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Portal Access</CardTitle>
              <CardDescription>Coming soon for firm members</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-sm text-amber-900">
                  <strong>Note:</strong> The Lawyers Portal is exclusive to Legandra firm members and will be available
                  for business use soon.
                </p>
              </div>

              {!showWaitlist ? (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">Be among the first to access the portal when it launches.</p>
                  <Button
                    onClick={() => setShowWaitlist(true)}
                    className="w-full bg-black text-white hover:bg-gray-800"
                  >
                    Join the Waiting List
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="lawyer-email">Email</Label>
                    <Input
                      id="lawyer-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-black text-white hover:bg-gray-800">
                    Add Me to Waitlist
                  </Button>
                  {submitted && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-sm text-green-900">
                        ✓ Successfully added to waiting list. We'll notify you when the portal is ready!
                      </p>
                    </div>
                  )}
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <Link href="/" className="text-sm text-gray-600 hover:underline">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
