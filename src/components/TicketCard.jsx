import { useState } from "react";
import { STATUSES } from "../utils/helpers";

const PREVIEW_LENGTH = 90;

const priorityClass = { Düşük: "badge-low", Orta: "badge-medium", Acil: "badge-urgent" };
const statusClass = { Açık: "status-open", İnceleniyor: "status-review", Çözüldü: "status-done" };

function TicketCard({ ticket, onStatusChange, onDelete }) {

  const [isExpanded, setIsExpanded] = useState(false);

  const isLong = ticket.description.length > PREVIEW_LENGTH;
  const shownText =
    isLong && !isExpanded ? ticket.description.slice(0, PREVIEW_LENGTH).trimEnd() + "…" : ticket.description;

  const handleDelete = () => {
    if (window.confirm(`"${ticket.title}" talebini silmek istediğinize emin misiniz?`)) {
      onDelete(ticket.id);
    }
  };

  return (
    <li className="ticket-card">
      <div className="ticket-card-header">
        <h3 className="ticket-title">{ticket.title}</h3>
        <div className="ticket-actions">
          <select
            className={`status-select ${statusClass[ticket.status]}`}
            value={ticket.status}
            onChange={(e) => onStatusChange(ticket.id, e.target.value)}
            aria-label="Talep durumu"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>Durum: {s}</option>
            ))}
          </select>
          <button type="button" className="btn-icon" onClick={handleDelete} aria-label="Talebi sil" title="Sil">
            🗑️
          </button>
        </div>
      </div>

      <div className="badges">
        <span className="badge">{ticket.category}</span>
        {ticket.orderNumber && <span className="badge">{ticket.orderNumber}</span>}
        <span className={`badge ${priorityClass[ticket.priority]}`}>{ticket.priority}</span>
      </div>

      <p className="ticket-description">
        {shownText}
        {isLong && (
          <button type="button" className="btn-link" onClick={() => setIsExpanded((prev) => !prev)}>
            {isExpanded ? "Detayları Gizle" : "Detayları Gör"}
          </button>
        )}
      </p>

      <p className="ticket-meta">
        Oluşturulma: {ticket.createdAt} • ID: #{ticket.id}
      </p>
    </li>
  );
}

export default TicketCard;