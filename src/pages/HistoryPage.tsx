import { History } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'

export function HistoryPage() {
  return (
    <div className="page-enter">
      <EmptyState
        icon={History}
        title="还没有操作记录"
        description="签到奖励、积分解锁和转存结果会分别保留，方便以后核对每一次变化。"
      />
    </div>
  )
}
