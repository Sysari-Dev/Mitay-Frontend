'use client'

import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Info, TriangleAlert } from 'lucide-react'
import {
  ANNOUNCEMENT_LINK_MAX_LENGTH,
  ANNOUNCEMENT_MESSAGE_MAX_LENGTH,
  ANNOUNCEMENT_TITLE_MAX_LENGTH,
  type AnnouncementFormInput,
} from '@mitay/core/notifications'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { Textarea } from '@mitay/ui/atoms/textarea'
import { FormField } from '@mitay/ui/molecules/form-field'
import { ChoiceCards } from '@/modules/notifications/presentation/announcement-new/components/ChoiceCards'
import { noticeLevelLabels } from '@/modules/notifications/presentation/shared/announcementCopy'

export function AnnouncementContentSection() {
  const { control, register, formState } = useFormContext<AnnouncementFormInput>()
  const { errors } = formState
  const [title, message] = useWatch({ control, name: ['title', 'message'] })
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mensaje</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <Controller
          control={control}
          name="level"
          render={({ field }) => (
            <ChoiceCards
              legend="Tipo"
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              options={[
                { value: 'info', label: noticeLevelLabels.info, description: 'Novedades y consejos', icon: Info },
                {
                  value: 'alert',
                  label: noticeLevelLabels.alert,
                  description: 'Pide una acción; se destaca en el panel',
                  icon: TriangleAlert,
                },
              ]}
            />
          )}
        />
        <FormField
          label="Título"
          error={errors.title?.message}
          counter={`${title.length}/${ANNOUNCEMENT_TITLE_MAX_LENGTH}`}
        >
          {(fieldControl) => (
            <Input
              {...fieldControl}
              {...register('title')}
              maxLength={ANNOUNCEMENT_TITLE_MAX_LENGTH}
              autoComplete="off"
              placeholder="Ej.: La app MITAY ya está en Google Play"
            />
          )}
        </FormField>
        <FormField
          label="Mensaje"
          hint="Corto y claro: qué pasó y qué debe hacer el restaurante."
          error={errors.message?.message}
          counter={`${message.length}/${ANNOUNCEMENT_MESSAGE_MAX_LENGTH}`}
        >
          {(fieldControl) => (
            <Textarea
              {...fieldControl}
              {...register('message')}
              rows={5}
              maxLength={ANNOUNCEMENT_MESSAGE_MAX_LENGTH}
              placeholder="Ej.: Tus clientes ya pueden descargarla y pedirte desde su celular."
            />
          )}
        </FormField>
        <FormField
          label="Enlace"
          isOptional
          hint="Aparece como «Abrir enlace» debajo del aviso."
          error={errors.linkUrl?.message}
        >
          {(fieldControl) => (
            <Input
              {...fieldControl}
              {...register('linkUrl')}
              type="url"
              inputMode="url"
              autoComplete="url"
              maxLength={ANNOUNCEMENT_LINK_MAX_LENGTH}
              placeholder="https://"
            />
          )}
        </FormField>
      </CardContent>
    </Card>
  )
}
