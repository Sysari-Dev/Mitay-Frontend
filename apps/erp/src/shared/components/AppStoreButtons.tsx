import { Button } from '@mitay/ui/atoms/button'
import { cn } from '@mitay/ui/lib/utils'
import { APP_STORE_URLS } from '@/shared/config/appDownload'

const STORES = [
  { id: 'googlePlay', name: 'Google Play', url: APP_STORE_URLS.googlePlay },
  { id: 'appStore', name: 'App Store', url: APP_STORE_URLS.appStore },
] as const

function StoreLabel({ name, isAvailable }: { name: string; isAvailable: boolean }) {
  return (
    <span className="flex flex-col items-start leading-tight">
      <span className="text-muted-foreground text-xs font-normal">{isAvailable ? 'Disponible en' : 'Muy pronto en'}</span>
      <span className="text-sm font-semibold">{name}</span>
    </span>
  )
}

export function AppStoreButtons({ className }: { className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {STORES.map((store) => (
        <li key={store.id}>
          {store.url ? (
            <Button asChild variant="outline" color="neutral" size="lg" className="h-auto min-h-12 justify-start py-1.5">
              <a href={store.url} target="_blank" rel="noopener noreferrer">
                <StoreLabel name={store.name} isAvailable />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </Button>
          ) : (
            <span className="border-border bg-background/60 flex min-h-12 items-center rounded-lg border border-dashed px-4 py-1.5">
              <StoreLabel name={store.name} isAvailable={false} />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
