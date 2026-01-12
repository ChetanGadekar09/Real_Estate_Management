<script setup lang="ts">
/* LOGIC REMAINS 100% UNTOUCHED PER YOUR REQUEST */
import { ref, onMounted } from "vue";
const properties = ref<any[]>([]);
const editingId = ref<number | null>(null);
const loading = ref(false);
const aiLoading = ref(false);
const form = ref({ title: "", location: "", price: "", bhk: "", area: "", description: "", image_url: "" });

const fetchProperties = async () => {
  const res = await fetch("http://localhost:5000/api/properties");
  const data = await res.json();
  if (data.success) properties.value = data.data;
};

const saveProperty = async () => {
  loading.value = true;
  const url = editingId.value ? `http://localhost:5000/api/properties/${editingId.value}` : "http://localhost:5000/api/properties";
  const method = editingId.value ? "PUT" : "POST";
  await fetch(url, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
    body: JSON.stringify(form.value)
  });
  resetForm();
  fetchProperties();
  loading.value = false;
};

const generateDescription = async () => {
  aiLoading.value = true;
  const res = await fetch("http://localhost:5000/api/ai/generate-description", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form.value)
  });
  const data = await res.json();
  if (data.success) form.value.description = data.description;
  aiLoading.value = false;
};

const editProperty = (p: any) => {
  editingId.value = p.id;
  form.value = { ...p };
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const deleteProperty = async (id: number) => {
  if (!confirm("Delete this property?")) return;
  await fetch(`http://localhost:5000/api/properties/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` }
  });
  fetchProperties();
};

const resetForm = () => {
  editingId.value = null;
  form.value = { title: "", location: "", price: "", bhk: "", area: "", description: "", image_url: "" };
};

const goToDashboard = () => { window.location.href = "/admin/dashboard"; };
const logout = () => { localStorage.removeItem("admin_token"); window.location.href = "/admin/login"; };
onMounted(fetchProperties);
</script>

<template>
  <div class="admin-layout">
    <nav class="top-nav">
      <div class="nav-container">
        <div class="brand">Inventory <span class="highlight">Control</span></div>
        <div class="nav-actions">
          <button class="nav-link" @click="goToDashboard">Dashboard</button>
          <button class="btn-logout" @click="logout">Sign Out</button>
        </div>
      </div>
    </nav>

    <main class="container">
      <header class="page-header">
        <div class="header-text">
          <h1>Property Registry</h1>
          <p>Manage and update your real estate portfolio</p>
        </div>
        <div class="stats-badge">
          <span class="pulse"></span>
          {{ properties.length }} Active Listings
        </div>
      </header>

      <section :class="['form-container', { 'is-editing': editingId }]">
        <div class="form-header">
          <div class="form-title">
            <span class="icon">{{ editingId ? '✍️' : '🏠' }}</span>
            <h3>{{ editingId ? "Edit Property Details" : "Create New Listing" }}</h3>
          </div>
          <button v-if="editingId" class="btn-cancel-top" @click="resetForm">Exit Edit Mode</button>
        </div>

        <form @submit.prevent="saveProperty" class="property-form">
          <div class="form-grid">
            <div class="field">
              <label>Property Title</label>
              <input v-model="form.title" placeholder="e.g. Skyline Residency" required />
            </div>
            <div class="field">
              <label>Location</label>
              <input v-model="form.location" placeholder="e.g. Mumbai, BKC" required />
            </div>
            <div class="field">
              <label>Price (₹)</label>
              <input v-model="form.price" placeholder="e.g. 2.5 Cr" required />
            </div>
            <div class="field">
              <label>BHK</label>
              <input v-model="form.bhk" placeholder="3 BHK" />
            </div>
            <div class="field">
              <label>Area (sq ft)</label>
              <input v-model="form.area" placeholder="1200" />
            </div>
            <div class="field">
              <label>Image URL</label>
              <input v-model="form.image_url" placeholder="https://..." />
            </div>
          </div>

          <div class="field full-width">
            <div class="label-with-action">
              <label>Detailed Description</label>
              <button type="button" class="ai-button" @click="generateDescription" :disabled="aiLoading">
                <span v-if="!aiLoading">✨ AI Generate</span>
                <span v-else class="loader-text">AI is writing...</span>
              </button>
            </div>
            <textarea v-model="form.description" rows="5" placeholder="Enter architectural details and amenities..."></textarea>
          </div>

          <div class="form-footer">
            <button type="submit" class="btn-submit" :disabled="loading">
              {{ editingId ? "Save Changes" : "Publish Listing" }}
            </button>
          </div>
        </form>
      </section>

      <section class="table-container">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Property Details</th>
                <th>Location</th>
                <th>Pricing</th>
                <th class="text-right">Manage</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in properties" :key="p.id" class="table-row">
                <td>
                  <div class="property-cell">
                    <div class="property-avatar">{{ p.title.charAt(0) }}</div>
                    <span class="property-name">{{ p.title }}</span>
                  </div>
                </td>
                <td><span class="location-tag">{{ p.location }}</span></td>
                <td><span class="price-text">₹{{ p.price }}</span></td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" @click="editProperty(p)">Edit</button>
                    <button class="btn-delete" @click="deleteProperty(p.id)">Delete</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

