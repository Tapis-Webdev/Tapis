import React, { useEffect, useState } from "react";
import "./AboutUsAdmin.css";

export default function AboutUsAdmin() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch KV data
  useEffect(() => {
    fetch("https://my-product-api.tapis-webdev.workers.dev/aboutusfetch")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch About Us data", err);
        setLoading(false);
      });
  }, []);

  const handleChange = (section, field, value, index) => {
    setData((prev) => {
      const updated = { ...prev };
      if (Array.isArray(updated[section][field])) {
        updated[section][field][index] = value;
      } else if (typeof updated[section][field] === "object") {
        updated[section][field] = { ...updated[section][field], ...value };
      } else {
        updated[section][field] = value;
      }
      return updated;
    });
  };

  const handleParagraphChange = (section, index, value) => {
    setData((prev) => {
      const updated = { ...prev };
      updated[section].paragraphs[index] = value;
      return updated;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(
        "https://my-product-api.tapis-webdev.workers.dev/aboutusupdate",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        }
      );
      alert("About Us updated successfully!");
    } catch (err) {
      console.error("Failed to update About Us", err);
      alert("Error updating About Us");
    }
    setSaving(false);
  };

  if (loading) return <div className="spinner"></div>;
  if (!data) return <p>No data found.</p>;

  return (
    <div className="homepage-container">

            <div className='product-data-container'>
            <nav className='product-data-nav'><h2 style={{ color: 'white', marginLeft: '15px'}}>Homepage Admin</h2></nav>
      {/* The Brand */}
      <section className="admin-section">
              
        <h2>{data.theBrand.title}</h2>
        <label className="admin-label">Desktop Image URL:</label>
        <input
          className="admin-input"
          value={data.theBrand.images.desktop}
          onChange={(e) =>
            handleChange("theBrand", "images", { desktop: e.target.value })
          }
        />
        <label className="admin-label">Mobile Image URL:</label>
        <input
          className="admin-input"
          value={data.theBrand.images.mobile}
          onChange={(e) =>
            handleChange("theBrand", "images", { mobile: e.target.value })
          }
        />
        <label className="admin-label">Paragraphs:</label>
        {data.theBrand.paragraphs.map((p, i) => (
          <textarea
            key={i}
            className="admin-textarea"
            value={p}
            onChange={(e) => handleParagraphChange("theBrand", i, e.target.value)}
          />
        ))}
      </section>

{/* The Purpose */}
<section className="admin-section">
  <h2>{data.thePurpose.title}</h2>

  {data.thePurpose.images.map((img, i) => (
    <div key={i}>
      <label className="admin-label">
        {i === 0 ? "Desktop Image URL:" : "Mobile Image URL:"}
      </label>
      <input
        className="admin-input"
        value={img}
        onChange={(e) =>
          setData((prev) => {
            const updated = { ...prev };
            updated.thePurpose.images[i] = e.target.value;
            return updated;
          })
        }
      />
    </div>
  ))}

        <label className="admin-label">Paragraphs:</label>
        {data.thePurpose.paragraphs.map((p, i) => (
          <textarea
            key={i}
            className="admin-textarea"
            value={p}
            onChange={(e) => handleParagraphChange("thePurpose", i, e.target.value)}
          />
        ))}
      </section>

      {/* Meet the Maker */}
      <section className="admin-section">
        <h2>{data.meetTheMaker.title}</h2>
        <label className="admin-label">Desktop Image URL:</label>
        <input
          className="admin-input"
          value={data.meetTheMaker.images.desktop}
          onChange={(e) =>
            handleChange("meetTheMaker", "images", { desktop: e.target.value })
          }
        />
        <label className="admin-label">Mobile Image URL:</label>
        <input
          className="admin-input"
          value={data.meetTheMaker.images.mobile}
          onChange={(e) =>
            handleChange("meetTheMaker", "images", { mobile: e.target.value })
          }
        />
        <label className="admin-label">Paragraphs:</label>
        {data.meetTheMaker.paragraphs.map((p, i) => (
          <textarea
            key={i}
            className="admin-textarea"
            value={p}
            onChange={(e) => handleParagraphChange("meetTheMaker", i, e.target.value)}
          />
        ))}
      </section>

      <button
        className="admin-button"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
     </div>
  );
}
