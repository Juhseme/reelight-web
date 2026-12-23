import { ArrowDown, ClipboardPaste, KeyRound, Search } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

const steps = [
  {
    number: '01',
    icon: ClipboardPaste,
    title: '导入来源',
    description: '粘贴分享链接；支持的来源以后可以直接按片名查询。',
  },
  {
    number: '02',
    icon: KeyRound,
    title: '确认解锁',
    description: '遇到积分解锁时，先展示资源与余额，再由你确认。',
  },
  {
    number: '03',
    icon: ArrowDown,
    title: '独立转存',
    description: '解锁结果和网盘转存分开记录，失败时不会自动重复扣分。',
  },
]

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [noticeVisible, setNoticeVisible] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (query.trim()) {
      setNoticeVisible(true)
    }
  }

  return (
    <div className="search-page page-enter">
      <section className="hero">
        <div className="hero__glow" />
        <p className="eyebrow">SHIYING · PERSONAL MEDIA</p>
        <h1>想看的，安静地收好。</h1>
        <p className="hero__lead">
          输入片名或粘贴分享链接，先核对内容，再决定是否解锁并转存到自己的 115 网盘。
        </p>
        <form className="search-box" onSubmit={submit}>
          <Search aria-hidden="true" size={22} strokeWidth={1.8} />
          <label className="sr-only" htmlFor="resource-query">影片名或分享链接</label>
          <input
            id="resource-query"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setNoticeVisible(false)
            }}
            placeholder="影片名，或粘贴一条分享链接"
            autoComplete="off"
          />
          <button type="submit" disabled={!query.trim()}>查找</button>
        </form>
        {noticeVisible && (
          <p className="inline-notice" role="status">
            页面骨架已经就绪，分享来源连接器尚未接入，目前还不会执行真实查询。
          </p>
        )}
      </section>

      <section className="flow-section" aria-labelledby="flow-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">清晰的三步</p>
            <h2 id="flow-title">每一步都由你确认</h2>
          </div>
          <span className="section-heading__note">积分解锁独立于转存</span>
        </div>
        <div className="step-grid">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article className="step-card" key={number}>
              <div className="step-card__top">
                <span className="step-card__icon"><Icon aria-hidden="true" size={20} /></span>
                <span className="step-card__number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
