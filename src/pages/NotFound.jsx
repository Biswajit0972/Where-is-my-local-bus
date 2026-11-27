import { MapPinOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState'

export default function NotFound() {
  return (
    <div className="h-dvh-screen grid place-items-center">
      <EmptyState
        icon={MapPinOff}
        title="This stop doesn’t exist"
        message="The page you’re looking for isn’t here."
        action={<Link to="/" className="flex h-12 items-center justify-center rounded-xl bg-brand-700 font-bold text-white">Go home</Link>}
      />
    </div>
  )
}
