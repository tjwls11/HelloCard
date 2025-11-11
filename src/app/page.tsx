'use client'

import { useEffect, useState, useMemo } from 'react'
import { readAll, setGreeting } from '@/lib/hello'

export default function Home() {
  const [sid, setSid] = useState('')
  const [sname, setSname] = useState('')
  const [greet, setGreet] = useState('')
  const [me, setMe] = useState('')
  const [input, setInput] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  async function load() {
    try {
      const r = await readAll()
      setSid(r.sid)
      setSname(r.sname)
      setGreet(r.greet)
      setMe(r.addr)
      setMsg('')
    } catch (e: any) {
      setMsg(e?.message || '지갑 연결이 필요합니다')
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function onUpdate() {
    setLoading(true)
    setMsg('')
    try {
      const h = await setGreeting(input || 'Hello')
      await load()
      setMsg(`트랜잭션 완료: ${h}`)
      setInput('')
    } catch (e: any) {
      setMsg(e?.message || '실패')
    } finally {
      setLoading(false)
    }
  }

  const connected = useMemo(() => !!me, [me])

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-semibold tracking-tight">HelloCard</h1>
          <div className="text-sm text-gray-600">
            학번 <span className="font-mono">{sid || '-'}</span> · 이름{' '}
            <span className="font-mono">{sname || '-'}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8 space-y-8">
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="text-xs uppercase tracking-wide text-gray-500">
                내 주소
              </div>
              <div className="font-mono text-sm break-all">
                {me || '미연결'}
              </div>
            </div>
            <button
              onClick={load}
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
            >
              {connected ? '새로고침' : '지갑 연결'}
            </button>
          </div>
        </section>

        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wide text-gray-500">
              현재 인사
            </div>
            <div className="mt-2 text-2xl font-semibold">{greet || '-'}</div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wide text-gray-500">
              상태
            </div>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span
                className={`h-2 w-2 rounded-full ${
                  connected ? 'bg-emerald-500' : 'bg-gray-300'
                }`}
              />
              {connected ? '지갑 연결됨' : '지갑 미연결'}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <label className="block text-sm text-gray-700">새 인사말</label>
          <div className="mt-2 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900/20"
              placeholder="예) 안녕하세요!"
            />
            <button
              onClick={onUpdate}
              disabled={loading}
              className="whitespace-nowrap rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black disabled:opacity-50"
            >
              {loading ? '업데이트 중…' : '업데이트'}
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            트랜잭션 확인 후 자동으로 최신 상태를 불러옵니다.
          </p>
        </section>

        {msg && (
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm break-all">
            {msg}
          </div>
        )}
      </main>
    </div>
  )
}
