import { describe, expect, it } from 'vitest'
import { changedPrice } from './priceChange'

describe('値段をまとめて変える', () => {
  it('円で足す・引く（0 円より下にはしない）', () => {
    expect(changedPrice(480, { mode: 'yen', amount: 20 })).toBe(500)
    expect(changedPrice(80, { mode: 'yen', amount: -100 })).toBe(0)
  })

  it('% で変えるときは 10 円単位に切り上げる', () => {
    expect(changedPrice(480, { mode: 'percent', amount: 5 })).toBe(510) // 504 → 510
    expect(changedPrice(500, { mode: 'percent', amount: 10 })).toBe(550)
    expect(changedPrice(270, { mode: 'percent', amount: 0 })).toBe(270)
  })
})
