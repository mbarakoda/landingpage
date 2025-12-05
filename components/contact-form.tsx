"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage("")
    setMessageType("")

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setMessage(result.message)
        setMessageType("success")
        // Reset form
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
      } else {
        setMessage(result.message)
        setMessageType("error")
      }
    } catch (error) {
      setMessage("There was an error sending your message. Please try again.")
      setMessageType("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          name="name"
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleInputChange}
          required
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
        <Input
          name="email"
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleInputChange}
          required
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
        <Input
          name="subject"
          type="text"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleInputChange}
          required
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
        <Textarea
          name="message"
          placeholder="Your Message"
          rows={4}
          value={formData.message}
          onChange={handleInputChange}
          required
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-white text-black hover:bg-gray-200 disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>

      {message && (
        <div
          className={`mt-4 p-3 rounded text-center ${
            messageType === "success" ? "bg-green-800 text-green-100" : "bg-red-800 text-red-100"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  )
}
