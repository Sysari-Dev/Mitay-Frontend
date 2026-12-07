'use client'

import { SearchX, Store } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { DataList, DataListSkeleton } from '@mitay/ui/organisms/data-list'
import {
  RestaurantListItem,
  restaurantListColumns,
  restaurantListGridClassName,
} from '@/modules/administration/presentation/restaurants/components/RestaurantListItem'
import type { RestaurantListController } from '@/modules/administration/presentation/restaurants/hooks/useRestaurantList'

export function RestaurantListSection({ list }: { list?: RestaurantListController }) {
  if (!list) return <DataListSkeleton columns={restaurantListColumns} gridClassName={restaurantListGridClassName} />
  if (list.totalCount === 0) {
    return (
      <EmptyState
        icon={<Store />}
        title="Aún no hay restaurantes"
        description="Cuando un restaurante se registre desde el panel, aparecerá aquí para que puedas revisarlo."
      />
    )
  }
  if (list.restaurants.length === 0) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="Ningún restaurante coincide"
        description="Prueba con otro nombre o correo, o quita el filtro de estado."
        action={
          <Button variant="outline" color="neutral" onClick={list.clearFilters}>
            Limpiar filtros
          </Button>
        }
      />
    )
  }
  return (
    <DataList label="Restaurantes" columns={restaurantListColumns} gridClassName={restaurantListGridClassName}>
      {list.restaurants.map((restaurant) => (
        <RestaurantListItem key={restaurant.id} restaurant={restaurant} />
      ))}
    </DataList>
  )
}
