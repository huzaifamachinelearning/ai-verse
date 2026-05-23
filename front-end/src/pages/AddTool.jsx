import { useState } from "react";
import axios from 'axios'

export default function AddTool() {
  const [form, setForm] = useState({
    name: "",
    url: "",
    overview: "",
    logo: "",
    video: "",
    pricingPlan: "",
    tags: [""],
    category: "",
    specialCategory: "",
    specialSubcategory: "",
    socialMediaLinks: [
  { youtube: "" },
  { github: "" },
  { instagram: "" },
  { linkedin: "" },
  { twitterx: "" },
  { tiktok: "" }
],

    features: [{ title: "", description: "" }],
    pros: [""],
    cons: [""],
    uses: [{ name: "", description: "" }],
    pricing: [{ planTitle: "", description: "" }],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // For array fields
  const handleArrayChange = (index, field, value, arrayName) => {
    const copy = [...form[arrayName]];
    copy[index][field] = value;
    setForm({ ...form, [arrayName]: copy });
  };

  const handleSimpleArrayChange = (index, value, arrayName) => {
    const copy = [...form[arrayName]];
    copy[index] = value;
    setForm({ ...form, [arrayName]: copy });
  };

  const addArrayItem = (arrayName, emptyObj) => {
    setForm({ ...form, [arrayName]: [...form[arrayName], emptyObj] });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting:", form);
    try {
            axios.post("http://localhost:5000/api/tools/add", form)

    } catch (error) {
        console.log(error)
        
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", outline:"solid", flexDirection: "column", gap: "14px", maxWidth: "600px",marginTop:"200px" }} >
      <h2>Add Tool</h2>

      <input name="name" placeholder="Name" onChange={handleChange}style={{outline:"solid"}} required />
      <input name="url" placeholder="URL" onChange={handleChange} required />
      <textarea name="overview" placeholder="Overview" onChange={handleChange} required />

      <input name="logo" placeholder="Logo URL" onChange={handleChange} required />
      <input name="video" placeholder="Video URL" onChange={handleChange} />

      <input name="pricingPlan" placeholder="Pricing Plan" onChange={handleChange} required />
      
      <input
        name="category"
        placeholder="Category"
        onChange={handleChange}
        
      />

      <input
        name="specialCategory"
        placeholder="Special Category"
        onChange={handleChange}
      />

      <input
        name="specialSubcategory"
        placeholder="Special Sub-Category"
        onChange={handleChange}
      />

      {/* TAGS */}
      <h3>Tags</h3>
      {form.tags.map((tag, i) => (
        <input
          key={i}
          placeholder="Tag"
          value={tag}
          onChange={(e) => handleSimpleArrayChange(i, e.target.value, "tags")}
        />
      ))}
      <button type="button" onClick={() => addArrayItem("tags", "")}>+ Add Tag</button>

      {/* SOCIAL MEDIA */}
     <h3>Social Media Links</h3>

<div>
  <label>YouTube:</label>
  <input
    value={form.socialMediaLinks[0].youtube}
    onChange={(e) => {
      const copy = [...form.socialMediaLinks];
      copy[0].youtube = e.target.value;
      setForm({ ...form, socialMediaLinks: copy });
    }}
  />
</div>

<div>
  <label>GitHub:</label>
  <input
    value={form.socialMediaLinks[1].github}
    onChange={(e) => {
      const copy = [...form.socialMediaLinks];
      copy[1].github = e.target.value;
      setForm({ ...form, socialMediaLinks: copy });
    }}
  />
</div>

<div>
  <label>Instagram:</label>
  <input
    value={form.socialMediaLinks[2].instagram}
    onChange={(e) => {
      const copy = [...form.socialMediaLinks];
      copy[2].instagram = e.target.value;
      setForm({ ...form, socialMediaLinks: copy });
    }}
  />
</div>

<div>
  <label>LinkedIn:</label>
  <input
    value={form.socialMediaLinks[3].linkedin}
    onChange={(e) => {
      const copy = [...form.socialMediaLinks];
      copy[3].linkedin = e.target.value;
      setForm({ ...form, socialMediaLinks: copy });
    }}
  />
</div>

<div>
  <label>Twitter/X:</label>
  <input
    value={form.socialMediaLinks[4].twitterx}
    onChange={(e) => {
      const copy = [...form.socialMediaLinks];
      copy[4].twitterx = e.target.value;
      setForm({ ...form, socialMediaLinks: copy });
    }}
  />
</div>

<div>
  <label>TikTok:</label>
  <input
    value={form.socialMediaLinks[5].tiktok}
    onChange={(e) => {
      const copy = [...form.socialMediaLinks];
      copy[5].tiktok = e.target.value;
      setForm({ ...form, socialMediaLinks: copy });
    }}
  />
</div>


      {/* FEATURES */}
      <h3>Features</h3>
      {form.features.map((f, i) => (
        <div key={i}>
          <input
            placeholder="Feature Title"
            value={f.title}
            onChange={(e) =>
              handleArrayChange(i, "title", e.target.value, "features")
            }
          />
          <input
            placeholder="Feature Description"
            value={f.description}
            onChange={(e) =>
              handleArrayChange(i, "description", e.target.value, "features")
            }
          />
        </div>
      ))}
      <button type="button" onClick={() => addArrayItem("features", { title: "", description: "" })}>
        + Add Feature
      </button>

      {/* PROS */}
      <h3>Pros</h3>
      {form.pros.map((p, i) => (
        <input
          key={i}
          placeholder="Pro"
          value={p}
          onChange={(e) => handleSimpleArrayChange(i, e.target.value, "pros")}
        />
      ))}
      <button type="button" onClick={() => addArrayItem("pros", "")}>+ Add Pro</button>

      {/* CONS */}
      <h3>Cons</h3>
      {form.cons.map((c, i) => (
        <input
          key={i}
          placeholder="Con"
          value={c}
          onChange={(e) => handleSimpleArrayChange(i, e.target.value, "cons")}
        />
      ))}
      <button type="button" onClick={() => addArrayItem("cons", "")}>+ Add Con</button>

      {/* USES */}
      <h3>Uses</h3>
      {form.uses.map((u, i) => (
        <div key={i}>
          <input
            placeholder="Use Name"
            value={u.name}
            onChange={(e) =>
              handleArrayChange(i, "name", e.target.value, "uses")
            }
          />
          <input
            placeholder="Use Description"
            value={u.description}
            onChange={(e) =>
              handleArrayChange(i, "description", e.target.value, "uses")
            }
          />
        </div>
      ))}
      <button type="button" onClick={() => addArrayItem("uses", { name: "", description: "" })}>
        + Add Use
      </button>

      {/* PRICING */}
      <h3>Pricing Plans</h3>
      {form.pricing.map((p, i) => (
        <div key={i}>
          <input
            placeholder="Plan Title"
            value={p.planTitle}
            onChange={(e) =>
              handleArrayChange(i, "planTitle", e.target.value, "pricing")
            }
          />
          <input
            placeholder="Plan Description"
            value={p.description}
            onChange={(e) =>
              handleArrayChange(i, "description", e.target.value, "pricing")
            }
          />
        </div>
      ))}
      <button type="button" onClick={() => addArrayItem("pricing", { planTitle: "", description: "" })}>
        + Add Pricing Plan
      </button>

      <button type="submit" style={{ marginTop: "20px" }}>Submit</button>
    </form>
  );
}
