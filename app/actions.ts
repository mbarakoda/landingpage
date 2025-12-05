"use server"

export async function sendContactEmail(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const subject = formData.get("subject") as string
  const message = formData.get("message") as string

  // Validate required fields
  if (!name || !email || !subject || !message) {
    return {
      success: false,
      message: "All fields are required.",
    }
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    }
  }

  try {
    // Create mailto URL with all the form data
    const mailtoUrl = `mailto:mostafa@legandra.com?subject=${encodeURIComponent(
      `Contact Form: ${subject}`,
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`)}`

    // Since we can't directly open mailto from server action,
    // we'll return the mailto URL to be handled on the client
    return {
      success: true,
      message: "Thank you for your message. We will get back to you soon!",
      mailtoUrl,
    }
  } catch (error) {
    return {
      success: false,
      message: "There was an error sending your message. Please try again.",
    }
  }
}
