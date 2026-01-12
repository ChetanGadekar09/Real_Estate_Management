<script setup lang="ts">
import { ref, onMounted } from "vue";

interface Property { id: number; title: string; location: string; price: string; }
interface Enquiry { 
  id: number; 
  name: string; 
  email: string; 
  phone: string; 
  message: string; 
  property_title: string;
  contacted?: boolean; // Local UI state
}

const properties = ref<Property[]>([]);
const enquiries = ref<Enquiry[]>([]);

const fetchProperties = async () => {
  const res = await fetch("http://localhost:5000/api/properties");
  const data = await res.json();
  if (data.success) properties.value = data.data;
};

const fetchEnquiries = async () => {
  const res = await fetch("http://localhost:5000/api/enquiries");
  const data = await res.json();
  if (data.success) {
    // Initialize contacted status as false for the UI
    enquiries.value = data.data.map((e: Enquiry) => ({ ...e, contacted: false }));
  }
};

const deleteEnquiry = async (id: number) => {
  if (!confirm("Are you sure you want to delete this enquiry? This action cannot be undone.")) return;
  
  try {
    const res = await fetch(`http://localhost:5000/api/enquiries/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("admin_token")}`
      }
    });
    const data = await res.json();
    if (data.success) {
      enquiries.value = enquiries.value.filter(e => e.id !== id);
    }
  } catch (err) {
    console.error("Failed to delete enquiry", err);
  }
};

const toggleContacted = (id: number) => {
  const enquiry = enquiries.value.find(e => e.id === id);
  if (enquiry) {
    enquiry.contacted = !enquiry.contacted;
  }
};

const logout = () => { localStorage.removeItem("admin_token"); location.href = "/admin/login"; };
const goToHome = () => { location.href = "/"; };

onMounted(() => { fetchProperties(); fetchEnquiries(); });
</script>

