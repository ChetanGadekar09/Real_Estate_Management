<script setup lang="ts">
import { ref, onMounted } from "vue";

/* ---------- TYPES ---------- */
interface Property { id: number; title: string; location: string; price: string; bhk: string; area: string; description: string; image_url: string; }

/* ---------- STATE ---------- */
const properties = ref<Property[]>([]);
const editingId = ref<number | null>(null);
const loading = ref(false);
const form = ref({ title: "", location: "", price: "", bhk: "", area: "", description: "", image_url: "" });

/* ---------- API ---------- */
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
  resetForm(); fetchProperties(); loading.value = false;
};

const editProperty = (p: Property) => { editingId.value = p.id; form.value = { ...p }; window.scrollTo({ top: 0, behavior: 'smooth' }); };
const deleteProperty = async (id: number) => { if (!confirm("Delete this property?")) return; await fetch(`http://localhost:5000/api/properties/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` } }); fetchProperties(); };
const resetForm = () => { editingId.value = null; form.value = { title: "", location: "", price: "", bhk: "", area: "", description: "", image_url: "" }; };
const goToDashboard = () => { window.location.href = "/admin/dashboard"; };
const logout = () => { localStorage.removeItem("admin_token"); window.location.href = "/admin/login"; };

onMounted(fetchProperties);
</script>

<template>
  <div class="admin-layout">
    <div class="header-section">
      <div class="header-container">
        <h1>Inventory Management</h1>
        <div class="btn-group">
          <button class="btn-outline-dark" @click="goToDashboard">← Dashboard</button>
          <button class="btn-danger-small" @click="logout">Logout</button>
        </div>
      </div>
    </div>

    <main class="manage-content">
      <div class="form-card">
        <div class="card-header">
          <h3>{{ editingId ? 'Update Property Details' : 'Register New Property' }}</h3>
        </div>
        <form @submit.prevent="saveProperty" class="property-form">
          <div class="input-grid">
            <div class="field">
              <label>PROPERTY TITLE</label>
              <input v-model="form.title" placeholder="Ex: Luxury Villa" required />
            </div>
            <div class="field">
              <label>LOCATION</label>
              <input v-model="form.location" placeholder="Ex: Mumbai, MH" required />
            </div>
            <div class="field">
              <label>PRICE</label>
              <input v-model="form.price" placeholder="Ex: 85 Lac" required />
            </div>
            <div class="field">
              <label>BHK</label>
              <input v-model="form.bhk" placeholder="Ex: 3 BHK" />
            </div>
            <div class="field">
              <label>AREA (SQ FT)</label>
              <input v-model="form.area" placeholder="Ex: 1200" />
            </div>
            <div class="field">
              <label>IMAGE URL</label>
              <input v-model="form.image_url" placeholder="Paste link here" />
            </div>
            <div class="field full-width">
              <label>DESCRIPTION</label>
              <textarea v-model="form.description" placeholder="Tell us about the property..."></textarea>
            </div>
          </div>

          <div class="form-buttons">
            <button class="btn-submit" :disabled="loading">
              {{ editingId ? "Save Changes" : "Create Listing" }}
            </button>
            <button v-if="editingId" type="button" class="btn-cancel" @click="resetForm">Cancel</button>
          </div>
        </form>
      </div>

      <h2 class="list-title">Active Listings</h2>
      <div class="table-container">
        <div v-for="p in properties" :key="p.id" class="table-row">
          <div class="prop-main">
            <strong>{{ p.title }}</strong>
            <span>{{ p.location }} • ₹{{ p.price }}</span>
          </div>
          <div class="prop-actions">
            <button class="action-edit" @click="editProperty(p)">Edit</button>
            <button class="action-delete" @click="deleteProperty(p.id)">Delete</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-layout { background: #fafbfc; font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh; }
.header-section { background: #1e1b4b; color: white; padding: 40px 0; margin-bottom: 40px; }
.header-container { max-width: 1100px; margin: 0 auto; padding: 0 40px; display: flex; justify-content: space-between; align-items: center; }
.header-container h1 { font-weight: 800; font-size: 1.8rem; }

.btn-group { display: flex; gap: 10px; }
.btn-outline-dark { background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2); padding: 8px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; }
.btn-danger-small { background: #ef4444; color: white; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; }

.manage-content { max-width: 1100px; margin: 0 auto; padding: 0 40px 100px; }

.form-card { background: white; border-radius: 24px; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.03); border: 1px solid #f1f5f9; margin-bottom: 50px; }
.card-header h3 { margin-bottom: 30px; font-weight: 800; color: #1e1b4b; }

.input-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.field { display: flex; flex-direction: column; gap: 6px; }
.full-width { grid-column: span 2; }
.field label { font-size: 10px; font-weight: 800; color: #94a3b8; letter-spacing: 1px; }

input, textarea { padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; font-family: inherit; font-size: 14px; }
input:focus, textarea:focus { outline: none; border-color: #6366f1; background: white; }
textarea { height: 100px; resize: none; }

.form-buttons { margin-top: 30px; display: flex; gap: 12px; }
.btn-submit { background: #6366f1; color: white; border: none; padding: 14px 30px; border-radius: 10px; font-weight: 700; cursor: pointer; flex: 1; }
.btn-cancel { background: #f1f5f9; color: #64748b; border: none; padding: 14px 30px; border-radius: 10px; font-weight: 700; cursor: pointer; }

.list-title { font-weight: 800; color: #1e1b4b; margin-bottom: 20px; font-size: 1.4rem; }
.table-container { background: white; border-radius: 20px; border: 1px solid #f1f5f9; overflow: hidden; }
.table-row { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #f1f5f9; }
.table-row:last-child { border-bottom: none; }

.prop-main { display: flex; flex-direction: column; }
.prop-main strong { color: #1e1b4b; font-size: 15px; }
.prop-main span { font-size: 13px; color: #94a3b8; }

.prop-actions { display: flex; gap: 10px; }
.action-edit { background: #e0e7ff; color: #6366f1; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer; }
.action-delete { background: #fee2e2; color: #ef4444; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer; }
</style>