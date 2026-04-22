'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, TechVentures',
    content: 'DarkTeX transformed our digital presence completely. Their team delivered a stunning platform that exceeded all our expectations.',
    rating: 5,
    avatar: 'SC',
  },
  {
    name: 'Michael Roberts',
    role: 'CTO, BlockChain Labs',
    content: 'The Web3 integration was flawless. They understood our vision and built exactly what we needed for our DeFi platform.',
    rating: 5,
    avatar: 'MR',
  },
  {
    name: 'Emily Watson',
    role: 'Product Lead, FinanceApp',
    content: 'Working with DarkTeX was a game-changer. Their attention to detail and technical expertise is unmatched in the industry.',
    rating: 5,
    avatar: 'EW',
  },
  {
    name: 'David Kim',
    role: 'Founder, AIStartup',
    content: 'They built our AI-powered platform from scratch. The performance and scalability are exactly what a growing startup needs.',
    rating: 5,
    avatar: 'DK',
  },
  {
    name: 'Lisa Park',
    role: 'Director, Enterprise Corp',
    content: 'The team at DarkTeX delivered our enterprise solution on time and on budget. Their communication throughout was excellent.',
    rating: 5,
    avatar: 'LP',
  },
  {
    name: 'James Miller',
    role: 'Co-founder, MetaVerse Inc',
    content: 'Incredible attention to UX design. Our users love the interface and engagement has increased by 300% since launch.',
    rating: 5,
    avatar: 'JM',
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

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background"
        animate={{
          background: [
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.2), var(--background))',
            'linear-gradient(to bottom, var(--background), rgba(var(--primary-rgb), 0.1), var(--background))',
            'linear-gradient(to bottom, var(--background), rgba(var(--secondary-rgb), 0.2), var(--background))',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary text-sm font-semibold uppercase tracking-wider"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            Testimonials
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            What Our <motion.span 
              className="text-primary text-glow"
              animate={isInView ? {
                textShadow: [
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                  '0 0 30px rgba(139, 92, 246, 0.8)',
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                ],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >Clients</motion.span> Say
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Don&apos;t just take our word for it. Here&apos;s what industry leaders 
            have to say about working with us.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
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
                {/* Quote icon with animation */}
                <motion.div
                  initial={{ opacity: 0, scale: 0, rotate: -45 }}
                  animate={isInView ? { opacity: 0.2, scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                  className="absolute top-6 right-6"
                >
                  <Quote className="w-8 h-8 text-primary" />
                </motion.div>

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />
                
                {/* Rating with animated stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0, rotate: -180 }}
                      animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 + i * 0.05, type: "spring" }}
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      >
                        <Star className="w-4 h-4 fill-primary text-primary" />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                <motion.p 
                  className="text-foreground/90 mb-6 leading-relaxed relative z-10"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  &ldquo;{testimonial.content}&rdquo;
                </motion.p>

                <div className="flex items-center gap-4 relative z-10">
                  <motion.div 
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-sm font-semibold"
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)',
                    }}
                    animate={{
                      boxShadow: [
                        '0 0 0 0 rgba(139, 92, 246, 0)',
                        '0 0 10px 2px rgba(139, 92, 246, 0.2)',
                        '0 0 0 0 rgba(139, 92, 246, 0)',
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    {testimonial.avatar}
                  </motion.div>
                  <div>
                    <motion.div 
                      className="font-semibold"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      {testimonial.name}
                    </motion.div>
                    <motion.div 
                      className="text-sm text-muted-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      {testimonial.role}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Brands section with enhanced animations */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <motion.p 
            className="text-center text-muted-foreground mb-8"
            animate={{
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Trusted by innovative companies worldwide
          </motion.p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {['TechCorp', 'InnovateLabs', 'FutureX', 'MetaScale', 'CloudNine'].map((brand, i) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + i * 0.1 }}
                whileHover={{ 
                  scale: 1.1, 
                  color: 'rgba(139, 92, 246, 0.8)',
                  textShadow: '0 0 10px rgba(139, 92, 246, 0.3)',
                }}
                className="text-2xl font-bold text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors cursor-pointer"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
