'use client'

import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Download,
  FileSpreadsheet,
  FileText,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  Wallet,
} from 'lucide-react'
import { toast } from 'sonner'
import { StatCard } from '@/components/stat-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  inventario,
  movimientos,
  formatCLP,
  type Categoria,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const periodos = [
  'Últimos 7 días',
  'Últimos 30 días',
  'Trimestre actual',
  'Año 2026',
]

const chartConfig = {
  valor: {
    label: 'Valorización',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig

function exportarCSV() {
  const headers = [
    'Fecha',
    'SKU',
    'Descripción',
    'Tipo',
    'Cantidad',
    'Bodega',
    'Responsable',
    'Valor CLP',
  ]
  const rows = movimientos.map((m) => [
    m.fecha,
    m.sku,
    `"${m.descripcion}"`,
    m.tipo,
    m.cantidad,
    `"${m.bodega}"`,
    m.responsable,
    m.valor,
  ])
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'reporte-movimientos-maestranzas-unidos.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export function ReportesView() {
  const [periodo, setPeriodo] = useState(periodos[1])

  const valorPorCategoria = useMemo(() => {
    const map = new Map<Categoria, number>()
    for (const item of inventario) {
      map.set(
        item.categoria,
        (map.get(item.categoria) ?? 0) + item.stock * item.precioUnitario,
      )
    }
    return Array.from(map.entries())
      .map(([categoria, valor]) => ({ categoria, valor }))
      .sort((a, b) => b.valor - a.valor)
  }, [])

  const totalEntradas = movimientos
    .filter((m) => m.tipo === 'Entrada')
    .reduce((a, m) => a + m.valor, 0)
  const totalSalidas = movimientos
    .filter((m) => m.tipo === 'Salida')
    .reduce((a, m) => a + m.valor, 0)
  const ajustes = movimientos.filter((m) => m.tipo === 'Ajuste').length

  function handleExport(formato: string) {
    if (formato === 'CSV') {
      exportarCSV()
    }
    toast.success(`Reporte exportado (${formato})`, {
      description: `Período: ${periodo}. ${movimientos.length} movimientos incluidos.`,
    })
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      {/* Header / actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Select value={periodo} onValueChange={(v) => setPeriodo(v as string)}>
            <SelectTrigger className="h-9 w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periodos.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9" onClick={exportarCSV}>
            <Download data-icon="inline-start" />
            Exportar
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button size="sm" className="h-9" />}
            >
              <Download data-icon="inline-start" />
              Generar reporte
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Formato de exportación</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleExport('CSV')}>
                  <FileSpreadsheet className="size-4" />
                  Exportar a CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport('Excel')}>
                  <FileSpreadsheet className="size-4" />
                  Exportar a Excel
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport('PDF')}>
                  <FileText className="size-4" />
                  Exportar a PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Entradas del período"
          value={formatCLP(totalEntradas)}
          hint="Compras y reposiciones"
          icon={TrendingUp}
          tone="primary"
        />
        <StatCard
          label="Salidas del período"
          value={formatCLP(totalSalidas)}
          hint="Consumo a faena"
          icon={TrendingDown}
          tone="destructive"
        />
        <StatCard
          label="Ajustes de inventario"
          value={String(ajustes)}
          hint="Mermas y correcciones"
          icon={ArrowRightLeft}
        />
        <StatCard
          label="Movimientos totales"
          value={String(movimientos.length)}
          hint="Transacciones registradas"
          icon={Wallet}
        />
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Valorización por categoría</CardTitle>
          <CardDescription>
            Valor del inventario actual agrupado por familia de repuestos (CLP)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-72 w-full">
            <BarChart
              accessibilityLayer
              data={valorPorCategoria}
              margin={{ left: 12, right: 12, top: 8 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="categoria"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={0}
                tick={{ fontSize: 11 }}
                tickFormatter={(v: string) =>
                  v.length > 10 ? v.slice(0, 9) + '…' : v
                }
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={64}
                tick={{ fontSize: 11 }}
                tickFormatter={(v: number) =>
                  `$${(v / 1_000_000).toFixed(0)}M`
                }
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => formatCLP(Number(value))}
                  />
                }
              />
              <Bar dataKey="valor" fill="var(--chart-1)" radius={6} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Movements table */}
      <Card className="overflow-hidden p-0">
        <CardHeader className="p-5">
          <CardTitle>Detalle de movimientos</CardTitle>
          <CardDescription>
            Registro de entradas, salidas y ajustes por bodega
          </CardDescription>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead className="text-right">Cant.</TableHead>
              <TableHead>Responsable</TableHead>
              <TableHead className="text-right">Valor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {movimientos.map((m, idx) => (
              <TableRow key={m.sku + idx}>
                <TableCell className="whitespace-nowrap text-muted-foreground tabular-nums">
                  {m.fecha}
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {m.sku}
                </TableCell>
                <TableCell className="max-w-xs font-medium">
                  {m.descripcion}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      'font-medium',
                      m.tipo === 'Entrada' &&
                        'border-primary/30 bg-primary/10 text-primary',
                      m.tipo === 'Salida' &&
                        'border-destructive/30 bg-destructive/10 text-destructive',
                      m.tipo === 'Ajuste' && 'text-muted-foreground',
                    )}
                  >
                    {m.tipo}
                  </Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {m.cantidad}
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {m.responsable}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCLP(m.valor)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
