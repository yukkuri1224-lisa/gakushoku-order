import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AppHeader } from '@/components/AppHeader'

// 利用規約とプライバシーポリシー。ログインしていなくても読める。
// ▼学校・食堂で内容を確かめ、必要なら直してから使うこと（法律の専門家の確認を受けたものではない）。
const UPDATED = '2026年12月4日'

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-dvh pb-12">
      <AppHeader title={title} back="/" />
      <main className="mx-auto max-w-md px-5 pt-6 text-[15px] leading-relaxed">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-[13px] text-ink-sub">制定・最終更新：{UPDATED}</p>
        <div className="mt-6 space-y-6">{children}</div>
        <LegalLinks className="mt-10" />
      </main>
    </div>
  )
}

function Article({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-base font-bold">{title}</h2>
      <div className="mt-1.5 space-y-1.5 text-ink-sub">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

/** 利用規約・プライバシーポリシーへのリンク（入口・最初の画面・各ページの下） */
export function LegalLinks({ className = '' }: { className?: string }) {
  return (
    <p className={`flex justify-center gap-4 text-xs text-ink-sub ${className}`}>
      <Link to="/terms" className="inline-flex h-9 items-center underline underline-offset-4">
        利用規約
      </Link>
      <Link to="/privacy" className="inline-flex h-9 items-center underline underline-offset-4">
        プライバシーポリシー
      </Link>
    </p>
  )
}

export function TermsPage() {
  return (
    <LegalLayout title="利用規約">
      <p>
        この利用規約（以下「本規約」）は、LiSA校食堂のモバイルオーダー「mealgo（ミールゴー）」（以下「本サービス」）の利用について定めるものです。本サービスを利用した方は、本規約に同意したものとみなします。
      </p>
      <Article title="第1条（利用できる人）">
        <p>本サービスは、LiSA校の生徒・教職員と、食堂のスタッフが利用できます。生徒・教職員は、学校から配られた Google アカウントでログインして利用します。</p>
      </Article>
      <Article title="第2条（アカウントの管理）">
        <p>ログインに使うアカウントやパスワードは、自分で責任をもって管理してください。ほかの人に使わせたり、ほかの人のアカウントを使ったりしてはいけません。</p>
      </Article>
      <Article title="第3条（注文と支払い）">
        <List
          items={[
            '注文は、PayPay での支払いが終わり、本サービスに注文番号が表示されたときに成立します。支払っただけで注文番号が表示されていない場合は、本サービスを開き直してください。',
            '注文が成立したあとのキャンセル・変更・返金は、原則としてできません。食堂の都合で用意できなかった場合は、食堂の窓口で対応します。',
            '価格は税込みです。お持ち帰りの料理には容器代が含まれます。',
            '受け取り時間を予約した場合でも、混み具合によって前後することがあります。',
          ]}
        />
      </Article>
      <Article title="第4条（受け取り）">
        <p>できあがったら、食堂のカウンターで注文番号を伝えて受け取ってください。その日のうちに受け取らなかった料理は、処分することがあります。</p>
      </Article>
      <Article title="第5条（禁止すること）">
        <List
          items={[
            '支払いをせずに注文を成立させようとすること、いたずらの注文をすること',
            '本サービスや食堂の運営をさまたげること、仕組みに不正にアクセスすること',
            'ほかの利用者や食堂のスタッフに迷惑をかけること',
            '法令や校則に反すること',
          ]}
        />
        <p>これらに当たると判断した場合、利用を止めることがあります。</p>
      </Article>
      <Article title="第6条（サービスの変更・停止）">
        <p>メニュー・価格・営業時間・本サービスの内容は、予告なく変わることがあります。点検や通信の不具合などで、本サービスを一時的に止めることがあります。</p>
      </Article>
      <Article title="第7条（責任の範囲）">
        <p>通信の不具合や、利用者の端末・通信環境によって生じた損害について、故意または重大な過失がある場合を除き、責任を負いません。アレルギーなどについては、注文の前に食堂の窓口で確かめてください。</p>
      </Article>
      <Article title="第8条（規約の変更）">
        <p>本規約は、必要に応じて変更することがあります。変更後の規約は、本サービスに表示したときから効力をもちます。</p>
      </Article>
      <Article title="お問い合わせ">
        <p>本サービスについてのお問い合わせは、LiSA校食堂の窓口、または学校の担当の先生までお願いします。</p>
      </Article>
    </LegalLayout>
  )
}

export function PrivacyPage() {
  return (
    <LegalLayout title="プライバシーポリシー">
      <p>
        mealgo（ミールゴー、以下「本サービス」）は、利用者の個人情報を、次のとおり大切に取り扱います。
      </p>
      <Article title="1. 集める情報">
        <List
          items={[
            'ログインに使う学校の Google アカウントのメールアドレスと、アカウントを見分けるための番号（UID）',
            '注文の内容（料理・数量・選んだもの・金額・店内かお持ち帰りか・受け取り時間・先生の注文かどうか）と、注文した日時',
            '通知をオンにした場合の、通知を届けるための端末の宛先',
            'この端末でした注文やカートの中身など、端末（ブラウザ）の中だけに残す記録',
          ]}
        />
        <p>支払いは PayPay で行います。PayPay のアカウントやカードの情報を、本サービスが受け取ることはありません。</p>
      </Article>
      <Article title="2. 使い道">
        <List
          items={[
            '注文を受け、料理を用意し、注文番号や「できあがり」をお知らせするため',
            '本人の確認と、不正な注文を防ぐため',
            '食堂の運営の改善（混む時間・人気のメニュー・売上の集計など）のため。集計は個人が分からない形で行います',
          ]}
        />
      </Article>
      <Article title="3. 見られる人">
        <p>注文の内容は、食堂のスタッフが料理を用意するために見ます。メールアドレスは、本人の確認と問い合わせへの対応のためだけに使い、ほかの利用者に見えることはありません。</p>
      </Article>
      <Article title="4. ほかに渡すこと">
        <p>法令にもとづく場合を除き、本人の同意なく第三者に渡しません。ただし、本サービスを動かすために、次のサービスにデータの保存や処理を任せています。</p>
        <List
          items={[
            'Google Firebase（ログイン・注文の保存・通知）',
            'Vercel（本サービスの公開）',
            'PayPay（支払い）',
          ]}
        />
      </Article>
      <Article title="5. 守るための取り組み">
        <p>データベースは、ログインした本人と食堂のスタッフだけが必要な情報を読み書きできるように設定しています。通知の宛先は、本人と通知を送る仕組みのほかは読めません。</p>
      </Article>
      <Article title="6. 保存する期間">
        <p>注文の記録は、食堂の運営と売上の確認に必要な間、保存します。不要になった記録は、順に削除します。</p>
      </Article>
      <Article title="7. 通知をやめるには">
        <p>スマホやブラウザの設定から、本サービスの通知をオフにできます。</p>
      </Article>
      <Article title="8. 見直し">
        <p>このポリシーは、必要に応じて見直します。変更したときは、本サービスに表示します。</p>
      </Article>
      <Article title="お問い合わせ">
        <p>個人情報の取り扱いについてのお問い合わせは、LiSA校食堂の窓口、または学校の担当の先生までお願いします。</p>
      </Article>
    </LegalLayout>
  )
}