<template>
  <div class="admin-layout">
    <nav class="navbar">
      <div class="nav-container">
        <div class="brand">
          <span class="brand-top">ADMIN<span class="text-highlight">DASHBOARD</span></span>
          <span class="brand-sub">ESTATE MANAGER</span>
        </div>
        <div class="nav-actions">
          <button class="nav-btn-alt" @click="goToHome">View Site</button>
          <button class="nav-btn-danger" @click="logout">Logout</button>
        </div>
      </div>
    </nav>

    <main class="dashboard-content">
      <header class="content-header">
        <div>
          <span class="subtitle">Overview</span>
          <h1>Customer Enquiries</h1>
        </div>
        <button class="btn-primary" @click="$router.push('/admin/properties')">
          Manage Properties
        </button>
      </header>

      <div v-if="enquiries.length === 0" class="empty-state">
        <div class="empty-icon">📭</div>
        <p>No enquiries found in the database.</p>
      </div>

      <div class="enquiry-grid">
        <div v-for="e in enquiries" :key="e.id" class="enquiry-card" :class="{ 'is-contacted': e.contacted }">
          <div class="card-header-top">
            <div class="card-tag">{{ e.property_title }}</div>
            <div class="status-indicator" :class="e.contacted ? 'status-green' : 'status-amber'">
              {{ e.contacted ? 'Contacted' : 'Pending' }}
            </div>
          </div>

          <h3>{{ e.name }}</h3>
          
          <div class="contact-details">
            <div class="detail-item">
              <span class="label">EMAIL</span>
              <span class="val">{{ e.email }}</span>
            </div>
            <div class="detail-item">
              <span class="label">PHONE</span>
              <span class="val">{{ e.phone }}</span>
            </div>
          </div>

          <div class="message-text">
            <span class="label">MESSAGE</span>
            <p>"{{ e.message }}"</p>
          </div>

          <div class="card-footer-actions">
            <button 
              @click="toggleContacted(e.id)" 
              class="btn-status"
              :class="e.contacted ? 'btn-undo' : 'btn-check'"
            >
              {{ e.contacted ? 'Mark as Pending' : 'Mark Contacted' }}
            </button>
            <button @click="deleteEnquiry(e.id)" class="btn-delete-icon" title="Delete Enquiry">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-layout { min-height: 100vh; background: #fafbfc; font-family: 'Plus Jakarta Sans', sans-serif; padding-top: 100px; padding-bottom: 100px; }

/* Navbar logic same as previous */
.navbar { position: fixed; top: 0; width: 100%; z-index: 1000; background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(15px); border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
.nav-container { max-width: 1300px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 15px 40px; }
.brand { display: flex; flex-direction: column; }
.brand-top { font-weight: 800; font-size: 1.1rem; color: #1e1b4b; }
.text-highlight { color: #6366f1; }
.brand-sub { font-size: 9px; letter-spacing: 2px; color: #6366f1; font-weight: 700; }

.nav-actions { display: flex; gap: 12px; }
.nav-btn-alt { background: #f1f5f9; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; font-size: 12px; cursor: pointer; }
.nav-btn-danger { background: #fee2e2; color: #ef4444; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; font-size: 12px; cursor: pointer; }

.dashboard-content { max-width: 1200px; margin: 0 auto; padding: 0 40px; }
.content-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; }
.subtitle { color: #6366f1; font-weight: 800; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }
h1 { font-size: 2.2rem; font-weight: 800; color: #1e1b4b; }

.btn-primary { padding: 14px 28px; background: #6366f1; color: white; border: none; border-radius: 12px; font-weight: 700; cursor: pointer; transition: 0.3s; }
.btn-primary:hover { background: #4f46e5; box-shadow: 0 10px 20px rgba(99, 102, 241, 0.2); }

.enquiry-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 25px; }

/* Enquiry Card Styles */
.enquiry-card { 
  background: white; 
  padding: 30px; 
  border-radius: 24px; 
  border: 1px solid #f1f5f9; 
  transition: all 0.3s ease; 
  position: relative;
}
.enquiry-card.is-contacted { opacity: 0.7; border-color: #e2e8f0; background: #fcfdfe; }

.card-header-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.card-tag { background: #f1f5f9; color: #1e1b4b; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 800; }

.status-indicator { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 4px 8px; border-radius: 4px; }
.status-amber { background: #fffbeb; color: #b45309; }
.status-green { background: #ecfdf5; color: #059669; }

h3 { margin-bottom: 15px; color: #1e1b4b; font-weight: 800; font-size: 1.3rem; }

.contact-details { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
.detail-item { display: flex; flex-direction: column; gap: 2px; }
.label { font-size: 9px; font-weight: 800; color: #94a3b8; letter-spacing: 1px; }
.val { font-size: 14px; color: #475569; font-weight: 600; }

.message-text { padding: 15px; background: #f8fafc; border-radius: 12px; margin-bottom: 25px; }
.message-text p { font-size: 13px; color: #475569; line-height: 1.6; margin-top: 5px; font-style: italic; }

.card-footer-actions { display: flex; gap: 10px; padding-top: 20px; border-top: 1px solid #f1f5f9; }

.btn-status { flex: 1; padding: 10px; border-radius: 10px; font-weight: 700; font-size: 12px; cursor: pointer; border: none; transition: 0.2s; }
.btn-check { background: #1e1b4b; color: white; }
.btn-undo { background: #f1f5f9; color: #64748b; }

.btn-delete-icon { 
  width: 40px; 
  height: 40px; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  background: #fee2e2; 
  color: #ef4444; 
  border: none; 
  border-radius: 10px; 
  cursor: pointer;
  transition: 0.2s;
}
.btn-delete-icon:hover { background: #ef4444; color: white; }

.empty-state { text-align: center; padding: 100px 0; color: #94a3b8; }
.empty-icon { font-size: 4rem; margin-bottom: 20px; }
</style>