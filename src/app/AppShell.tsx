import {
  CircleCheck,
  Clock3,
  History,
  ListTodo,
  Search,
  Settings,
  WifiOff,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSystemStatus } from '../api/system'

interface NavigationItem {
  to: string
  label: string
  icon: LucideIcon
}

const navigation: NavigationItem[] = [
  { to: '/search', label: '搜索', icon: Search },
  { to: '/tasks', label: '任务', icon: ListTodo },
  { to: '/history', label: '历史', icon: History },
  { to: '/settings', label: '设置', icon: Settings },
]

const pageMeta: Record<string, { title: string; eyebrow: string }> = {
  '/': { title: '找到想保存的内容', eyebrow: '搜索' },
  '/search': { title: '找到想保存的内容', eyebrow: '搜索' },
  '/tasks': { title: '后台任务', eyebrow: '任务' },
  '/history': { title: '操作记录', eyebrow: '历史' },
  '/settings': { title: '来源与系统', eyebrow: '设置' },
}

function ServiceBadge() {
  const statusQuery = useSystemStatus()
  const isUp = statusQuery.data?.status === 'up'
  const isDegraded = statusQuery.data?.status === 'degraded'

  let label = '正在检查'
  let tone = 'pending'
  let Icon = Clock3

  if (statusQuery.isError) {
    label = '服务未连接'
    tone = 'offline'
    Icon = WifiOff
  } else if (isUp) {
    label = '服务正常'
    tone = 'online'
    Icon = CircleCheck
  } else if (isDegraded) {
    label = '数据库异常'
    tone = 'warning'
    Icon = WifiOff
  }

  return (
    <div className={`service-badge service-badge--${tone}`} title="每 30 秒自动检查一次">
      <Icon aria-hidden="true" size={15} strokeWidth={2.2} />
      <span>{label}</span>
    </div>
  )
}

function Brand() {
  return (
    <div className="brand" aria-label="拾影">
      <span className="brand__mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="brand__copy">
        <strong>拾影</strong>
        <small>个人资源助手</small>
      </span>
    </div>
  )
}

export function AppShell() {
  const location = useLocation()
  const meta = pageMeta[location.pathname] ?? pageMeta['/search']

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <nav className="sidebar__nav" aria-label="主导航">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sidebar-link${isActive ? ' is-active' : ''}`}
            >
              <Icon aria-hidden="true" size={19} strokeWidth={2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__foot">
          <span>局域网独立版</span>
          <small>数据留在你的机器上</small>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="topbar__brand"><Brand /></div>
          <div className="topbar__title">
            <span>{meta.eyebrow}</span>
            <strong>{meta.title}</strong>
          </div>
          <ServiceBadge />
        </header>
        <main className="page">
          <Outlet />
        </main>
      </div>

      <nav className="bottom-nav" aria-label="移动端主导航">
        {navigation.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `bottom-link${isActive ? ' is-active' : ''}`}
          >
            <Icon aria-hidden="true" size={21} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
