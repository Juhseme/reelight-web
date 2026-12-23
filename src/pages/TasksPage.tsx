import { ListTodo, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'

export function TasksPage() {
  return (
    <div className="page-enter">
      <EmptyState
        icon={ListTodo}
        title="还没有后台任务"
        description="导入并确认转存后，进度、部分成功和需要核对的操作会显示在这里。"
        action={<Link className="button-link" to="/search"><Plus size={17} /> 去查找内容</Link>}
      />
    </div>
  )
}
