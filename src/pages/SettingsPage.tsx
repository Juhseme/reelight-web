import { CheckCircle2, CircleAlert, Database, RefreshCw, Server, WifiOff } from 'lucide-react'
import { useSystemStatus } from '../api/system'

function formatTime(value: string | undefined) {
  if (!value) return '尚未取得'
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date(value))
}

export function SettingsPage() {
  const statusQuery = useSystemStatus()
  const data = statusQuery.data
  const connected = Boolean(data)
  const serviceOk = data?.status === 'up'
  const databaseOk = data?.database === 'up'

  return (
    <div className="settings-layout page-enter">
      <section className="panel status-panel">
        <div className="panel__heading">
          <div>
            <p className="eyebrow">运行状态</p>
            <h2>系统连接</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={() => void statusQuery.refetch()}
            aria-label="刷新系统状态"
            disabled={statusQuery.isFetching}
          >
            <RefreshCw className={statusQuery.isFetching ? 'spin' : ''} size={18} />
          </button>
        </div>

        <div className="status-list">
          <div className="status-row">
            <span className={`status-row__icon${serviceOk ? ' is-ok' : ''}`}>
              {connected ? <Server size={19} /> : <WifiOff size={19} />}
            </span>
            <div>
              <strong>后端服务</strong>
              <small>{connected ? `版本 ${data?.version}` : '无法连接接口，请确认服务已经启动'}</small>
            </div>
            <span className={`status-label${serviceOk ? ' is-ok' : ' is-bad'}`}>
              {serviceOk ? <CheckCircle2 size={15} /> : <CircleAlert size={15} />}
              {serviceOk ? '正常' : connected ? '异常' : '未连接'}
            </span>
          </div>
          <div className="status-row">
            <span className={`status-row__icon${databaseOk ? ' is-ok' : ''}`}>
              <Database size={19} />
            </span>
            <div>
              <strong>MySQL 数据库</strong>
              <small>只保存配置、任务和业务记录</small>
            </div>
            <span className={`status-label${databaseOk ? ' is-ok' : ' is-bad'}`}>
              {databaseOk ? <CheckCircle2 size={15} /> : <CircleAlert size={15} />}
              {databaseOk ? '正常' : connected ? '不可用' : '未知'}
            </span>
          </div>
        </div>

        <p className="status-panel__checked">最近检查：{formatTime(data?.checkedAt)}</p>
      </section>

      <section className="panel quiet-panel">
        <p className="eyebrow">接下来</p>
        <h2>连接你的来源与网盘</h2>
        <p>管理员登录、凭据保管和连接器配置会在这里接入。当前骨架不包含任何真实账号或访问令牌。</p>
        <div className="planned-list" aria-label="计划中的设置">
          <span>分享来源</span>
          <span>115 目标</span>
          <span>定时计划</span>
          <span>安全与备份</span>
        </div>
      </section>
    </div>
  )
}
