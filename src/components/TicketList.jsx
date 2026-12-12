import TicketCard from "./TicketCard";
import EmptyState from "./EmptyState";

function TicketList({ tickets, isLoading, hasAnyTicket, onStatusChange, onDelete, onClearFilters, onLoadSamples }) {
  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Talepler yükleniyor...</p>
      </div>
    );
  }

  if (!hasAnyTicket) {
    return (
      <EmptyState
        title="Henüz hiç destek talebi yok"
        description="Soldaki formdan ilk talebi oluşturabilir veya örnek verilerle deneyebilirsiniz."
        actionLabel="Örnek Veri Yükle"
        onAction={onLoadSamples}
      />
    );
  }

  if (tickets.length === 0) {
    return (
      <EmptyState
        title="Arama kriterlerinize uygun destek talebi bulunamadı"
        description="Farklı bir anahtar kelime deneyin veya filtreleri sıfırlayın."
        actionLabel="↺ Filtreleri Temizle"
        onAction={onClearFilters}
      />
    );
  }

  return (
    <ul className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} onStatusChange={onStatusChange} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default TicketList;