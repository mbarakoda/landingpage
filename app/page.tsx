import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Mail, Scale, TrendingUp, Briefcase } from "lucide-react"
import Link from "next/link"
import ContactForm from "@/components/contact-form"

export default function LegandraLanding() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img src="/images/legandra-logo.png" alt="Legandra Legal Services" className="h-12 w-auto" />
            </div>
            <div className="flex space-x-4">
              <Link href="/client-login">
                <Button variant="outline" className="border-gray-300 text-black hover:bg-gray-50 bg-transparent">
                  Client Portal
                </Button>
              </Link>
              <Link href="/lawyer-login">
                <Button className="bg-black text-white hover:bg-gray-800">Lawyers Portal</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Legandra Network</h1>
          <p className="text-2xl mb-6 text-gray-300">M&A, Fundraising & Corporate Finance Specialists</p>
          <p className="text-lg max-w-3xl mx-auto text-gray-400">
            Cross-jurisdictional legal alliance connecting top-tier firms in Oman, Egypt, and beyond, with a strong
            focus on M&A, fundraising, and corporate financing for technology companies
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-8 text-center">About Legandra Network</h2>
            <div className="text-gray-700 text-lg leading-relaxed space-y-4">
              <p>
                Legandra Network combines the strengths of various independent firms in various jurisdictions including
                Oman and Egypt, offering deep regional knowledge and comprehensive cross-border legal capabilities to
                support major projects and expansions across the MENA region.
              </p>
              <p>
                We have been guided by a goal of offering business-oriented legal services tailored to meet the business
                needs of our clients. We understand the challenges you face in transforming your ideas into viable,
                scalable businesses and how to fulfill the legal requirements to achieve your business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-12 text-center">Our Expertise & Commitment</h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-gray-700 text-lg mb-6">
                  Legandra Network is a cross-jurisdictional legal alliance connecting top-tier firms in Oman, Egypt,
                  and beyond, with a strong focus on M&A, fundraising, and corporate financing. We provide high-quality,
                  business-driven legal counsel designed to support clients in complex transactions and regional growth.
                </p>

                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Deep local expertise in Oman across regulatory, transactional, and corporate finance matters
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Proven track record advising on M&A, private placements, and capital structuring in telecom,
                    fintech, ICT, real estate, tourism, and infrastructure sectors across Egypt and the GCC
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Integrated support for cross-border deals with seamless coordination through a single point of
                    contact
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Strategic legal guidance throughout the deal lifecycle—from legal due diligence and regulatory
                    approvals to shareholder agreements and post-deal integration
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-8 rounded-lg">
                <p className="text-gray-700 text-lg">
                  We are committed to delivering efficient, results-oriented legal solutions that enable businesses and
                  investors to navigate high-stakes transactions and unlock regional opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-12 text-center">Practice Areas</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <TrendingUp className="h-8 w-8 text-black mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-3">M&A, Fundraising & Corporate Finance</h3>
                  <ul className="text-gray-700 space-y-2 text-sm">
                    <li>• Advised on complex cross-border mergers, acquisitions, and joint ventures</li>
                    <li>
                      • Structured equity and debt fundraising rounds for startups, growth-stage companies, and
                      institutional investors
                    </li>
                    <li>
                      • Supported corporate reorganizations, capital increases, convertible instruments, and shareholder
                      exits
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <Users className="h-8 w-8 text-black mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-3">Government Relations</h3>
                  <ul className="text-gray-700 space-y-2 text-sm">
                    <li>• Advised on regulatory approvals and licensing in M&A and foreign investment transactions</li>
                    <li>• Liaised with ministries and regulators to navigate complex policy environments</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <Scale className="h-8 w-8 text-black mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-3">Technology & Smart Systems</h3>
                  <ul className="text-gray-700 space-y-2 text-sm">
                    <li>• Legal support for tech sector investments, including IP structuring and data compliance</li>
                    <li>• Advised on digital infrastructure and innovation-related transactions</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <Briefcase className="h-8 w-8 text-black mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-3">Corporate Governance</h3>
                  <ul className="text-gray-700 space-y-2 text-sm">
                    <li>
                      • Comprehensive legal guidance on entity structuring, shareholder arrangements, and board
                      governance in Egypt and the GCC
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
            <p className="text-xl mb-8 text-gray-300">
              Ready to discuss your M&A, fundraising, or technology transaction needs? Contact us and a representative
              will get in touch with you as soon as possible.
            </p>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <a href="mailto:info@legandra.com" className="hover:text-white transition-colors">
                      info@legandra.com
                    </a>
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/images/legandra-logo.png"
                alt="Legandra Legal Services"
                className="h-10 w-auto filter invert"
              />
            </div>
            <p className="text-sm">
              © {new Date().getFullYear()} Legandra Network. All rights reserved. M&A, Fundraising & Corporate Finance
              Specialists.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
