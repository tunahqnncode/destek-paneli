const TABS = ["Tümü", "Açık", "İnceleniyor", "Çözüldü"];

function TicketFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  statusCounts,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="filters">
      <div className="filters-row">
        <input
          type="search"
          className="search-input"
          placeholder="🔍 Talep başlığında ara..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select className="sort-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="newest">Yeniden eskiye</option>
          <option value="priority">Önceliğe göre (Acil → Düşük)</option>
        </select>
      </div>

      <div className="tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={statusFilter === tab}
            className={statusFilter === tab ? "tab tab-active" : "tab"}
            onClick={() => onStatusChange(tab)}
          >
            {tab} ({statusCounts[tab]})
          </button>
        ))}
      </div>
    </div>
  );
}

export default TicketFilters;