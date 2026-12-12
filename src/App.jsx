import { useState, useEffect } from "react";
import SummaryCards from "./components/SummaryCards";
import TicketForm from "./components/TicketForm";
import TicketFilters from "./components/TicketFilters";
import TicketList from "./components/TicketList";
import { STORAGE_KEY, STATUSES, PRIORITY_ORDER, normalize, createSampleTickets } from "./utils/helpers";
import "./App.css";

function App() {
  // ---- STATE: sadece gerçekten "kaynak" olan veriler burada tutulur ----
  const [tickets, setTickets] = useState([]);           // tüm talepler
  const [isLoading, setIsLoading] = useState(true);     // ilk açılış yükleme durumu
  const [searchTerm, setSearchTerm] = useState("");     // arama kutusu
  const [statusFilter, setStatusFilter] = useState("Tümü"); // seçili sekme
  const [sortBy, setSortBy] = useState("newest");       // bonus: sıralama

  // ---- EFFECT 1: ilk açılışta 800ms "API'den çekiliyor" simülasyonu ----
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        setTickets(saved ? JSON.parse(saved) : []);
      } catch {
        setTickets([]); // bozuk veri varsa uygulama çökmesin
      }
      setIsLoading(false);
    }, 800);

    // Temizlik: bileşen erken kaldırılırsa zamanlayıcı iptal edilir.
    return () => clearTimeout(timer);
  }, []); // [] => sadece ilk render'dan sonra bir kez çalışır

  // ---- EFFECT 2: tickets her değiştiğinde localStorage'a yaz ----
  useEffect(() => {
    // Yükleme bitmeden yazarsak, kayıtlı veriyi boş diziyle ezeriz.
    if (isLoading) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  }, [tickets, isLoading]);

  // ---- HANDLER'LAR: state'i değiştiren fonksiyonlar ----
  const addTicket = (newTicket) => {
    setTickets((prev) => [newTicket, ...prev]); // yeni talep en üste
  };

  const updateStatus = (id, newStatus) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  };

  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  const loadSampleTickets = () => {
    setTickets((prev) => [...createSampleTickets(), ...prev]);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("Tümü");
  };

  // ---- DERIVED STATE: ayrı useState YOK, her render'da hesaplanır ----
  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "Açık").length,
    urgent: tickets.filter((t) => t.priority === "Acil").length,
  };

  const statusCounts = { Tümü: tickets.length };
  STATUSES.forEach((s) => {
    statusCounts[s] = tickets.filter((t) => t.status === s).length;
  });

  const query = normalize(searchTerm);
  const visibleTickets = tickets
    .filter((t) => statusFilter === "Tümü" || t.status === statusFilter)
    .filter((t) => normalize(t.title).includes(query))
    .sort((a, b) =>
      sortBy === "priority"
        ? PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || Number(b.id) - Number(a.id)
        : Number(b.id) - Number(a.id)
    );
  // Not: .filter() yeni dizi döndürdüğü için .sort() asıl state'i bozmaz.

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Destek Talebi Yönetim Paneli</h1>
          <p className="subtitle">Müşteri Destek Yönetimi</p>
        </div>
        <span className="live-badge">Müşteri Temsilcisi Paneli • Canlı</span>
      </header>

      <SummaryCards stats={stats} isLoading={isLoading} />

      <main className="layout">
        <TicketForm onAddTicket={addTicket} />

        <section className="panel list-panel">
          <TicketFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            statusCounts={statusCounts}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
          <TicketList
            tickets={visibleTickets}
            isLoading={isLoading}
            hasAnyTicket={tickets.length > 0}
            onStatusChange={updateStatus}
            onDelete={deleteTicket}
            onClearFilters={clearFilters}
            onLoadSamples={loadSampleTickets}
          />
        </section>
      </main>
    </div>
  );
}

export default App;