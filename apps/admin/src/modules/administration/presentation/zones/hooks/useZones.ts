'use client'

import { useMemo, useState } from 'react'
import {
  addDistrict,
  addProvince,
  addRegion,
  buildZoneTree,
  countAvailableDistricts,
  filterZoneTree,
  moveDistrictCenter,
  setZoneActive,
  type DistrictFormValues,
  type GeoDistrict,
  type GeoZones,
  type ZoneFormValues,
  type ZoneLevel,
} from '@mitay/core/administration'
import type { GeoPoint } from '@mitay/core/shared-kernel'

export type ZoneStatusFilter = 'all' | 'active'

export type ZoneParent = {
  id: string
  name: string
  ubigeoCode: string
  center?: GeoPoint
}

export type AddZoneTarget = {
  level: ZoneLevel
  parent: ZoneParent | null
}

export type ZoneToggle = {
  level: ZoneLevel
  id: string
  name: string
  restaurantCount: number
}

export function useZones(initialZones: GeoZones, initiallyExpandedIds: string[]) {
  const [zones, setZones] = useState(initialZones)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ZoneStatusFilter>('all')
  const [expandedIds, setExpandedIds] = useState(() => new Set(initiallyExpandedIds))
  const [addTarget, setAddTarget] = useState<AddZoneTarget | null>(null)
  const [centerTarget, setCenterTarget] = useState<GeoDistrict | null>(null)
  const [pendingDeactivation, setPendingDeactivation] = useState<ZoneToggle | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const tree = useMemo(() => buildZoneTree(zones), [zones])
  const visibleTree = useMemo(
    () => filterZoneTree(tree, { query, onlyActive: statusFilter === 'active' }),
    [tree, query, statusFilter],
  )
  const isSearching = query.trim() !== ''

  function isExpanded(id: string) {
    return isSearching || expandedIds.has(id)
  }

  function toggleExpanded(id: string) {
    setExpandedIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function setActive(toggle: ZoneToggle, isActive: boolean) {
    setZones((current) => setZoneActive(current, toggle.level, toggle.id, isActive))
    setAnnouncement(`${toggle.name} ${isActive ? 'activada' : 'desactivada'}.`)
  }

  function requestActiveChange(toggle: ZoneToggle, isActive: boolean) {
    if (!isActive && toggle.restaurantCount > 0) {
      setPendingDeactivation(toggle)
      return
    }
    setActive(toggle, isActive)
  }

  function confirmDeactivation() {
    if (pendingDeactivation) setActive(pendingDeactivation, false)
    setPendingDeactivation(null)
  }

  function addZone(target: AddZoneTarget, values: ZoneFormValues | DistrictFormValues) {
    const id = crypto.randomUUID()
    setZones((current) => {
      if (target.level === 'region') return addRegion(current, id, values)
      if (target.level === 'province' && target.parent) return addProvince(current, id, target.parent.id, values)
      if (target.parent && 'latitude' in values) return addDistrict(current, id, target.parent.id, values)
      return current
    })
    if (target.parent) setExpandedIds((current) => new Set(current).add(target.parent!.id))
    setAnnouncement(`${values.name} agregada como inactiva.`)
    setAddTarget(null)
  }

  function saveCenter(district: GeoDistrict, center: GeoPoint) {
    setZones((current) => moveDistrictCenter(current, district.id, center))
    setAnnouncement(`Centro de ${district.name} actualizado.`)
    setCenterTarget(null)
  }

  function clearFilters() {
    setQuery('')
    setStatusFilter('all')
  }

  return {
    zones,
    tree,
    visibleTree,
    availableDistrictCount: countAvailableDistricts(zones),
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    clearFilters,
    isExpanded,
    toggleExpanded,
    requestActiveChange,
    pendingDeactivation,
    setPendingDeactivation,
    confirmDeactivation,
    addTarget,
    setAddTarget,
    addZone,
    centerTarget,
    setCenterTarget,
    saveCenter,
    announcement,
  }
}

export type ZonesController = ReturnType<typeof useZones>
