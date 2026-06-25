'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Eye, EyeOff, LogIn, ShieldCheck, Loader2 } from 'lucide-react'
import { Brand } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from '@/components/ui/field'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('rfuentes@maestranzasunidos.cl')
  const [password, setPassword] = useState('demo1234')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/panel'), 700)
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Form side */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Brand />

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm py-10">
            <div className="mb-8 flex flex-col gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-balance">
                Iniciar sesión
              </h1>
              <p className="text-sm text-muted-foreground text-pretty">
                Accede al Sistema Integral de Gestión de Inventario de
                Maestranzas Unidos S.A.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Correo corporativo</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@maestranzasunidos.cl"
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground hover:text-foreground"
                      aria-label={
                        showPassword
                          ? 'Ocultar contraseña'
                          : 'Mostrar contraseña'
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </Field>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Checkbox defaultChecked />
                    Mantener sesión iniciada
                  </label>
                  <a
                    href="#"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    ¿Olvidaste tu clave?
                  </a>
                </div>

                <Field>
                  <Button type="submit" disabled={loading}>
                    {loading ? (
                      <Loader2
                        className="size-4 animate-spin"
                        data-icon="inline-start"
                      />
                    ) : (
                      <LogIn data-icon="inline-start" />
                    )}
                    {loading ? 'Ingresando…' : 'Ingresar al sistema'}
                  </Button>
                  <FieldDescription className="text-center">
                    Demo: credenciales precargadas. Solo presiona Ingresar.
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          Conexión cifrada · Acceso restringido a personal autorizado
        </div>
      </div>

      {/* Visual side */}
      <div className="relative hidden lg:block">
        <Image
          src="/mineria-hero.png"
          alt="Faena minera a rajo abierto de Maestranzas Unidos S.A."
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="max-w-md text-2xl font-semibold tracking-tight text-balance text-foreground">
            Control total de equipos, repuestos y maquinaria minera.
          </p>
          <p className="mt-3 max-w-md text-sm text-muted-foreground text-pretty">
            Trazabilidad de inventario en bodegas de Calama, Chuquicamata y El
            Teniente, con alertas de stock crítico en tiempo real.
          </p>
        </div>
      </div>
    </div>
  )
}
