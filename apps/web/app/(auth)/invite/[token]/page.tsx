'use client'

import { useParams } from 'next/navigation'
import { InviteAccept } from '@/components/auth/invite-accept'

export default function InvitePage() {
  const { token } = useParams<{ token: string }>()
  return <InviteAccept token={token} />
}
