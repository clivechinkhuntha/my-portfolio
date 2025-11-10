


// src/components/ContactSection.tsx
'use client'

import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'
import ContactForm from './ContactForm'

const ContactSection = () => {
  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "clivechinkhuntha1@gmail.com",
      href: "mailto: clivechinkhuntha1@gmail.com "
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+265 0988827130",
      href: "tel: +265 0988827130"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Mzuzu, Malawi",
      href: "#"
    }
  ]

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      name: "GitHub",
      href: "https://github.com/yourusername",
      color: "hover:text-gray-700"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      name: "LinkedIn",
      href: "https://linkedin.com/in/yourusername",
      color: "hover:text-blue-600"
    },
    {
      icon: <Twitter className="w-5 h-5" />,
      name: "Twitter",
      href: "https://twitter.com/yourusername",
      color: "hover:text-blue-400"
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Contact Me</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, project inquiries, or just to say hello!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Let's talk</h3>
            
            {/* Contact Methods */}
            <div className="space-y-6 mb-8">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <div className="text-blue-600 group-hover:scale-110 transition-transform">
                    {method.icon}
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{method.title}</div>
                    <div className="text-gray-600">{method.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Follow me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 ${social.color} transition-all hover:scale-105`}
                  >
                    {social.icon}
                    <span className="text-sm font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="mt-8 p-6 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-blue-800 mb-2">Current Availability</h4>
              <p className="text-blue-700">
                I'm currently available for freelance projects and full-time opportunities. 
                Let's discuss how we can work together!
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default ContactSection