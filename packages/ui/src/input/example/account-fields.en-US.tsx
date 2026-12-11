import { useState } from 'react'

export default function AccountFields() {
  const [value, setValue] = useState<string | null>('')
  return <>
    <MpInput aria-label="Name" value={value} onChange={setValue} clearable placeholder="Name" />
    <MpInputPassword aria-label="Password" />
  </>
}
