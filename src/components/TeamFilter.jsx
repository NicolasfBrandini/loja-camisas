/* Filtro por time — funciona no cliente, sem recarregar a página.
   Em telas estreitas os chips rolam horizontalmente. */
export default function TeamFilter({ teams, value, onChange }) {
  const options = ["Todos", ...teams];
  return (
    <div
      role="group"
      aria-label="Filtrar camisas por time"
      className="flex gap-2 overflow-x-auto pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap"
    >
      {options.map((team) => {
        const active = value === team;
        return (
          <button
            key={team}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(team)}
            className={`shrink-0 min-h-11 px-5 rounded-full font-display italic font-bold uppercase tracking-wider text-base cursor-pointer border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson ${
              active
                ? "bg-ink text-white border-ink"
                : "bg-white text-inksoft border-line hover:border-ink hover:text-ink"
            }`}
          >
            {team}
          </button>
        );
      })}
    </div>
  );
}
