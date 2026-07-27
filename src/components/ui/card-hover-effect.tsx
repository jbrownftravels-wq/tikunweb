'use client'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineUsers } from 'react-icons/hi'
import { FiBarChart2, FiExternalLink } from 'react-icons/fi'
import { IoCarSportSharp } from 'react-icons/io5'

const projectIcons: Record<string, React.ReactNode> = {
  tikuncrm: <HiOutlineUsers className="text-5xl" />,
  mindsurve: <FiBarChart2 className="text-5xl" />,
  hispanoauto: <IoCarSportSharp className="text-5xl" />,
}

const projectGradients: Record<string, string> = {
  tikuncrm: 'from-indigo-600 via-indigo-500 to-purple-600',
  mindsurve: 'from-emerald-500 via-teal-500 to-cyan-600',
  hispanoauto: 'from-orange-500 via-red-500 to-rose-600',
}

const projectAccents: Record<string, string> = {
  tikuncrm: 'group-hover:shadow-indigo-500/40',
  mindsurve: 'group-hover:shadow-emerald-500/40',
  hispanoauto: 'group-hover:shadow-orange-500/40',
}

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string
    description: string
    Link: string
    _id: string
    thumbnail: string
    images: any[]
    url?: string
  }[]
  className?: string
}) => {
  let [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div
      className={cn(
        'w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8',
        className
      )}
    >
      {items.map((item, idx) => (
        <motion.a
          href={item.url || item.Link}
          target="_blank"
          rel="noopener noreferrer"
          key={item._id}
          className="group relative"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.15 }}
        >
          <div
            className={cn(
              'relative overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a3e] p-6 h-[380px] flex flex-col justify-between transition-all duration-500 shadow-lg',
              projectAccents[item._id] || 'group-hover:shadow-purple-500/40',
              'group-hover:shadow-2xl group-hover:border-white/20 group-hover:-translate-y-2'
            )}
          >
            {/* Gradient orb background */}
            <div
              className={cn(
                'absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-20 blur-3xl transition-all duration-700 group-hover:opacity-40 group-hover:scale-125 bg-gradient-to-br',
                projectGradients[item._id] || 'from-purple-500 to-pink-500'
              )}
            />

            {/* Top section with icon */}
            <div className="relative z-10">
              <div
                className={cn(
                  'inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br text-white mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110',
                  projectGradients[item._id] || 'from-purple-500 to-pink-500'
                )}
              >
                {projectIcons[item._id] || (
                  <HiOutlineUsers className="text-5xl" />
                )}
              </div>

              <h3 className="text-white text-2xl font-bold tracking-tight mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                {item.description}
              </p>
            </div>

            {/* Bottom section with button */}
            <div className="relative z-10 flex items-center justify-between mt-4">
              <span
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-medium bg-gradient-to-r transition-all duration-300 group-hover:gap-3 shadow-md',
                  projectGradients[item._id] || 'from-purple-500 to-pink-500'
                )}
              >
                Visit
                <FiExternalLink className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>

              <span className="text-gray-500 text-xs uppercase tracking-widest font-medium">
                {item._id === 'tikuncrm' && 'CRM'}
                {item._id === 'mindsurve' && 'Research'}
                {item._id === 'hispanoauto' && 'Marketing'}
              </span>
            </div>

            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
              }}
            />
          </div>
        </motion.a>
      ))}
    </div>
  )
}

export const Card = ({
  className,
  children,
}: {
  bgImage?: string
  className?: string
  children: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'text-white p-4 rounded-md hover:bg-custom-blue transition-colors duration-300 hover:shadow-lg cursor-pointer flex items-center justify-center bg-cover bg-center h-[300px] sm:h-[350px] md:h-[400px] lg:h-[370px]',
        className
      )}
    >
      <div>{children}</div>
    </div>
  )
}

export const CardTitle = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => {
  return (
    <h4
      className={cn('text-white text-3xl font-bold tracking-wide', className)}
    >
      {children}
    </h4>
  )
}

export const CardDescription = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => {
  return (
    <p
      className={cn(
        'text-white tracking-wide leading-relaxed text-sm line-clamp-3',
        className
      )}
    >
      {children}
    </p>
  )
}
