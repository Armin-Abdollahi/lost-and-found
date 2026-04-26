import { useState } from "react";
import { addItem } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/AddItem.css";

function AddItem() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    contact: "",
    type: "lost"
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("location", form.location);
    formData.append("contact", form.contact);
    formData.append("type", form.type);

    if (image) {
      formData.append("image", image);
    }

    const res = await addItem(formData);

    if (res.status === "success" || res.success) {
      navigate("/");
    } else {
      alert("خطا در ثبت آیتم");
    }
  };

  return (
    <div className="add-page">

      <div className="add-card">

        <h2 className="add-title">
          ثبت آیتم گمشده یا پیدا شده
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>عنوان</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>توضیحات</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>نوع آیتم</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="lost">گمشده</option>
              <option value="found">پیدا شده</option>
            </select>
          </div>

          <div className="form-group">
            <label>مکان</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>شماره تماس</label>
            <input
              name="contact"
              value={form.contact}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>تصویر (اختیاری)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          <button className="submit-btn">
            ثبت آیتم
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddItem;
