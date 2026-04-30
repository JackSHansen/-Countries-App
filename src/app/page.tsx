import { Footer } from '@/components/footer/Footer';
import { CountryExplorer } from '@/features/countries/components/country-explorer/CountryExplorer';
import { fetchCountries } from '@/features/countries/countries.api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const countries = await fetchCountries();

  return (
    <main className="page-shell">
      <CountryExplorer countries={countries} />

      <Footer />
    </main>
  );
}