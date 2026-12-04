import { useEffect, useRef, useState } from 'react'
import { MENU_CATEGORIES } from '@/data/menu'
import { CloseIcon } from '@/components/icons'
import { changedPrice } from '@/lib/priceChange'
import { MAX_PRICE } from '@/lib/menu/convert'
import { saveMenuItems, useMenu } from '@/store/menu'

// 値段をまとめて変える（原材料が高くなったときの値上げなど）。
// 対象（すべて／ジャンル）と変え方（円・%）を選んで「当てはめる」→ 新しい値段を確かめ、1 品ずつ直してから保存する。
const ALL = 'すべて'

export function PriceBulkEditor({ onClose }: { onClose: () => void }) {
  const menu = useMenu()
  const [target, setTarget] = useState(ALL)
  const [mode, setMode] = useState<'yen' | 'percent'>('yen')
  const [amount, setAmount] = useState('')
  // 商品 id → 新しい値段（入力中の文字）
  const [next, setNext] = useState<Record<string, string>>(() =>
    Object.fromEntries(menu.map((m) => [m.id, String(m.price)])),
  )
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const apply = () => {
    const n = Number(amount)
    if (!amount.trim() || !Number.isFinite(n)) {
      setError('変える量を数字で入れてください（下げるときは -10 のように）')
      return
    }
    setError(null)
    setNext((cur) => {
      const out = { ...cur }
      for (const m of menu) {
        if (target === ALL || m.category === target) {
          out[m.id] = String(changedPrice(m.price, { mode, amount: n }))
        }
      }
      return out
    })
  }

  const valid = (v: string) => /^\d+$/.test(v.trim()) && Number(v) <= MAX_PRICE
  const changed = menu.filter((m) => valid(next[m.id] ?? '') && Number(next[m.id]) !== m.price)
  const invalid = menu.some((m) => !valid(next[m.id] ?? ''))

  const save = async () => {
    if (invalid) {
      setError(`値段は 0〜${MAX_PRICE.toLocaleString()} 円の整数で入れてください`)
      return
    }
    setBusy(true)
    setError(null)
    try {
      await saveMenuItems(changed.map((m) => ({ ...m, price: Number(next[m.id]) })))
      onClose()
    } catch (e) {
      console.warn(e)
      setError('保存できませんでした。通信状態と、スタッフとしてログインしているかを確かめてください。')
    } finally {
      setBusy(false)
    }
  }

  const field = 'h-11 rounded-xl border border-ink-line bg-white px-3 text-base'

  return (
    <div className="fixed inset-0 z-40 flex animate-fade-in items-end justify-center bg-black/45 sm:items-center" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="値段をまとめて変える"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-lg animate-sheet-up flex-col overflow-hidden rounded-t-3xl bg-white shadow-sheet outline-none sm:rounded-3xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-ink-line px-5 py-3">
          <h2 className="text-lg font-bold">値段をまとめて変える</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cream"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="shrink-0 space-y-2 border-b border-ink-line px-5 py-3">
          <p className="text-xs text-ink-sub">
            原材料が高くなったときなどに。対象と変える量を選んで「当てはめる」を押し、下の新しい値段を確かめてから保存します。
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <select id="bulk-target" aria-label="対象" value={target} onChange={(e) => setTarget(e.target.value)} className={field}>
              {[ALL, ...MENU_CATEGORIES].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <span className="text-sm">を</span>
            <input
              id="bulk-amount"
              aria-label="変える量"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="20"
              className={`${field} w-20 tabular-nums`}
            />
            <select id="bulk-mode" aria-label="単位" value={mode} onChange={(e) => setMode(e.target.value as 'yen' | 'percent')} className={field}>
              <option value="yen">円</option>
              <option value="percent">%</option>
            </select>
            <button type="button" onClick={apply} className="h-11 rounded-full bg-ink px-4 text-sm font-bold text-white">
              当てはめる
            </button>
          </div>
          <p className="text-xs text-ink-sub">下げるときは -10 のように入れます。% のときは 10 円単位に切り上げます。</p>
        </div>

        <ul className="flex-1 divide-y divide-ink-line overflow-y-auto px-5">
          {menu.map((m) => {
            const v = next[m.id] ?? ''
            const diff = valid(v) ? Number(v) - m.price : 0
            return (
              <li key={m.id} className="flex items-center gap-2 py-2">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{m.name}</span>
                  <span className="text-xs text-ink-sub">{m.category}</span>
                </span>
                <span className="w-14 text-right text-sm tabular-nums text-ink-sub">¥{m.price.toLocaleString()}</span>
                <span aria-hidden="true" className="text-ink-faint">→</span>
                <input
                  aria-label={`${m.name}の新しい値段`}
                  inputMode="numeric"
                  value={v}
                  onChange={(e) => setNext((cur) => ({ ...cur, [m.id]: e.target.value }))}
                  className={`h-10 w-20 rounded-lg border px-2 text-right text-sm font-bold tabular-nums ${
                    !valid(v) ? 'border-danger' : diff !== 0 ? 'border-brand bg-brand-soft' : 'border-ink-line'
                  }`}
                />
                <span className={`w-12 text-right text-xs tabular-nums ${diff > 0 ? 'text-danger' : 'text-ink-sub'}`}>
                  {diff !== 0 ? `${diff > 0 ? '+' : ''}${diff}` : ''}
                </span>
              </li>
            )
          })}
        </ul>

        <div className="pb-safe shrink-0 border-t border-ink-line px-5 pt-3">
          {error && (
            <p role="alert" className="mb-2 rounded-xl bg-danger/10 px-3 py-2 text-sm font-bold text-danger">
              {error}
            </p>
          )}
          <button
            type="button"
            disabled={busy || changed.length === 0}
            onClick={() => void save()}
            className="h-12 w-full rounded-full bg-brand text-base font-bold text-white disabled:opacity-50"
          >
            {busy ? '保存中…' : changed.length === 0 ? '変わった値段はありません' : `${changed.length}品の値段を保存`}
          </button>
        </div>
      </div>
    </div>
  )
}
