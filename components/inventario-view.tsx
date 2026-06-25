'use client'

import { useMemo, useState } from 'react'
import {
  Search,
  LayoutGrid,
  List,
  TriangleAlert,
  PackageX,
  Plus,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { StockBadge } from '@/components/stock-badge'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import {
  inventario,
  estadoStock,
  formatCLP,
  type Categoria,
} from '@/lib/data'

const categorias: ('Todas' | Categoria)[] = [
  'Todas',
  'Perforación',
  'Carguío',
  'Transporte',
  'Hidráulica',
  'Neumática',
  'Eléctrico',
  'Lubricación',
  'Filtros',
  'Correas y Cadenas',
]

export function InventarioView() {
  const [query, setQuery] = useState('')
  const [categoria, setCategoria] = useState<string>('Todas')
  const [soloAlertas, setSoloAlertas] = useState(false)
  const [vista, setVista] = useState<'grid' | 'tabla'>('grid')

  const alertCount = inventario.filter((i) => estadoStock(i) !== 'normal').length

  const resultados = useMemo(() => {
    const q = query.trim().toLowerCase()
    return inventario.filter((item) => {
      const matchQuery =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.marca.toLowerCase().includes(q)
      const matchCat = categoria === 'Todas' || item.categoria === categoria
      const matchAlert = !soloAlertas || estadoStock(item) !== 'normal'
      return matchQuery && matchCat && matchAlert
    })
  }, [query, categoria, soloAlertas])

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-5">
      {/* Alert banner */}
      {alertCount > 0 && (
        <Alert className="border-primary/30 bg-primary/5 [&>svg]:text-primary">
          <TriangleAlert />
          <AlertTitle>
            {alertCount} repuestos requieren reposición
          </AlertTitle>
          <AlertDescription>
            Hay ítems en estado crítico o bajo el stock mínimo. Filtra por
            “Bajo mínimo” para revisarlos y generar órdenes de compra.
          </AlertDescription>
        </Alert>
      )}

      {/* Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <InputGroup className="h-9 sm:max-w-xs">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Buscar por nombre, SKU o marca…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <InputGroupAddon align="inline-end">
                <button
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </InputGroupAddon>
            )}
          </InputGroup>

          <Select value={categoria} onValueChange={(v) => setCategoria(v as string)}>
            <SelectTrigger className="h-9 w-full sm:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categorias.map((c) => (
                <SelectItem key={c} value={c}>
                  {c === 'Todas' ? 'Todas las categorías' : c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant={soloAlertas ? 'default' : 'outline'}
            size="sm"
            className="h-9"
            onClick={() => setSoloAlertas((v) => !v)}
          >
            <TriangleAlert data-icon="inline-start" />
            Bajo mínimo
            <Badge
              variant="secondary"
              className="ml-1 h-5 px-1.5 tabular-nums"
            >
              {alertCount}
            </Badge>
          </Button>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div className="flex items-center rounded-md border border-border p-0.5">
            <Button
              variant={vista === 'grid' ? 'secondary' : 'ghost'}
              size="icon-sm"
              onClick={() => setVista('grid')}
              aria-label="Vista de cuadrícula"
            >
              <LayoutGrid className="size-4" />
            </Button>
            <Button
              variant={vista === 'tabla' ? 'secondary' : 'ghost'}
              size="icon-sm"
              onClick={() => setVista('tabla')}
              aria-label="Vista de tabla"
            >
              <List className="size-4" />
            </Button>
          </div>
          <Button
            size="sm"
            className="h-9"
            onClick={() =>
              toast.success('Producto guardado con éxito', {
                description: 'El nuevo ítem se registró en el inventario.',
              })
            }
          >
            <Plus data-icon="inline-start" />
            Nuevo ítem
          </Button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Mostrando{' '}
        <span className="font-medium text-foreground">{resultados.length}</span>{' '}
        de {inventario.length} ítems
      </p>

      {resultados.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageX />
            </EmptyMedia>
            <EmptyTitle>Sin resultados</EmptyTitle>
            <EmptyDescription>
              No se encontraron ítems con los filtros aplicados. Ajusta la
              búsqueda o limpia los filtros.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : vista === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {resultados.map((item) => {
            const estado = estadoStock(item)
            const pct = Math.min(
              100,
              Math.round((item.stock / (item.stockMinimo * 2)) * 100),
            )
            return (
              <Card key={item.id} className="flex flex-col">
                <CardHeader className="flex-row items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <Badge variant="secondary" className="w-fit font-mono text-xs">
                      {item.sku}
                    </Badge>
                    <h3 className="text-sm leading-snug font-semibold text-pretty">
                      {item.nombre}
                    </h3>
                  </div>
                  <StockBadge estado={estado} />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>{item.categoria}</span>
                    <span className="text-foreground">{item.marca}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.bodega}</p>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Stock</span>
                      <span className="tabular-nums">
                        <span
                          className={cn(
                            'font-semibold',
                            estado !== 'normal' && 'text-destructive',
                          )}
                        >
                          {item.stock}
                        </span>{' '}
                        <span className="text-muted-foreground">
                          / mín. {item.stockMinimo}
                        </span>
                      </span>
                    </div>
                    <Progress
                      value={pct}
                      className={cn(
                        estado === 'agotado' || estado === 'critico'
                          ? '[&_[data-slot=progress-indicator]]:bg-destructive'
                          : estado === 'bajo'
                            ? '[&_[data-slot=progress-indicator]]:bg-primary'
                            : '',
                      )}
                    />
                  </div>
                </CardContent>
                <CardFooter className="justify-between border-t">
                  <span className="text-xs text-muted-foreground">
                    Precio unitario
                  </span>
                  <span className="text-sm font-semibold tabular-nums">
                    {formatCLP(item.precioUnitario)}
                  </span>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Bodega</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right">Precio unit.</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resultados.map((item) => {
                const estado = estadoStock(item)
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {item.sku}
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <span className="font-medium">{item.nombre}</span>
                      <span className="block text-xs text-muted-foreground">
                        {item.marca}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {item.categoria}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {item.bodega}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      <span
                        className={cn(
                          'font-medium',
                          estado !== 'normal' && 'text-destructive',
                        )}
                      >
                        {item.stock}
                      </span>
                      <span className="text-muted-foreground">
                        {' '}
                        / {item.stockMinimo}
                      </span>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCLP(item.precioUnitario)}
                    </TableCell>
                    <TableCell>
                      <StockBadge estado={estado} />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  )
}
