import type { Metadata } from 'next'
import { FAQAccordion } from '@/components/shared/FAQAccordion'

export const metadata: Metadata = {
  title: 'Frågor och svar — KLAR',
  description: 'Vanliga frågor om KLAR klädvårdskit, leverans, returer och produkterna.',
}

const faqs = [
  {
    question: 'Fungerar noppborttagaren på alla tyger?',
    answer:
      'Ja, i stort sett. Den fungerar utmärkt på ull, kaschmir, fleece, bomull och blandtyger. Undvik mycket tunna tyger som chiffon och silke. Testa alltid på ett litet osynligt område först.',
  },
  {
    question: 'Hur lång är batteritiden?',
    answer:
      'Noppborttagaren håller i upp till 60 minuters kontinuerlig användning på en laddning. Det räcker till ett helt garderob.',
  },
  {
    question: 'Kan jag köpa refillrullar separat?',
    answer:
      'Ja. Vi säljer refillpaket om 2 rullar för 99 kr direkt på webbshoppen. Välten som ingår i kitet är 60 mm bred och kompatibel med standardrullar.',
  },
  {
    question: 'Hur lång tid tar leveransen?',
    answer:
      'Vi skickar från Sverige. Normal leveranstid är 2–4 vardagar. Du får en spårningslänk via e-post direkt när paketet skickats.',
  },
  {
    question: 'Kan jag returnera om jag inte är nöjd?',
    answer:
      'Absolut. Vi erbjuder 30 dagars öppet köp. Skicka tillbaka i originalskick och vi återbetalar hela summan. Inga konstigheter. Kontakta oss på hello@klarkit.se.',
  },
  {
    question: 'Passar det som present?',
    answer:
      'Definitivt. KLAR-kitet ser snyggt ut i sin förvaringspåse och är ett praktiskt och premium present. Du kan lägga till presentförpackning vid kassan för 29 kr extra.',
  },
  {
    question: 'Är noppborttagaren CE-certifierad?',
    answer:
      'Ja. Alla elektriska produkter i KLAR-kitet uppfyller EU:s säkerhetskrav och är CE-märkta.',
  },
  {
    question: 'Vad är klädborsten gjord av?',
    answer:
      'Borsten har ett handtag i trä och borst i naturhår (sisal/kolon). Den är hållbar och tål daglig användning.',
  },
  {
    question: 'Säljer ni till företag?',
    answer:
      'Ja, vi erbjuder rabatter på volyminköp. Kontakta oss på hello@klarkit.se för offert.',
  },
]

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Frågor och svar</h1>
      <FAQAccordion items={faqs} />
    </div>
  )
}
