/**
 * Напрям послуг (колекція services) → лендинги, на які з нього ведуть кнопки.
 * Один список для /services і блоку «Послуги» на головній (рішення Івана 04.12): новий лендинг додається тут.
 */
import { braces, caries, crowns, hygiene, implantation, veneers } from './service-landings';

export const landingLinks: Record<string, { slug: string; label: string }[]> = {
  orthodontics: [{ slug: braces.slug, label: 'Брекети' }],
  therapy: [{ slug: caries.slug, label: 'Лікування карієсу' }],
  implantation: [{ slug: implantation.slug, label: 'Імплантація зубів' }],
  orthopedics: [
    { slug: crowns.slug, label: 'Коронки та протезування' },
    { slug: veneers.slug, label: 'Вініри' },
  ],
  hygiene: [{ slug: hygiene.slug, label: 'Професійна чистка зубів' }],
};
