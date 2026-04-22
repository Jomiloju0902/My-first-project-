'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  ArrowUp, 
  Twitter, 
  Linkedin, 
  Github, 
  Dribbble,
  Sparkles,
  Zap,
  Code2,
  FileText,
  Users,
  BookOpen,
  HelpCircle,
  Shield,
  Cookie,
  ScrollText
} from 'lucide-react'

const footerLinks = {
  Product: [
    { name: 'Features', icon: Sparkles },
    { name: 'Pricing', icon: Zap },
    { name: 'Integrations', icon: Code2 },
    { name: 'Changelog', icon: FileText },
  ],
  Company: [
    { name: 'About', icon: Users },
    { name: 'Blog', icon: BookOpen },
    { name: 'Careers', icon: Users },
    { name: 'Press', icon: FileText },
  ],
  Resources: [
    { name: 'Documentation', icon: BookOpen },
    { name: 'Help Center', icon: HelpCircle },
    { name: 'Community', icon: Users },
    { name: 'Status', icon: Zap },
  ],
  Legal: [
    { name: 'Privacy', icon: Shield },
    { name: 'Terms', icon: ScrollText },
    { name: 'Security', icon: Shield },
    { name: 'Cookies', icon: Cookie },
  ],
}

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
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer ref={ref} className="relative py-20 border-t border-border overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent"
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Animated orbs */}
      <motion.div
        className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-0 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -20, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Brand */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <motion.a
              href="#"
              className="inline-block mb-6"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Stylish DarkTeX Logo */}
              <div className="relative">
                <motion.div
                  className="text-3xl font-black tracking-tighter"
                  style={{ fontFamily: 'system-ui, sans-serif' }}
                >
                  <motion.span 
                    className="relative inline-block"
                    animate={{
                      textShadow: [
                        '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)',
                        '0 0 30px rgba(139, 92, 246, 1), 0 0 60px rgba(139, 92, 246, 0.6)',
                        '0 0 20px rgba(139, 92, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.4)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="bg-gradient-to-r from-purple-400 via-violet-500 to-purple-600 bg-clip-text text-transparent">
                      DARK
                    </span>
                  </motion.span>
                  <motion.span 
                    className="relative inline-block"
                    animate={{
                      textShadow: [
                        '0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4)',
                        '0 0 30px rgba(6, 182, 212, 1), 0 0 60px rgba(6, 182, 212, 0.6)',
                        '0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                      TEX
                    </span>
                  </motion.span>
                </motion.div>
                {/* Animated underline */}
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary"
                  animate={{
                    width: ['0%', '100%', '0%'],
                    left: ['0%', '0%', '100%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </motion.a>
            <motion.p 
              className="text-muted-foreground mb-6 max-w-xs"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              Building the future of digital experiences with cutting-edge technology and innovative design.
            </motion.p>
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all group"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, type: "spring" }}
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

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div key={category} variants={itemVariants}>
              <motion.h4 
                className="font-semibold mb-4 flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + categoryIndex * 0.1 }}
              >
                {category}
              </motion.h4>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + categoryIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <motion.a
                      href="#"
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm relative inline-flex items-center gap-2 group"
                      whileHover={{ x: 5 }}
                    >
                      <link.icon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                      {link.name}
                      <motion.span
                        className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary"
                        whileHover={{ width: '100%' }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <motion.p 
            className="text-sm text-muted-foreground mb-4 md:mb-0 flex items-center gap-2"
            animate={{
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Code2 className="w-4 h-4 text-primary" />
            © 2026 DarkTeX. All rights reserved.
          </motion.p>
          
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to top
            <motion.span 
              className="w-9 h-9 rounded-full glass flex items-center justify-center group-hover:bg-primary/20 transition-colors"
              animate={{
                y: [0, -4, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowUp className="w-4 h-4 group-hover:text-primary transition-colors" />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </footer>
  )
}
