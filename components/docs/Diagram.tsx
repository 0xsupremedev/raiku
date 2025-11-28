'use client'

import { memo } from 'react'
import {
  ChevronRight,
  LucideIcon,
  Activity,
  BarChart3,
  Calendar,
  CheckCircle,
  DollarSign,
  FileText,
  Layers,
  Lock,
  Package,
  Play,
  Radio,
  Server,
  Shield,
  Zap,
  Flame,
  Clock,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  activity: Activity,
  barChart: BarChart3,
  calendar: Calendar,
  check: CheckCircle,
  dollar: DollarSign,
  fileText: FileText,
  layers: Layers,
  lock: Lock,
  package: Package,
  play: Play,
  radio: Radio,
  server: Server,
  shield: Shield,
  zap: Zap,
  flame: Flame,
  clock: Clock,
}

type IconName = keyof typeof iconMap

interface DiagramStep {
  icon: IconName
  label: string
  color: string
}

interface DiagramProps {
  steps: DiagramStep[]
  title?: string
}

function Diagram({ steps, title }: DiagramProps) {
  return (
    <div className="glass rounded-xl p-6">
      {title && <h3 className="text-xl font-bold text-white mb-6">{title}</h3>}
      <div className="flex items-center justify-between flex-wrap gap-4">
        {steps.map((step, idx) => {
          const IconComponent = iconMap[step.icon] ?? Activity
          return (
            <div key={`${step.label}-${idx}`} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-16 h-16 ${step.color} rounded-lg flex items-center justify-center mb-2 border-2`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <span className="text-white text-sm font-medium text-center max-w-[120px]">
                  {step.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <ChevronRight className="w-6 h-6 text-neon-cyan mx-2" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default memo(Diagram)

