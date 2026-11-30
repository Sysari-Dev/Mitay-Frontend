import type { Campaign } from '@mitay/core/campaigns'
import { addDays, type DateKey } from '@mitay/core/shared-kernel'

export function buildCampaignsFixture(today: DateKey): Campaign[] {
  return [
    {
      id: 'campaign-chicha',
      title: '2x1 en chicha morada',
      description: 'Pide una jarra de chicha morada y llévate otra gratis, de lunes a jueves.',
      bannerUrl: null,
      squareImageUrl: null,
      startsOn: addDays(today, -5),
      endsOn: addDays(today, 2),
    },
    {
      id: 'campaign-cuy',
      title: 'Festival del cuy chactado',
      description: 'Cuy entero con papas nativas y ensalada a precio especial, solo por dos días.',
      bannerUrl: null,
      squareImageUrl: null,
      startsOn: addDays(today, -1),
      endsOn: today,
    },
    {
      id: 'campaign-christmas',
      title: 'Menú navideño',
      description: 'Lechón al horno, puré de manzana y chocolate caliente con panetón. Reserva tu mesa.',
      bannerUrl: null,
      squareImageUrl: null,
      startsOn: addDays(today, 10),
      endsOn: addDays(today, 25),
    },
    {
      id: 'campaign-anniversary',
      title: 'Aniversario de la picantería',
      description: 'Cumplimos 15 años: postre gratis en todos los platos de fondo.',
      bannerUrl: null,
      squareImageUrl: null,
      startsOn: addDays(today, -40),
      endsOn: addDays(today, -33),
    },
    {
      id: 'campaign-halloween',
      title: 'Noche de picarones',
      description: null,
      bannerUrl: null,
      squareImageUrl: null,
      startsOn: addDays(today, -31),
      endsOn: addDays(today, -30),
    },
  ]
}
