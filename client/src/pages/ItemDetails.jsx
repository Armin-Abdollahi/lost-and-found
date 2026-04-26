import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItem } from "../services/api";
import "../styles/ItemDetails.css";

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

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getItem(id);

        // اگر API تک آیتم را به شکل آبجکت برمی‌گرداند
        // مستقیم ست می‌کنیم. اگر آرایه بود، اولین را برمی‌داریم.
        const record = Array.isArray(data) ? data[0] : data;
        setItem(record || null);
      } catch (err) {
        console.error("error fetching item", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  if (loading) {
    return (
      <div className="item-details-page">
        <div className="item-details-card">
          <p>در حال بارگذاری جزئیات آیتم...</p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="item-details-page">
        <div className="item-details-card">
          <h2>آیتم پیدا نشد</h2>
          <p>ممکن است این آیتم حذف شده باشد یا آدرس نادرست باشد.</p>
          <button className="back-btn" onClick={() => navigate("/")}>
            بازگشت به لیست
          </button>
        </div>
      </div>
    );
  }

  const isLost = item.type === "lost";
  const typeLabel = isLost ? "گمشده" : "پیدا شده";

  const handleContactClick = () => {
    if (!item.contact) return;

    // اگر شماره تلفن است (فقط عدد و + و فاصله)، tel: باز می‌کنیم
    const isPhone = /^[0-9+\-\s()]+$/.test(item.contact);

    if (isPhone) {
      window.location.href = `tel:${item.contact}`;
    } else {
      // اگر مثلاً لینک تلگرام یا متن عمومی است، فقط کپی / نمایش می‌کنیم
      alert(`راه ارتباطی: ${item.contact}`);
    }
  };

  return (
    <div className="item-details-page">

      <div className="item-details-card">

        <div className="item-details-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← بازگشت
          </button>

          <span className={`item-type-badge ${isLost ? "lost" : "found"}`}>
            {typeLabel}
          </span>
        </div>

        {/* تصویر */}
        {item.image ? (
          <div className="item-details-image-wrapper">
            <img
              className="item-details-image"
              src={`http://localhost/yaft-sho/server/uploads/${item.image}`}
              alt={item.title}
            />
          </div>
        ) : (
          <div className="item-details-image-wrapper no-img">
            بدون تصویر
          </div>
        )}

        {/* عنوان */}
        <h1 className="item-details-title">{item.title}</h1>

        {/* توضیحات */}
        {item.description && (
          <p className="item-details-description">
            {item.description}
          </p>
        )}

        {/* اطلاعات متا */}
        <div className="item-details-meta">

          {item.location && (
            <div className="item-details-meta-row">
              <span className="label">مکان</span>
              <span className="value">{item.location}</span>
            </div>
          )}

          {item.contact && (
            <div className="item-details-meta-row">
              <span className="label">راه ارتباطی</span>
              <span className="value">{item.contact}</span>
            </div>
          )}

          {item.created_at && (
            <div className="item-details-meta-row">
              <span className="label">تاریخ ثبت</span>
              <span className="value">{formatDate(item.created_at)}</span>
            </div>
          )}

        </div>

        {/* دکمه تماس */}
        {item.contact && (
          <button
            className="contact-btn"
            onClick={handleContactClick}
          >
            تماس با صاحب آیتم
          </button>
        )}

      </div>

    </div>
  );
}

export default ItemDetails;
