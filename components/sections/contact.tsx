'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Send, 
  Mail, 
  MapPin, 
  Phone, 
  ArrowRight, 
  CheckCircle,
  Twitter,
  Linkedin,
  Github,
  Dribbble,
  User,
  AtSign,
  MessageSquare,
  FileText,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@darktex.dev',
    href: 'mailto:hello@darktex.dev',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'San Francisco, CA',
    href: '#',
  },
]

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
  { name: 'Dribbble', icon: Dribbble, href: '#' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background to-secondary/20"
        animate={{
          background: [
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.2))',
            'linear-gradient(to bottom, var(--background), rgba(var(--primary-rgb), 0.1))',
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.2))',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/40"
          animate={{
            y: [0, -100, 0],
            x: [0, Math.sin(i) * 30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          style={{
            left: `${10 + i * 10}%`,
            top: `${70 + Math.random() * 20}%`,
          }}
        />
      ))}

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-2"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-4 h-4" />
            Get In Touch
            <Sparkles className="w-4 h-4" />
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Let&apos;s Build Something <motion.span 
              className="text-primary text-glow"
              animate={isInView ? {
                textShadow: [
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                  '0 0 30px rgba(139, 92, 246, 0.8)',
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                ],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >Amazing</motion.span>
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready to start your next project? We&apos;d love to hear from you. 
            Reach out and let&apos;s discuss how we can help.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <motion.div 
              className="glass rounded-2xl p-8 h-full relative overflow-hidden"
              whileHover={{
                boxShadow: '0 20px 40px -15px rgba(139, 92, 246, 0.2)',
              }}
            >
              {/* Animated background gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0"
                animate={{
                  opacity: [0, 0.5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <motion.h3 
                className="text-2xl font-semibold mb-6 relative z-10 flex items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
              >
                <Mail className="w-6 h-6 text-primary" />
                Contact Information
              </motion.h3>
              <motion.p 
                className="text-muted-foreground mb-8 relative z-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 }}
              >
                Fill out the form and our team will get back to you within 24 hours.
              </motion.p>

              <motion.div 
                className="space-y-6 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 group"
                    variants={itemVariants}
                    whileHover={{ x: 5 }}
                  >
                    <motion.div 
                      className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors"
                      whileHover={{ 
                        scale: 1.1,
                        boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)',
                      }}
                      animate={{
                        boxShadow: [
                          '0 0 0 0 rgba(139, 92, 246, 0)',
                          '0 0 15px 3px rgba(139, 92, 246, 0.2)',
                          '0 0 0 0 rgba(139, 92, 246, 0)',
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    >
                      <item.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <div>
                      <div className="text-sm text-muted-foreground">{item.label}</div>
                      <div className="font-medium group-hover:text-primary transition-colors">
                        {item.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </motion.div>

              {/* Social links with icons */}
              <motion.div 
                className="mt-12 relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Follow us
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social, i) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all group"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.7 + i * 0.1, type: "spring" }}
                      whileHover={{ 
                        scale: 1.15, 
                        y: -5,
                        boxShadow: '0 15px 30px -10px rgba(139, 92, 246, 0.4)',
                      }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.name}
                    >
                      <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <motion.form 
              onSubmit={handleSubmit} 
              className="glass rounded-2xl p-8 relative overflow-hidden"
              whileHover={{
                boxShadow: '0 20px 40px -15px rgba(139, 92, 246, 0.2)',
              }}
            >
              {/* Success overlay */}
              <motion.div
                className={`absolute inset-0 bg-background/90 z-20 flex items-center justify-center ${isSubmitted ? 'pointer-events-auto' : 'pointer-events-none'}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: isSubmitted ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: isSubmitted ? 1 : 0 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 0.5 }}
                  >
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  </motion.div>
                  <p className="text-xl font-semibold">Message Sent!</p>
                  <p className="text-muted-foreground">We&apos;ll get back to you soon.</p>
                </motion.div>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                >
                  <label htmlFor="name" className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Your Name
                  </label>
                  <motion.div
                    animate={{
                      boxShadow: focusedField === 'name' ? '0 0 0 2px rgba(139, 92, 246, 0.5)' : '0 0 0 0 rgba(139, 92, 246, 0)',
                    }}
                    className="rounded-lg"
                  >
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-secondary/50 border-border focus:border-primary h-12"
                    />
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.55 }}
                >
                  <label htmlFor="email" className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <AtSign className="w-4 h-4 text-primary" />
                    Email Address
                  </label>
                  <motion.div
                    animate={{
                      boxShadow: focusedField === 'email' ? '0 0 0 2px rgba(139, 92, 246, 0.5)' : '0 0 0 0 rgba(139, 92, 246, 0)',
                    }}
                    className="rounded-lg"
                  >
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-secondary/50 border-border focus:border-primary h-12"
                    />
                  </motion.div>
                </motion.div>
              </div>
              
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <label htmlFor="subject" className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  Subject
                </label>
                <motion.div
                  animate={{
                    boxShadow: focusedField === 'subject' ? '0 0 0 2px rgba(139, 92, 246, 0.5)' : '0 0 0 0 rgba(139, 92, 246, 0)',
                  }}
                  className="rounded-lg"
                >
                  <Input
                    id="subject"
                    type="text"
                    placeholder="How can we help?"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-secondary/50 border-border focus:border-primary h-12"
                  />
                </motion.div>
              </motion.div>

              <motion.div 
                className="mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.65 }}
              >
                <label htmlFor="message" className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Message
                </label>
                <motion.div
                  animate={{
                    boxShadow: focusedField === 'message' ? '0 0 0 2px rgba(139, 92, 246, 0.5)' : '0 0 0 0 rgba(139, 92, 246, 0)',
                  }}
                  className="rounded-lg"
                >
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none transition-all"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg glow-primary group relative overflow-hidden"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
