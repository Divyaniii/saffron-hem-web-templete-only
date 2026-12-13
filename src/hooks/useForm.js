import { useState } from 'react'

export async function send(endpoint, data) {
  if (!endpoint) return { state: 'offline' }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) return { state: 'failed' }
    const body = await res.json().catch(() => ({}))
    return { state: 'sent', body }
  } catch {
    return { state: 'failed' }
  }
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

export function useForm(initial, validate, endpoint) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
    setResult(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (result?.state === 'sending') return
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      e.target.elements[first]?.focus()
      return
    }
    setResult({ state: 'sending' })
    const outcome = await send(endpoint, values)
    setResult({ ...outcome, data: values })
    if (outcome.state === 'sent') setValues(initial)
  }

  return { values, errors, result, change, submit }
}
