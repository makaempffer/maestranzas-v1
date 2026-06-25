'use client'

import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  Pencil,
  ShieldCheck,
  Users,
  CircleCheck,
} from 'lucide-react'
import { toast } from 'sonner'
import {
  roles,
  usuariosIniciales,
  type RolUsuario,
  type Usuario,
} from '@/lib/data'
import { StatCard } from '@/components/stat-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'

const rolColor: Record<RolUsuario, string> = {
  Administrador: 'bg-primary/15 text-primary border-primary/30',
  'Jefe de Bodega': 'bg-chart-2/15 text-chart-2 border-chart-2/30',
  Operador: 'bg-chart-3/15 text-chart-3 border-chart-3/30',
  Auditor: 'bg-chart-5/20 text-foreground border-border',
  Comprador: 'bg-accent text-accent-foreground border-border',
}

const rolPermisos: Record<RolUsuario, string> = {
  Administrador: 'Acceso total: usuarios, inventario, reportes y ajustes.',
  'Jefe de Bodega': 'Gestiona stock, aprueba movimientos y genera reportes.',
  Operador: 'Registra entradas y salidas de su bodega asignada.',
  Auditor: 'Acceso de solo lectura a inventario y reportes.',
  Comprador: 'Gestiona reposición y órdenes de compra.',
}

function iniciales(nombre: string) {
  const partes = nombre.split(' ')
  return (partes[0][0] + (partes[1]?.[0] ?? '')).toUpperCase()
}

export function UsuariosView() {
  const [usuarios, setUsuarios] = useState<Usuario[]>(usuariosIniciales)
  const [busqueda, setBusqueda] = useState('')
  const [filtroRol, setFiltroRol] = useState<string>('todos')
  const [editando, setEditando] = useState<Usuario | null>(null)
  const [rolBorrador, setRolBorrador] = useState<RolUsuario>('Operador')
  const [bodegaBorrador, setBodegaBorrador] = useState('')

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return usuarios.filter((u) => {
      const coincide =
        !q ||
        u.nombre.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      const rolOk = filtroRol === 'todos' || u.rol === filtroRol
      return coincide && rolOk
    })
  }, [usuarios, busqueda, filtroRol])

  const activos = usuarios.filter((u) => u.activo).length
  const admins = usuarios.filter((u) => u.rol === 'Administrador').length

  function abrirEdicion(u: Usuario) {
    setEditando(u)
    setRolBorrador(u.rol)
    setBodegaBorrador(u.bodega)
  }

  function guardar() {
    if (!editando) return
    setUsuarios((prev) =>
      prev.map((u) =>
        u.id === editando.id
          ? { ...u, rol: rolBorrador, bodega: bodegaBorrador }
          : u,
      ),
    )
    toast.success('Usuario actualizado', {
      description: `${editando.nombre} ahora es ${rolBorrador}.`,
    })
    setEditando(null)
  }

  function alternarActivo(u: Usuario) {
    setUsuarios((prev) =>
      prev.map((x) => (x.id === u.id ? { ...x, activo: !x.activo } : x)),
    )
    toast(
      !u.activo ? 'Usuario habilitado' : 'Usuario deshabilitado',
      { description: u.nombre },
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance">
          Gestión de usuarios
        </h1>
        <p className="text-sm text-muted-foreground text-pretty">
          Administra accesos, roles y bodegas asignadas del personal de
          Maestranzas Unidos S.A.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={Users}
          label="Usuarios totales"
          value={String(usuarios.length)}
          hint="Personal con acceso al sistema"
        />
        <StatCard
          icon={CircleCheck}
          label="Activos"
          value={String(activos)}
          hint={`${usuarios.length - activos} deshabilitados`}
        />
        <StatCard
          icon={ShieldCheck}
          label="Administradores"
          value={String(admins)}
          hint="Con acceso total"
        />
      </div>

      <Card>
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-1">
            <CardTitle>Personal registrado</CardTitle>
            <CardDescription>
              {filtrados.length} de {usuarios.length} usuarios
            </CardDescription>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <InputGroup className="sm:max-w-xs">
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Buscar por nombre o correo..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </InputGroup>
            <Select
              value={filtroRol}
              onValueChange={(v) => setFiltroRol((v as string) ?? 'todos')}
            >
              <SelectTrigger className="sm:w-52">
                <SelectValue placeholder="Rol">
                  {(v) => (v === 'todos' ? 'Todos los roles' : (v as string))}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los roles</SelectItem>
                {roles.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              className="sm:ml-auto"
              onClick={() =>
                toast('Nuevo usuario', {
                  description: 'Formulario de alta de usuario (demo).',
                })
              }
            >
              <Plus data-icon="inline-start" />
              Nuevo usuario
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Bodega asignada
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">
                    Último acceso
                  </TableHead>
                  <TableHead className="text-center">Activo</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtrados.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="bg-secondary text-xs font-medium">
                            {iniciales(u.nombre)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium leading-tight">
                            {u.nombre}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {u.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={rolColor[u.rol]}
                      >
                        {u.rol}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                      {u.bodega}
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                      {u.ultimoAcceso}
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={u.activo}
                        onCheckedChange={() => alternarActivo(u)}
                        aria-label={`Activar ${u.nombre}`}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => abrirEdicion(u)}
                      >
                        <Pencil data-icon="inline-start" />
                        Editar rol
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={editando !== null}
        onOpenChange={(o) => !o && setEditando(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar usuario</DialogTitle>
            <DialogDescription>
              {editando?.nombre} · {editando?.email}
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="rol-select">Rol</FieldLabel>
              <Select
                value={rolBorrador}
                onValueChange={(v) => setRolBorrador(v as RolUsuario)}
              >
                <SelectTrigger id="rol-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="bodega-input">Bodega asignada</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="bodega-input"
                  value={bodegaBorrador}
                  onChange={(e) => setBodegaBorrador(e.target.value)}
                />
              </InputGroup>
            </Field>
            <div className="flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">
                {rolPermisos[rolBorrador]}
              </span>
            </div>
          </FieldGroup>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditando(null)}>
              Cancelar
            </Button>
            <Button onClick={guardar}>Guardar cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
