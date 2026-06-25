import Link from 'next/link'
import {
  Boxes,
  Wallet,
  TriangleAlert,
  Warehouse,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
} from 'lucide-react'
import { StatCard } from '@/components/stat-card'
import { StockBadge } from '@/components/stock-badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  inventario,
  movimientos,
  estadoStock,
  formatCLP,
} from '@/lib/data'

export default function PanelPage() {
  const valorTotal = inventario.reduce(
    (acc, i) => acc + i.stock * i.precioUnitario,
    0,
  )
  const alertas = inventario.filter((i) => estadoStock(i) !== 'normal')
  const bodegas = new Set(inventario.map((i) => i.bodega)).size

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="SKUs registrados"
          value={String(inventario.length)}
          hint="Equipos y repuestos activos"
          icon={Boxes}
          tone="primary"
        />
        <StatCard
          label="Valor del inventario"
          value={formatCLP(valorTotal)}
          hint="Valorización a costo unitario"
          icon={Wallet}
        />
        <StatCard
          label="Ítems bajo mínimo"
          value={String(alertas.length)}
          hint="Requieren reposición"
          icon={TriangleAlert}
          tone="destructive"
        />
        <StatCard
          label="Bodegas activas"
          value={String(bodegas)}
          hint="Calama · Chuquicamata · El Teniente"
          icon={Warehouse}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Alerts */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <CardTitle className="flex items-center gap-2">
                <TriangleAlert className="size-4 text-destructive" />
                Alertas de stock bajo
              </CardTitle>
              <CardDescription>
                Repuestos críticos por debajo del stock mínimo definido
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/inventario" />}
            >
              Ver inventario
              <ArrowRight data-icon="inline-end" />
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {alertas.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-md px-2 py-2.5 hover:bg-accent/50"
              >
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="truncate text-sm font-medium">{item.nombre}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.sku} · {item.bodega}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium tabular-nums">
                    {item.stock} / {item.stockMinimo}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    actual / mínimo
                  </p>
                </div>
                <StockBadge estado={estadoStock(item)} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent movements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRightLeft className="size-4 text-muted-foreground" />
              Movimientos recientes
            </CardTitle>
            <CardDescription>Últimas transacciones de bodega</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col">
            {movimientos.slice(0, 6).map((m, idx) => {
              const isOut = m.tipo === 'Salida'
              const isIn = m.tipo === 'Entrada'
              return (
                <div key={m.sku + idx}>
                  {idx > 0 && <Separator />}
                  <div className="flex items-center gap-3 py-2.5">
                    <div
                      className={
                        isOut
                          ? 'flex size-8 items-center justify-center rounded-md bg-destructive/15 text-destructive'
                          : isIn
                            ? 'flex size-8 items-center justify-center rounded-md bg-primary/15 text-primary'
                            : 'flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground'
                      }
                    >
                      {isOut ? (
                        <TrendingDown className="size-4" />
                      ) : isIn ? (
                        <TrendingUp className="size-4" />
                      ) : (
                        <ArrowRightLeft className="size-4" />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="truncate text-sm font-medium">
                        {m.descripcion}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {m.tipo} · {Math.abs(m.cantidad)} un · {m.responsable}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
