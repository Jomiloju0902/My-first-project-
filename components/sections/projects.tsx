'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

const categories = ['All', 'Web3', 'SaaS', 'Mobile', 'AI/ML']

const projects = [
  {
    title: 'DeFi Exchange',
    category: 'Web3',
    description: 'Decentralized exchange with automated market making and yield farming.',
    tags: ['Solidity', 'React', 'Web3.js'],
    gradient: 'from-violet-500/20 to-purple-500/20',
    image: '/images/project-defi.jpg',
  },
  {
    title: 'AI Analytics',
    category: 'AI/ML',
    description: 'Real-time analytics platform powered by machine learning algorithms.',
    tags: ['Python', 'TensorFlow', 'Next.js'],
    gradient: 'from-cyan-500/20 to-blue-500/20',
    image: '/images/project-ai.jpg',
  },
  {
    title: 'FinTech App',
    category: 'Mobile',
    description: 'Mobile banking application with biometric security and instant transfers.',
    tags: ['React Native', 'Node.js', 'PostgreSQL'],
    gradient: 'from-emerald-500/20 to-teal-500/20',
    image: '/images/project-fintech.jpg',
  },
  {
    title: 'NFT Marketplace',
    category: 'Web3',
    description: 'Full-featured NFT marketplace with auctions and creator royalties.',
    tags: ['Ethereum', 'IPFS', 'TypeScript'],
    gradient: 'from-pink-500/20 to-rose-500/20',
    image: '/images/project-nft.jpg',
  },
  {
    title: 'Team Collaboration',
    category: 'SaaS',
    description: 'Enterprise collaboration platform with real-time document editing.',
    tags: ['Next.js', 'Socket.io', 'Redis'],
    gradient: 'from-amber-500/20 to-orange-500/20',
    image: '/images/project-collab.jpg',
  },
  {
    title: 'Smart Assistant',
    category: 'AI/ML',
    description: 'AI-powered virtual assistant with natural language understanding.',
    tags: ['GPT-4', 'LangChain', 'FastAPI'],
    gradient: 'from-indigo-500/20 to-violet-500/20',
    image: '/images/project-assistant.jpg',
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
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2,
    },
  },
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-background to-background"
        animate={{
          background: [
            'linear-gradient(to bottom, rgba(var(--secondary-rgb), 0.1), var(--background), var(--background))',
            'linear-gradient(to bottom, rgba(var(--primary-rgb), 0.05), var(--background), var(--background))',
            'linear-gradient(to bottom, rgba(var(--secondary-rgb), 0.1), var(--background), var(--background))',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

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
            Portfolio
            <Sparkles className="w-4 h-4" />
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Featured <motion.span 
              className="text-primary text-glow"
              animate={isInView ? {
                textShadow: [
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                  '0 0 30px rgba(139, 92, 246, 0.8)',
                  '0 0 10px rgba(139, 92, 246, 0.5)',
                ],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >Projects</motion.span>
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Explore our latest work across various industries and technologies.
          </motion.p>
        </motion.div>

        {/* Category filters with enhanced animations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all relative overflow-hidden ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground glow-primary'
                  : 'glass hover:bg-secondary/50 text-muted-foreground hover:text-foreground'
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeCategory === category && (
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid with AnimatePresence for filtering */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                className="group"
                onHoverStart={() => setHoveredProject(project.title)}
                onHoverEnd={() => setHoveredProject(null)}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div 
                  className="glass rounded-2xl overflow-hidden h-full transition-all duration-500 hover:border-primary/50 relative"
                  whileHover={{
                    boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.25)',
                  }}
                >
                  {/* Project thumbnail with real image */}
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60`} />
                    
                    {/* Animated gradient overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity"
                      animate={hoveredProject === project.title ? {
                        x: ['-100%', '100%'],
                      } : {}}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    
                    {/* Overlay on hover with staggered button animations */}
                    <motion.div 
                      className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        animate={hoveredProject === project.title ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <Button size="sm" variant="outline" className="rounded-full gap-2">
                          <ExternalLink className="w-4 h-4" />
                          View
                        </Button>
                      </motion.div>
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        animate={hoveredProject === project.title ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Button size="sm" variant="outline" className="rounded-full gap-2">
                          <Github className="w-4 h-4" />
                          Code
                        </Button>
                      </motion.div>
                    </motion.div>
                  </div>
                  
                  <div className="p-6">
                    <motion.span 
                      className="text-xs font-medium text-primary uppercase tracking-wider"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      {project.category}
                    </motion.span>
                    <motion.h3 
                      className="text-xl font-semibold mt-2 mb-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      {project.title}
                    </motion.h3>
                    <motion.p 
                      className="text-muted-foreground text-sm mb-4"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      {project.description}
                    </motion.p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-secondary/50 text-xs text-muted-foreground"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.7 + index * 0.1 + tagIndex * 0.05 }}
                          whileHover={{ 
                            scale: 1.1,
                            backgroundColor: 'rgba(139, 92, 246, 0.2)',
                          }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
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
              variant="outline"
              className="px-8 py-6 text-lg border-primary/50 hover:bg-primary/10 relative overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              View All Projects
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
