'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Layers, Code2, Palette, Rocket, Database, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Code2,
    title: 'Custom Development',
    description: 'Full-stack development tailored to your unique requirements with modern technologies.',
    features: ['React & Next.js', 'Node.js & Python', 'GraphQL APIs'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Stunning interfaces that combine aesthetics with seamless user experiences.',
    features: ['User Research', 'Wireframing', 'Prototyping'],
  },
  {
    icon: Layers,
    title: 'Web3 Integration',
    description: 'Blockchain solutions including smart contracts, NFTs, and decentralized apps.',
    features: ['Smart Contracts', 'DeFi Solutions', 'NFT Platforms'],
  },
  {
    icon: Database,
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud architecture designed for performance and reliability.',
    features: ['Auto-scaling', 'Global CDN', 'Real-time Sync'],
  },
  {
    icon: Lock,
    title: 'Security Audit',
    description: 'Comprehensive security assessments to protect your digital assets.',
    features: ['Penetration Testing', 'Code Review', 'Compliance'],
  },
  {
    icon: Rocket,
    title: 'Launch & Scale',
    description: 'End-to-end support from MVP to global scale deployment.',
    features: ['CI/CD Pipelines', 'Monitoring', 'Optimization'],
  },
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

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
}

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background to-secondary/10"
        animate={{
          background: [
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.1))',
            'linear-gradient(to bottom, var(--background), rgba(var(--primary-rgb), 0.05))',
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.1))',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Floating orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32 rounded-full bg-primary/5 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            delay: i * 2,
          }}
          style={{
            left: `${20 + i * 20}%`,
            top: `${30 + i * 15}%`,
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
            className="text-primary text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            What We Do
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Our <motion.span 
              className="text-primary text-glow"
              animate={isInView ? {
                textShadow: [
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                  '0 0 30px rgba(139, 92, 246, 0.8)',
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                ],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >Services</motion.span>
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            From concept to deployment, we provide comprehensive solutions to bring 
            your digital vision to life.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group"
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="glass rounded-2xl p-8 h-full transition-all duration-500 hover:border-primary/50 relative overflow-hidden"
                whileHover={{
                  boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.25)',
                }}
              >
                {/* Animated border gradient */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{
                    backgroundPosition: ['200% 0', '-200% 0'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />

                <motion.div 
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 flex items-center justify-center mb-6 group-hover:from-primary/40 group-hover:to-accent/30 transition-all relative z-10"
                  whileHover={{ 
                    rotate: [0, -15, 15, 0],
                    scale: 1.1,
                    transition: { duration: 0.5 }
                  }}
                  animate={{
                    boxShadow: [
                      '0 0 0 0 rgba(139, 92, 246, 0)',
                      '0 0 20px 5px rgba(139, 92, 246, 0.2)',
                      '0 0 0 0 rgba(139, 92, 246, 0)',
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                >
                  <service.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <motion.h3 
                  className="text-xl font-semibold mb-3 relative z-10"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {service.title}
                </motion.h3>
                <motion.p 
                  className="text-muted-foreground mb-6 relative z-10"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {service.description}
                </motion.p>
                <ul className="space-y-2 relative z-10">
                  {service.features.map((feature, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                    >
                      <motion.div 
                        className="w-1.5 h-1.5 rounded-full bg-primary/60"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.6, 1, 0.6],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg glow-primary relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              Explore All Services
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
