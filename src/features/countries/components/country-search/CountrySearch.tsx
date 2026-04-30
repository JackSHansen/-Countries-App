type CountrySearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function CountrySearch({ value, onChange }: CountrySearchProps) {
  return (
    <input
      className="search-input"
      type="search"
      placeholder="Søg efter et land..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Søg efter land"
    />
  );
}