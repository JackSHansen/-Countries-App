import type { Country } from '../../countries.types';

type CountryModalProps = {
  country: Country;
  onClose: () => void;
};

export function CountryModal({ country, onClose }: CountryModalProps) {
  const languages = country.languages
    .map((language) => language.name ?? language.native)
    .filter(Boolean)
    .join(', ');

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <article className="modal-card" role="dialog" aria-modal="true" aria-labelledby="country-modal-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal-top">
          <div className="modal-heading">
            <div className="modal-flag" aria-hidden="true">
              {country.emoji ?? '🏳️'}
            </div>
            <h2 className="modal-title" id="country-modal-title">
              {country.name}
            </h2>
          </div>
          <button className="country-card" type="button" onClick={onClose} aria-label="Luk modal">
            Luk
          </button>
        </div>

        <div className="detail-list">
          <div className="detail-row">
            <span className="detail-label">Native navn</span>
            <strong>{country.native || 'Ikke angivet'}</strong>
          </div>
          <div className="detail-row">
            <span className="detail-label">Valuta</span>
            <strong>{country.currency || 'Ikke angivet'}</strong>
          </div>
          <div className="detail-row">
            <span className="detail-label">Sprog</span>
            <strong>{languages || 'Ikke angivet'}</strong>
          </div>
        </div>
      </article>
    </div>
  );
}