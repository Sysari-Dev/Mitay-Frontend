import { Check } from 'lucide-react'
import type { PlanId } from '@mitay/core/shared-kernel'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'

const planNames: Record<PlanId, string> = {
  free: 'Free',
  plus: 'Plus',
}

const freePlanFeatures = [
  'Carta digital con pedidos a tu WhatsApp',
  '0 % de comisión por pedido',
  'Campañas con cantidad limitada',
  'Pedidos iniciados de los últimos 30 días',
]

export function PlanSection({ plan }: { plan?: PlanId }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Plan</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {plan ? (
          <>
            <p className="flex items-baseline gap-2">
              <span className="text-xl font-bold">{planNames[plan]}</span>
              <span className="text-muted-foreground text-sm">S/ 0 al mes</span>
            </p>
            {plan === 'free' && (
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {freePlanFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check aria-hidden className="text-success mt-0.5 size-4 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-4 w-full max-w-md" />
            <Skeleton className="h-4 w-full max-w-sm" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
