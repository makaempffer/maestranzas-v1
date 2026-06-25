import {
  LayoutDashboard,
  Boxes,
  FileBarChart,
  Users,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { label: 'Panel', href: '/panel', icon: LayoutDashboard },
  { label: 'Inventario', href: '/inventario', icon: Boxes },
  { label: 'Reportes', href: '/reportes', icon: FileBarChart },
  { label: 'Usuarios', href: '/usuarios', icon: Users },
]
