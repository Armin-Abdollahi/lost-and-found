const API_URL = "http://localhost/lost-and-found/server";

// دریافت لیست آیتم‌ها با فیلتر
export async function getItems(filters = {}) {
  const query = new URLSearchParams(filters).toString();
  const res = await fetch(`${API_URL}/get_items.php?${query}`);
  return await res.json();
}

// دریافت جزئیات آیتم
export async function getItem(id) {
  const res = await fetch(`${API_URL}/get_item.php?id=${id}`);
  return await res.json();
}

// ثبت آیتم جدید
export async function addItem(formData) {
    const res = await fetch(`${API_URL}/add_item.php`, {
      method: "POST",
      body: formData,  // مهم: هدر Content-Type نباید تنظیم شود
    });
    return await res.json();
}
  