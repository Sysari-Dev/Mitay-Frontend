'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  applyCityForm,
  createCityFormSchema,
  getTakenCitySlugs,
  toCityFormValues,
  type CityFormValues,
  type ManagedCity,
} from '@mitay/core/administration'
import { defaultCityCenter } from '@/modules/administration/presentation/shared/fixtures/managedCitiesFixture'

const SIMULATED_SAVE_DELAY_MS = 800

const NEW_CITY_VALUES: CityFormValues = {
  name: '',
  slug: '',
  latitude: defaultCityCenter.lat,
  longitude: defaultCityCenter.lng,
  isActive: false,
}

export function useCityForm(city: ManagedCity | undefined, cities: ManagedCity[]) {
  const router = useRouter()
  const [savedCity, setSavedCity] = useState(city)
  const [wasSaved, setWasSaved] = useState(false)
  const cityId = city?.id
  const schema = useMemo(() => createCityFormSchema(getTakenCitySlugs(cities, cityId)), [cities, cityId])
  const form = useForm<CityFormValues>({
    resolver: zodResolver(schema),
    defaultValues: city ? toCityFormValues(city) : NEW_CITY_VALUES,
    mode: 'onTouched',
  })

  const onSubmit = form.handleSubmit(async (values) => {
    setWasSaved(false)
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_DELAY_MS))
    if (!savedCity) {
      router.push('/cities')
      return
    }
    const updatedCity = applyCityForm(savedCity, values)
    setSavedCity(updatedCity)
    form.reset(toCityFormValues(updatedCity))
    setWasSaved(true)
  })

  return { form, onSubmit, savedCity, wasSaved }
}
