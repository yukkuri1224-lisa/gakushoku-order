// 値段をまとめて変える計算（原材料が高くなったときの値上げなど。副作用なし）。
// 円で足す・引くときはそのまま、% のときは 10 円単位に切り上げる。0 円より下にはしない。
export type PriceChange = { mode: 'yen' | 'percent'; amount: number }

export function changedPrice(price: number, change: PriceChange): number {
  const next =
    change.mode === 'yen'
      ? price + change.amount
      : Math.ceil((price * (100 + change.amount)) / 100 / 10) * 10
  return Math.max(0, Math.round(next))
}
