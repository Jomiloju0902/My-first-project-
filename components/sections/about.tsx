'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Shield, Cpu, Globe } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Experience blazing-fast performance with our optimized infrastructure.',
  },
  {
    icon: Shield,
    title: 'Secure by Design',
    description: 'Built with security at its core, protecting your data at every layer.',
  },
  {
    icon: Cpu,
    title: 'AI-Powered',
    description: 'Leverage cutting-edge AI to automate and enhance your workflows.',
  },
  {
    icon: Globe,
    title: 'Global Scale',
    description: 'Deploy worldwide with our distributed network spanning 50+ regions.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const iconVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
}

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background"
        animate={{
          background: [
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.2), var(--background))',
            'linear-gradient(to bottom, var(--background), rgba(var(--primary-rgb), 0.1), var(--background))',
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.2), var(--background))',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary text-sm font-semibold uppercase tracking-wider inline-block"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            About Us
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Pioneering the <motion.span 
              className="text-primary text-glow inline-block"
              animate={isInView ? { 
                textShadow: [
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                  '0 0 20px rgba(139, 92, 246, 0.8)',
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                ],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >Future</motion.span> of Tech
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            We&apos;re building the infrastructure for tomorrow&apos;s digital experiences. 
            Our platform combines cutting-edge technology with intuitive design.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group perspective-1000"
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.3 } 
              }}
            >
              <motion.div 
                className="glass rounded-2xl p-8 h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 relative overflow-hidden"
                whileHover={{
                  boxShadow: '0 20px 40px -15px rgba(139, 92, 246, 0.3)',
                }}
              >
                {/* Shine effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full"
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.6 }}
                />
                
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors relative"
                  variants={iconVariants}
                  whileHover={{ 
                    rotate: [0, -10, 10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        '0 0 0 0 rgba(139, 92, 246, 0)',
                        '0 0 0 10px rgba(139, 92, 246, 0)',
                      ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                    className="absolute inset-0 rounded-xl"
                  />
                  <feature.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <motion.h3 
                  className="text-xl font-semibold mb-3"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {feature.title}
                </motion.h3>
                <motion.p 
                  className="text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Large feature showcase with enhanced animations */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20 glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <motion.div 
            className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h3 
                className="text-3xl md:text-4xl font-bold mb-6 text-balance"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Built for <span className="text-primary">Developers</span>, 
                Designed for <span className="text-accent">Everyone</span>
              </motion.h3>
              <motion.p 
                className="text-muted-foreground text-lg mb-8 text-pretty"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Our platform bridges the gap between powerful developer tools and 
                accessible user experiences. Whether you&apos;re building your first 
                project or scaling to millions, we&apos;ve got you covered.
              </motion.p>
              <motion.ul 
                className="space-y-4"
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={{
                  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } }
                }}
              >
                {['Intuitive API design', 'Comprehensive documentation', 'Active community support'].map((item, i) => (
                  <motion.li 
                    key={i} 
                    className="flex items-center gap-3"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                  >
                    <motion.div 
                      className="w-2 h-2 rounded-full bg-primary"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                    />
                    <span className="text-foreground">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <motion.div 
                className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-secondary to-accent/20 flex items-center justify-center"
                animate={{ 
                  background: [
                    'linear-gradient(to bottom right, rgba(139, 92, 246, 0.2), var(--secondary), rgba(6, 182, 212, 0.2))',
                    'linear-gradient(to bottom right, rgba(6, 182, 212, 0.2), var(--secondary), rgba(139, 92, 246, 0.2))',
                    'linear-gradient(to bottom right, rgba(139, 92, 246, 0.2), var(--secondary), rgba(6, 182, 212, 0.2))',
                  ],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <motion.div 
                  className="w-3/4 h-3/4 rounded-xl glass flex items-center justify-center"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                >
                  <motion.div
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity }
                    }}
                  >
                    <Cpu className="w-24 h-24 text-primary/50" />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
