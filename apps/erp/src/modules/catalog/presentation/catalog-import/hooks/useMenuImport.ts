'use client'

import { useMemo, useRef, useState } from 'react'
import {
  importMenuFromPdf,
  summarizeMenuImport,
  toMenuImportCommand,
  validateMenuDraft,
  type MenuDraft,
  type MenuDraftCategory,
  type MenuDraftDish,
  type MenuImportFailure,
  type MenuImportSummary,
  type MenuPdfReadProgress,
} from '@mitay/core/catalog'
import { pdfJsMenuReader } from '@/modules/catalog/infrastructure/pdfJsMenuReader'
import { categoriesFixture, dishesFixture } from '@/modules/catalog/presentation/shared/fixtures/catalogFixture'

const SIMULATED_SAVE_MS = 1200

export type MenuImportStep =
  | { name: 'upload'; failure: { reason: MenuImportFailure; message?: string } | null }
  | { name: 'analyzing'; fileName: string; progress: MenuPdfReadProgress | null }
  | { name: 'review'; fileName: string }
  | { name: 'done'; summary: MenuImportSummary }

const EMPTY_DRAFT: MenuDraft = { categories: [], dishes: [] }

export function useMenuImport() {
  const [step, setStep] = useState<MenuImportStep>({ name: 'upload', failure: null })
  const [draft, setDraft] = useState<MenuDraft>(EMPTY_DRAFT)
  const [isSaving, setIsSaving] = useState(false)
  const runIdRef = useRef(0)
  const existingCategories = categoriesFixture
  const validation = useMemo(() => validateMenuDraft(draft, dishesFixture), [draft])

  async function analyzeFile(file: File) {
    const runId = ++runIdRef.current
    setStep({ name: 'analyzing', fileName: file.name, progress: null })
    const data = new Uint8Array(await file.arrayBuffer())
    const result = await importMenuFromPdf({
      reader: pdfJsMenuReader,
      file: { name: file.name, type: file.type, size: file.size },
      data,
      existingCategories,
      onProgress: (progress) => {
        if (runIdRef.current === runId) setStep({ name: 'analyzing', fileName: file.name, progress })
      },
    })
    if (runIdRef.current !== runId) return
    if (!result.ok) {
      setStep({ name: 'upload', failure: { reason: result.reason, message: result.message } })
      return
    }
    setDraft(result.draft)
    setStep({ name: 'review', fileName: file.name })
  }

  function restart() {
    runIdRef.current += 1
    setDraft(EMPTY_DRAFT)
    setStep({ name: 'upload', failure: null })
  }

  async function confirm() {
    if (!validation.canConfirm || isSaving) return
    setIsSaving(true)
    const command = toMenuImportCommand(draft, existingCategories)
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_MS))
    setIsSaving(false)
    setStep({ name: 'done', summary: summarizeMenuImport(command) })
  }

  return {
    step,
    draft,
    validation,
    existingCategories,
    isSaving,
    analyzeFile,
    cancelAnalysis: restart,
    restart,
    confirm,
    updateDish: (dishId: string, changes: Partial<Omit<MenuDraftDish, 'id'>>) =>
      setDraft((current) => ({
        ...current,
        dishes: current.dishes.map((dish) => (dish.id === dishId ? { ...dish, ...changes } : dish)),
      })),
    removeDish: (dishId: string) =>
      setDraft((current) => ({ ...current, dishes: current.dishes.filter((dish) => dish.id !== dishId) })),
    addDish: (categoryId: string) => {
      const dishId = crypto.randomUUID()
      setDraft((current) => ({
        ...current,
        dishes: [...current.dishes, { id: dishId, categoryId, name: '', description: '', priceCents: null }],
      }))
      return dishId
    },
    updateCategory: (categoryId: string, changes: Partial<Omit<MenuDraftCategory, 'id'>>) =>
      setDraft((current) => ({
        ...current,
        categories: current.categories.map((category) => (category.id === categoryId ? { ...category, ...changes } : category)),
      })),
    removeCategory: (categoryId: string) =>
      setDraft((current) => ({
        categories: current.categories.filter((category) => category.id !== categoryId),
        dishes: current.dishes.filter((dish) => dish.categoryId !== categoryId),
      })),
    addCategory: () =>
      setDraft((current) => ({
        categories: [...current.categories, { id: crypto.randomUUID(), name: '', targetCategoryId: null }],
        dishes: current.dishes,
      })),
  }
}

export type MenuImportController = ReturnType<typeof useMenuImport>
