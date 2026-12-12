function SummaryCards({ stats, isLoading }) {
  const cards = [
    { label: "Toplam Talep", value: stats.total, hint: "Toplam açılan talep", icon: "📋" },
    { label: "Açık Talep", value: stats.open, hint: "Bekleyen / aktif", icon: "⏳" },
    { label: "Acil Talep", value: stats.urgent, hint: "Yüksek öncelikli", icon: "🚨" },
  ];

  return (
    <section className="summary-cards">
      {cards.map((card) => (
        <div key={card.label} className="summary-card">
          <div className="summary-card-top">
            <span className="summary-label">{card.label}</span>
            <span className="summary-icon" aria-hidden="true">{card.icon}</span>
          </div>
          <strong className="summary-value">{isLoading ? "–" : card.value}</strong>
          <span className="summary-hint">{card.hint}</span>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;