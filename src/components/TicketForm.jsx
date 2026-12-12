import { useForm } from "react-hook-form";
import { CATEGORIES, PRIORITIES, formatDate } from "../utils/helpers";

const DESCRIPTION_MAX = 200;

function TicketForm({ onAddTicket }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onTouched", // alandan çıkınca doğrula, sonra yazdıkça güncelle
    defaultValues: {
      title: "",
      category: "",
      orderNumber: "",
      priority: "",
      description: "",
    },
  });

  // watch: alan değerini canlı izler -> koşullu alan ve karakter sayacı için
  const category = watch("category");
  const description = watch("description") || "";
  const isPayment = category === "Ödeme Sorunu";

  const onSubmit = (data) => {
    const newTicket = {
      id: Date.now().toString(),
      title: data.title.trim(),
      category: data.category,
      orderNumber: isPayment ? data.orderNumber.trim() : "",
      priority: data.priority,
      description: data.description.trim(),
      status: "Açık",
      createdAt: formatDate(new Date()),
    };
    onAddTicket(newTicket);
    reset(); // formu defaultValues'a döndür
  };

  return (
    <section className="panel form-panel">
      <h2>Yeni Destek Talebi</h2>
      <p className="panel-subtitle">useState + useEffect + react-hook-form</p>

      {/* noValidate: tarayıcının kendi baloncuklarını kapatır, hataları biz gösteririz */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* ---- Talep Başlığı ---- */}
        <div className="field">
          <label htmlFor="title">Talep Başlığı *</label>
          <input
            id="title"
            type="text"
            placeholder="Sorununuzu kısaca özetleyin... (min. 5 karakter)"
            className={errors.title ? "input-error" : ""}
            aria-invalid={errors.title ? "true" : "false"}
            {...register("title", {
              required: "Talep başlığı zorunludur",
              maxLength: { value: 80, message: "Talep başlığı en fazla 80 karakter olabilir" },
              validate: (v) => v.trim().length >= 5 || "Talep başlığı en az 5 karakter olmalıdır",
            })}
          />
          {errors.title && <p className="error-text">{errors.title.message}</p>}
        </div>

        {/* ---- Kategori ---- */}
        <div className="field">
          <label htmlFor="category">Kategori *</label>
          <select
            id="category"
            className={errors.category ? "input-error" : ""}
            {...register("category", { required: "Lütfen bir kategori seçin" })}
          >
            <option value="">Kategori seçin</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && <p className="error-text">{errors.category.message}</p>}
        </div>

        {/* ---- Sipariş Numarası (KOŞULLU) ---- */}
        {isPayment && (
          <div className="field conditional-field">
            <label htmlFor="orderNumber">Sipariş Numarası * (Ödeme Sorunu seçilince görünür)</label>
            <input
              id="orderNumber"
              type="text"
              placeholder="Örn. SIP-1024"
              className={errors.orderNumber ? "input-error" : ""}
              {...register("orderNumber", {
                shouldUnregister: true, // alan gizlenince değeri ve kuralı formdan silinir
                required: "Ödeme sorunlarında sipariş numarası zorunludur",
                validate: (v) => v.trim().length >= 6 || "Sipariş numarası en az 6 karakter olmalıdır",
              })}
            />
            {errors.orderNumber && <p className="error-text">{errors.orderNumber.message}</p>}
          </div>
        )}

        {/* ---- Öncelik ---- */}
        <div className="field">
          <label htmlFor="priority">Öncelik Seviyesi *</label>
          <select
            id="priority"
            className={errors.priority ? "input-error" : ""}
            {...register("priority", { required: "Lütfen bir öncelik seviyesi seçin" })}
          >
            <option value="">Öncelik seçin</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.priority && <p className="error-text">{errors.priority.message}</p>}
        </div>

        {/* ---- Açıklama + karakter sayacı ---- */}
        <div className="field">
          <label htmlFor="description">Açıklama *</label>
          <textarea
            id="description"
            rows={4}
            placeholder="Yaşadığınız sorunu detaylıca açıklayınız... (min. 15 karakter)"
            className={errors.description ? "input-error" : ""}
            {...register("description", {
              required: "Açıklama zorunludur",
              maxLength: { value: DESCRIPTION_MAX, message: `Açıklama en fazla ${DESCRIPTION_MAX} karakter olabilir` },
              validate: (v) => v.trim().length >= 15 || "Açıklama en az 15 karakter olmalıdır",
            })}
          />
          <div className="field-footer">
            {errors.description ? <p className="error-text">{errors.description.message}</p> : <span />}
            <span className={description.length > DESCRIPTION_MAX ? "counter counter-over" : "counter"}>
              {description.length} / {DESCRIPTION_MAX}
            </span>
          </div>
        </div>

        <button type="submit" className="btn-primary">Talep Oluştur →</button>
      </form>
    </section>
  );
}

export default TicketForm;