:host { --primary: #6366f1; --primary-dark: #4f46e5; --dark: #0f172a; --gray-bg: #f8fafc; --border: #e2e8f0; }

.admin-layout { min-height: 100vh; background: #f4f7fe; font-family: 'Plus Jakarta Sans', sans-serif; color: #1e293b; }

/* Navigation */
.top-nav { background: #0f172a; color: white; padding: 0.75rem 2rem; position: sticky; top: 0; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.nav-container { max-width: 1300px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
.brand { font-weight: 800; font-size: 1.25rem; letter-spacing: -0.5px; }
.highlight { color: #818cf8; }
.nav-actions { display: flex; gap: 1.5rem; align-items: center; }
.nav-link { background: transparent; border: none; color: #94a3b8; font-weight: 600; cursor: pointer; transition: 0.2s; }
.nav-link:hover { color: white; }
.btn-logout { background: rgba(239, 68, 68, 0.1); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.2); padding: 0.5rem 1rem; border-radius: 8px; font-weight: 700; cursor: pointer; }

/* Layout */
.container { max-width: 1100px; margin: 2rem auto; padding: 0 1.5rem; }

/* Header */
.page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2.5rem; }
.header-text h1 { font-size: 1.875rem; font-weight: 800; color: #0f172a; margin: 0; }
.header-text p { color: #64748b; margin: 0.25rem 0 0; }
.stats-badge { background: white; padding: 0.75rem 1.25rem; border-radius: 12px; font-weight: 700; font-size: 0.875rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); display: flex; align-items: center; gap: 8px; }
.pulse { width: 8px; height: 8px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); animation: pulse 2s infinite; }

/* Form Card */
.form-container { background: white; border-radius: 20px; padding: 2rem; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.05); border: 1px solid var(--border); transition: 0.3s ease; }
.form-container.is-editing { border: 2px solid #6366f1; transform: scale(1.01); }
.form-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; border-bottom: 1px solid #f1f5f9; padding-bottom: 1rem; }
.form-title { display: flex; align-items: center; gap: 12px; }
.form-title h3 { font-size: 1.25rem; font-weight: 700; margin: 0; }
.btn-cancel-top { color: #ef4444; background: none; border: none; font-weight: 700; cursor: pointer; font-size: 0.8rem; text-transform: uppercase; }

.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.field label { display: block; font-size: 0.75rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; }
input, textarea { width: 100%; padding: 0.8rem 1rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-family: inherit; transition: all 0.2s; background: #fcfdfe; }
input:focus, textarea:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1); background: white; }

.label-with-action { display: flex; justify-content: space-between; align-items: center; }
.ai-button { background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe; padding: 0.4rem 0.8rem; border-radius: 8px; font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: 0.2s; }
.ai-button:hover { background: #e0e7ff; }

.form-footer { margin-top: 2rem; display: flex; justify-content: flex-end; }
.btn-submit { background: #0f172a; color: white; border: none; padding: 1rem 2.5rem; border-radius: 12px; font-weight: 700; cursor: pointer; transition: 0.3s; width: 100%; max-width: 250px; font-size: 1rem; }
.btn-submit:hover { background: #6366f1; transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3); }

/* Table */
.table-container { margin-top: 3rem; }
.table-wrapper { background: white; border-radius: 20px; overflow: hidden; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
table { width: 100%; border-collapse: collapse; }
th { text-align: left; padding: 1.25rem; background: #f8fafc; font-size: 0.75rem; font-weight: 800; color: #64748b; text-transform: uppercase; border-bottom: 1px solid var(--border); }
.table-row { transition: 0.2s; border-bottom: 1px solid #f1f5f9; }
.table-row:hover { background: #fcfdfe; }
td { padding: 1.25rem; vertical-align: middle; }

.property-cell { display: flex; align-items: center; gap: 12px; }
.property-avatar { width: 40px; height: 40px; background: #e0e7ff; color: #4338ca; display: flex; align-items: center; justify-content: center; border-radius: 10px; font-weight: 800; }
.property-name { font-weight: 700; color: #1e293b; }
.location-tag { color: #64748b; font-size: 0.875rem; }
.price-text { color: #059669; font-weight: 800; }

.action-buttons { display: flex; gap: 8px; justify-content: flex-end; }
.btn-edit { background: #f0fdf4; color: #166534; border: none; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 700; cursor: pointer; }
.btn-delete { background: #fef2f2; color: #991b1b; border: none; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 700; cursor: pointer; }
.btn-edit:hover { background: #dcfce7; }
.btn-delete:hover { background: #fee2e2; }

@keyframes pulse {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(34, 197, 94, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
}

@media (max-width: 768px) {
  .form-grid { grid-template-columns: 1fr; }
  .page-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
  .btn-submit { max-width: 100%; }
}
</style>