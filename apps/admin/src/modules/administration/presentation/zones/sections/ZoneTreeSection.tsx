'use client'

import type { ReactNode } from 'react'
import { Crosshair, MapPinned, Plus, SearchX } from 'lucide-react'
import type { GeoDistrict, GeoRegion, ProvinceNode, RegionNode } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { ZoneRow } from '@/modules/administration/presentation/zones/components/ZoneRow'
import type { ZonesController } from '@/modules/administration/presentation/zones/hooks/useZones'
import { formatCount } from '@/modules/administration/presentation/zones/zoneCopy'

const SKELETON_ROWS = 4

function RowAction({ label, visibleLabel, icon, onClick }: { label: string; visibleLabel: string; icon: ReactNode; onClick: () => void }) {
  return (
    <Button variant="ghost" color="neutral" size="sm" aria-label={label} onClick={onClick} className="shrink-0">
      {icon}
      <span className="hidden sm:inline">{visibleLabel}</span>
    </Button>
  )
}

function EmptyChildren({ text }: { text: string }) {
  return <p className="text-muted-foreground py-3 pr-4 pl-16 text-sm sm:pl-20">{text}</p>
}

type DistrictItemProps = {
  controller: ZonesController
  district: GeoDistrict
  hiddenReason?: string
}

function DistrictItem({ controller, district, hiddenReason }: DistrictItemProps) {
  const toggle = { level: 'district' as const, id: district.id, name: district.name, restaurantCount: district.restaurantCount }
  return (
    <li>
      <ZoneRow
        level="district"
        name={district.name}
        ubigeoCode={district.ubigeoCode}
        details={formatCount(district.restaurantCount, 'restaurante', 'restaurantes')}
        hiddenReason={district.isActive ? hiddenReason : undefined}
        isActive={district.isActive}
        onActiveChange={(isActive) => controller.requestActiveChange(toggle, isActive)}
        actions={
          <RowAction
            label={`Ajustar centro de ${district.name}`}
            visibleLabel="Centro"
            icon={<Crosshair aria-hidden />}
            onClick={() => controller.setCenterTarget(district)}
          />
        }
      />
    </li>
  )
}

type ProvinceItemProps = {
  controller: ZonesController
  region: GeoRegion
  node: ProvinceNode
  fullNode: ProvinceNode
}

function ProvinceItem({ controller, region, node, fullNode }: ProvinceItemProps) {
  const { province } = node
  const isExpanded = controller.isExpanded(province.id)
  const childrenId = `zone-children-${province.id}`
  const toggle = { level: 'province' as const, id: province.id, name: province.name, restaurantCount: fullNode.restaurantCount }
  const districtHiddenReason = !province.isActive
    ? 'Oculto: la provincia está inactiva'
    : !region.isActive
      ? 'Oculto: la región está inactiva'
      : undefined
  return (
    <li>
      <ZoneRow
        level="province"
        name={province.name}
        ubigeoCode={province.ubigeoCode}
        details={
          fullNode.districts.length === 0
            ? 'Sin distritos todavía'
            : `${fullNode.activeDistrictCount} de ${formatCount(fullNode.districts.length, 'distrito activo', 'distritos activos')} · ${formatCount(fullNode.restaurantCount, 'restaurante', 'restaurantes')}`
        }
        hiddenReason={province.isActive && !region.isActive ? 'Oculta: la región está inactiva' : undefined}
        isActive={province.isActive}
        onActiveChange={(isActive) => controller.requestActiveChange(toggle, isActive)}
        expansion={{ isExpanded, onToggle: () => controller.toggleExpanded(province.id), controlsId: childrenId }}
        actions={
          <RowAction
            label={`Agregar distrito en ${province.name}`}
            visibleLabel="Distrito"
            icon={<Plus aria-hidden />}
            onClick={() =>
              controller.setAddTarget({
                level: 'district',
                parent: { id: province.id, name: province.name, ubigeoCode: province.ubigeoCode, center: fullNode.districts[0]?.center },
              })
            }
          />
        }
      />
      {isExpanded && (
        <div id={childrenId}>
          {node.districts.length === 0 ? (
            <EmptyChildren text="Sin distritos todavía." />
          ) : (
            <ul className="divide-border border-border divide-y border-t">
              {node.districts.map((district) => (
                <DistrictItem key={district.id} controller={controller} district={district} hiddenReason={districtHiddenReason} />
              ))}
            </ul>
          )}
        </div>
      )}
    </li>
  )
}

