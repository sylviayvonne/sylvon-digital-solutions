import { Asterisk } from 'lucide-react'
import { services } from '../lib/content'

const items = [...services.map((service) => service.title), 'Custom software solutions']
const loop = [...items, ...items]

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-line bg-surface py-3.5"
    >
      <div className="animate-marquee flex w-max items-center">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-6 pl-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
          >
            {item}
            <Asterisk className="size-3.5 shrink-0 text-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
