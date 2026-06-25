import { Pickaxe } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Brand({
  className,
  showText = true,
  subtitle = true,
}: {
  className?: string
  showText?: boolean
  subtitle?: boolean
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Pickaxe className="size-5" />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight">
            Maestranzas Unidos
          </span>
          {subtitle && (
            <span className="text-xs text-muted-foreground">
              SIGI · Gestión de Inventario
            </span>
          )}
        </div>
      )}
    </div>
  )
}
