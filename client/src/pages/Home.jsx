import { useEffect, useState } from "react";
import { getItems } from "../services/api";
import { Link } from "react-router-dom";
import "./Home.css";

function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function Home() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: "",
    type: "",
    location: ""
  });

  async function load(currentFilters = {}) {
    try {
      const data = await getItems(currentFilters);

      const cleaned = Array.isArray(data)
        ? data.filter((item) => item.title && item.title.trim() !== "")
        : [];

      setItems(cleaned);

    } catch (err) {
      console.error("error fetching items", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = () => {
    setLoading(true);
    load(filters);
  };

  const handleReset = () => {
    const empty = { search: "", type: "", location: "" };

    setFilters(empty);
    setLoading(true);
    load(empty);
  };

  if (loading) {
    return (
      <div className="home-page">
        <div className="home-header">
          <h2>لیست اشیا گمشده و پیدا شده</h2>
        </div>
        <div className="home-loading">
          <div className="spinner" />
          <p>در حال بارگذاری آیتم‌ها...</p>
        </div>
      </div>
    );
  }

  const hasItems = items.length > 0;

  return (
    <div className="home-page">

      <div className="home-header">
        <div>
          <h2>لیست اشیا گمشده و پیدا شده</h2>
          <p className="home-subtitle">
            اگر چیزی را گم کرده‌اید یا پیدا کرده‌اید، اینجا می‌توانید آن را
            ثبت کنید تا صاحبش راحت‌تر پیدایش کند.
          </p>
        </div>

        <div className="home-count-badge">
          {hasItems ? `${items.length} آیتم ثبت شده` : "فعلاً هیچ آیتمی ثبت نشده"}
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="home-filters">

        <input
          type="text"
          name="search"
          placeholder="جستجو (مثلا کیف، موبایل...)"
          value={filters.search}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="مکان (مثلا تهران)"
          value={filters.location}
          onChange={handleChange}
        />

        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="">همه</option>
          <option value="lost">گمشده</option>
          <option value="found">پیدا شده</option>
        </select>

        <button className="filter-btn" onClick={handleSearch}>
          جستجو
        </button>

        <button className="reset-btn" onClick={handleReset}>
          پاک کردن
        </button>

      </div>

      {!hasItems ? (
        <div className="home-empty-state">
          <div className="empty-icon">🔍</div>
          <h3>هیچ آیتمی با این فیلتر پیدا نشد</h3>
          <p>فیلترها را تغییر دهید یا آیتم جدید ثبت کنید.</p>
        </div>
      ) : (

        <div className="items-grid">

          {items.map((item) => {
            const isLost = item.type === "lost";
            const typeLabel = isLost ? "گمشده" : "پیدا شده";

            return (
              <Link to={`/item/${item.id}`} key={item.id} className="item-card">

                {/* ---------- تصویر آیتم ---------- */}
                {item.image ? (
                  <img
                    className="item-thumb"
                    src={`http://localhost/yaft-sho/server/uploads/${item.image}`}
                    alt={item.title}
                  />
                ) : (
                  <div className="item-thumb no-img">بدون تصویر</div>
                )}
                {/* -------------------------------- */}

                <div className="item-card-header">

                  <span className={`item-type-badge ${isLost ? "lost" : "found"}`}>
                    {typeLabel}
                  </span>

                  {item.created_at && (
                    <span className="item-date">{formatDate(item.created_at)}</span>
                  )}

                </div>

                <h3 className="item-title">{item.title}</h3>

                {item.description && (
                  <p className="item-description">{item.description}</p>
                )}

                <div className="item-meta">

                  {item.location && (
                    <div className="item-meta-row">
                      <span className="item-meta-label">مکان</span>
                      <span className="item-meta-value">{item.location}</span>
                    </div>
                  )}

                  {item.contact && (
                    <div className="item-meta-row">
                      <span className="item-meta-label">راه ارتباطی</span>
                      <span className="item-meta-value">{item.contact}</span>
                    </div>
                  )}

                </div>

              </Link>
            );
          })}

        </div>

      )}
    </div>
  );
}

export default Home;
