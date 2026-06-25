import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { estadoConfig, type EstadoStock } from '@/lib/data'

export function StockBadge({ estado }: { estado: EstadoStock }) {
  const { label, tone } = estadoConfig[estado]
  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1.5 font-medium',
        tone === 'destructive' &&
          'border-destructive/30 bg-destructive/10 text-destructive',
        tone === 'warning' &&
          'border-primary/30 bg-primary/10 text-primary',
        tone === 'ok' &&
          'border-border bg-muted text-muted-foreground',
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          tone === 'destructive' && 'bg-destructive',
          tone === 'warning' && 'bg-primary',
          tone === 'ok' && 'bg-muted-foreground',
        )}
      />
      {label}
    </Badge>
  )
}
