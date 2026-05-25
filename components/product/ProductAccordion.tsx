'use client'

import { FAQAccordion } from '@/components/shared/FAQAccordion'

const KIT_ITEMS_PROSE =
  'Kitet innehåller: Laddningsbar noppborttagare (USB-C, ~60 min batteritid), Klädborste i naturhår (tar bort ludd och djurhår utan kemikalier), Kompakt resevält (3 startark ingår, 60 mm standard) och Förvaringspåse i mjuk textil.'

const HOW_TO_USE =
  '1. Ladda noppborttagaren via USB-C (fulladdat på ~1 timme)\n2. Håll plagget plant och kör noppborttagaren i jämna rörelser\n3. Borsta sedan lätt med klädborsten för att ta upp rester\n4. Använd välten för snabb ludd och hårhantering\n→ Klart — ditt plagg ser nytt ut igen.'

const MATERIAL_DETAILS =
  'Noppborttagaren är USB-C laddningsbar och CE-märkt. Klädborsten har handtag i trä och borst i naturhår. Välten är 60 mm bred och kompatibel med standardrullar.'

const SHIPPING_RETURNS =
  'Fri frakt på beställningar över 399 kr. Leveranstid 2–4 vardagar med spårning. 30 dagars öppet köp.'

const ACCORDION_ITEMS = [
  {
    question: 'Vad ingår?',
    answer: KIT_ITEMS_PROSE,
  },
  {
    question: 'Hur använder man det?',
    answer: HOW_TO_USE,
  },
  {
    question: 'Material & detaljer',
    answer: MATERIAL_DETAILS,
  },
  {
    question: 'Frakt & retur',
    answer: SHIPPING_RETURNS,
  },
]

export function ProductAccordion() {
  return <FAQAccordion items={ACCORDION_ITEMS} />
}

export default ProductAccordion