function RegionItem({ controller, node, fullNode }: { controller: ZonesController; node: RegionNode; fullNode: RegionNode }) {
  const { region } = node
  const isExpanded = controller.isExpanded(region.id)
  const childrenId = `zone-children-${region.id}`
  const toggle = { level: 'region' as const, id: region.id, name: region.name, restaurantCount: fullNode.restaurantCount }
  return (
    <li className="border-border bg-card overflow-hidden rounded-xl border">
      <ZoneRow
        level="region"
        name={region.name}
        ubigeoCode={region.ubigeoCode}
        details={
          fullNode.provinces.length === 0
            ? 'Sin provincias todavía'
            : `${fullNode.activeProvinceCount} de ${formatCount(fullNode.provinces.length, 'provincia activa', 'provincias activas')} · ${formatCount(fullNode.restaurantCount, 'restaurante', 'restaurantes')}`
        }
        isActive={region.isActive}
        onActiveChange={(isActive) => controller.requestActiveChange(toggle, isActive)}
        expansion={{ isExpanded, onToggle: () => controller.toggleExpanded(region.id), controlsId: childrenId }}
        actions={
          <RowAction
            label={`Agregar provincia en ${region.name}`}
            visibleLabel="Provincia"
            icon={<Plus aria-hidden />}
            onClick={() =>
              controller.setAddTarget({
                level: 'province',
                parent: { id: region.id, name: region.name, ubigeoCode: region.ubigeoCode },
              })
            }
          />
        }
      />
      {isExpanded && (
        <div id={childrenId} className="border-border border-t">
          {node.provinces.length === 0 ? (
            <EmptyChildren text="Sin provincias todavía." />
          ) : (
            <ul className="divide-border divide-y">
              {node.provinces.map((provinceNode) => (
                <ProvinceItem
                  key={provinceNode.province.id}
                  controller={controller}
                  region={region}
                  node={provinceNode}
                  fullNode={fullNode.provinces.find((item) => item.province.id === provinceNode.province.id) ?? provinceNode}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </li>
  )
}

export function ZoneTreeSection({ controller }: { controller?: ZonesController }) {
  if (!controller) {
    return (
      <div aria-hidden className="flex flex-col gap-3">
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <Skeleton key={index} className="h-18 w-full rounded-xl" />
        ))}
      </div>
    )
  }
  if (controller.tree.length === 0) {
    return (
      <EmptyState
        icon={<MapPinned />}
        title="Aún no hay zonas"
        description="Agrega la primera región para empezar a habilitar provincias y distritos."
        action={
          <Button onClick={() => controller.setAddTarget({ level: 'region', parent: null })}>
            <Plus aria-hidden />
            Agregar región
          </Button>
        }
      />
    )
  }
  if (controller.visibleTree.length === 0) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="Ninguna zona coincide"
        description="Prueba con otro nombre o código, o quita el filtro de estado."
        action={
          <Button variant="outline" color="neutral" onClick={controller.clearFilters}>
            Limpiar filtros
          </Button>
        }
      />
    )
  }
  return (
    <ul aria-label="Zonas" className="flex flex-col gap-3">
      {controller.visibleTree.map((node) => (
        <RegionItem
          key={node.region.id}
          controller={controller}
          node={node}
          fullNode={controller.tree.find((item) => item.region.id === node.region.id) ?? node}
        />
      ))}
    </ul>
  )
}
