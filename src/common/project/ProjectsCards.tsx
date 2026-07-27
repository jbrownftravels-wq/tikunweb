import { HoverEffect } from '../../components/ui/card-hover-effect'

interface ProjectCardProps {
  isHome: boolean
}

const projectsData = [
  {
    _id: 'tikuncrm',
    title: 'TikunCRM',
    description:
      'A comprehensive CRM platform designed to streamline customer relationship management, automate sales pipelines, and drive business growth with intelligent workflow automation.',
    Link: 'https://tikuncrm.com',
    url: 'https://tikuncrm.com',
    thumbnail: '',
    images: [],
  },
  {
    _id: 'mindsurve',
    title: 'Mindsurve',
    description:
      'An advanced survey and research platform that empowers organizations to gather actionable insights, conduct market research, and make data-driven decisions with ease.',
    Link: 'https://mindsurve.com',
    url: 'https://mindsurve.com',
    thumbnail: '',
    images: [],
  },
  {
    _id: 'hispanoauto',
    title: 'HispanoAuto',
    description:
      'Spanish-first marketing and qualified lead generation platform for U.S. auto dealers—built from your brief, matched to your inventory, targeting Hispanic automotive audiences.',
    Link: 'https://hispanoauto.com',
    url: 'https://hispanoauto.com',
    thumbnail: '',
    images: [],
  },
]

export function ProjectCards({ isHome = false }: ProjectCardProps) {
  const items = isHome ? projectsData.slice(0, 3) : projectsData

  return (
    <div className="mx-auto px-3">
      <HoverEffect items={items} />
    </div>
  )
}
