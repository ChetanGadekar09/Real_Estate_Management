<script setup lang="ts">
/* LOGIC REMAINS 100% UNTOUCHED (Added Computed Logic Only) */
import { ref, onMounted, computed } from "vue"; // Added computed
import { useRouter } from "vue-router";

const router = useRouter();
interface Enquiry {
  id: number; name: string; email: string; phone: string; message: string;
  property_title: string; contacted?: boolean; aiSummary?: string; summarizing?: boolean;
}

const enquiries = ref<Enquiry[]>([]);
const activeFilter = ref<'all' | 'pending' | 'contacted'>('all'); // State for the filter

const fetchEnquiries = async () => {
  const res = await fetch("http://localhost:5000/api/enquiries");
  const data = await res.json();
  if (data.success) {
    enquiries.value = data.data.map((e: Enquiry) => ({
      ...e, contacted: false, aiSummary: "", summarizing: false
    }));
  }
};

/* --- NEW FILTER LOGIC (FRONTEND ONLY) --- */
const filteredEnquiries = computed(() => {
  if (activeFilter.value === 'pending') {
    return enquiries.value.filter(e => !e.contacted);
  } else if (activeFilter.value === 'contacted') {
    return enquiries.value.filter(e => e.contacted);
  }
  return enquiries.value;
});

const counts = computed(() => ({
  all: enquiries.value.length,
  pending: enquiries.value.filter(e => !e.contacted).length,
  contacted: enquiries.value.filter(e => e.contacted).length
}));
/* ---------------------------------------- */

const summarizeOneEnquiry = async (enquiry: Enquiry) => {
  enquiry.summarizing = true;
  enquiry.aiSummary = "";
  try {
    const res = await fetch("http://localhost:5000/api/ai/enquiry-summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enquiries: [enquiry] })
    });
    const data = await res.json();
    if (data.success && data.summaries?.length > 0) {
      enquiry.aiSummary = data.summaries[0].summary;
    } else { enquiry.aiSummary = "AI could not analyze this enquiry."; }
  } catch (err) { enquiry.aiSummary = "AI service unavailable."; }
  finally { enquiry.summarizing = false; }
};

const deleteEnquiry = async (id: number) => {
  if (!confirm("Delete this enquiry permanently?")) return;

  try {
    const token = localStorage.getItem("admin_token");

    const res = await fetch(
      `http://localhost:5000/api/enquiries/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await res.json();

    if (data.success) {
      enquiries.value = enquiries.value.filter(e => e.id !== id);
    } else {
      alert("Delete failed on server");
    }
  } catch (err) {
    console.error("Delete failed:", err);
  }
};


const toggleContacted = (id: number) => {
  const enquiry = enquiries.value.find(e => e.id === id);
  if (enquiry) enquiry.contacted = !enquiry.contacted;
};

const logout = () => { localStorage.removeItem("admin_token"); router.push("/admin/login"); };
const goToHome = () => { router.push("/"); };
const goToManageProperties = () => { router.push("/admin/properties"); };

onMounted(fetchEnquiries);
</script>

<template>
  <div class="admin-layout">
    <nav class="dashboard-nav">
      <div class="nav-brand">
        <div class="logo-box">GC</div>
        <div>
          <span class="brand-main">Admin<span class="weight-light">Portal</span></span>
          <span class="brand-tag">INTELLIGENCE UNIT</span>
        </div>
      </div>
      <div class="nav-actions">
        <button class="btn-ghost" @click="goToHome">
          <span>Public View</span>
        </button>
        <button class="btn-logout" @click="logout">Logout</button>
      </div>
    </nav>

    <main class="dashboard-main">
      <header class="dashboard-header">
        <div class="header-text">
          <h1>Lead Management</h1>
          <p>Review and analyze incoming property enquiries</p>
        </div>
        <button class="btn-manage" @click="goToManageProperties">
          <span class="plus-icon">+</span> Manage Properties
        </button>
      </header>

      <div class="filter-bar">
        <div class="filter-tabs">
          <button 
            :class="['filter-tab', { active: activeFilter === 'all' }]" 
            @click="activeFilter = 'all'"
          >
            All Leads <span class="count-pill">{{ counts.all }}</span>
          </button>
          <button 
            :class="['filter-tab', { active: activeFilter === 'pending' }]" 
            @click="activeFilter = 'pending'"
          >
            Pending <span class="count-pill amber">{{ counts.pending }}</span>
          </button>
          <button 
            :class="['filter-tab', { active: activeFilter === 'contacted' }]" 
            @click="activeFilter = 'contacted'"
          >
            Contacted <span class="count-pill green">{{ counts.contacted }}</span>
          </button>
        </div>
        <div class="filter-status-text">
          Showing <strong>{{ filteredEnquiries.length }}</strong> enquiries
        </div>
      </div>

      <div v-if="filteredEnquiries.length === 0" class="empty-state-card">
        <div class="empty-icon">📂</div>
        <h3>No {{ activeFilter !== 'all' ? activeFilter : '' }} Enquiries</h3>
        <p>No active leads matching this category were found.</p>
      </div>

      <div class="enquiry-grid">
        <div
          v-for="e in filteredEnquiries"
          :key="e.id"
          class="enquiry-card"
          :class="{ 'contacted-card-style': e.contacted }"
        >
          <div class="card-status-bar">
            <span class="property-pill">{{ e.property_title }}</span>
            <span :class="['status-badge', e.contacted ? 'bg-green' : 'bg-amber']">
              {{ e.contacted ? 'CONTACTED' : 'NEW LEAD' }}
            </span>
          </div>

          <div class="client-profile">
            <div class="avatar-circle">{{ e.name.charAt(0) }}</div>
            <div class="client-info">
              <h3>{{ e.name }}</h3>
              <p class="client-meta">{{ e.email }} • {{ e.phone }}</p>
            </div>
          </div>

          <div class="message-container">
            <label>CLIENT MESSAGE</label>
            <div class="message-bubble">
              "{{ e.message }}"
            </div>
          </div>

          <Transition name="expand">
            <div class="ai-insight-box" v-if="e.aiSummary || e.summarizing">
              <div class="ai-header">
                <span class="ai-sparkle">✨</span>
                <strong>AI ANALYSIS</strong>
                <div v-if="e.summarizing" class="ai-loader"></div>
              </div>
              <p v-if="e.aiSummary">{{ e.aiSummary }}</p>
            </div>
          </Transition>

          <div class="card-actions">
            <button 
              class="action-btn ai-trigger" 
              @click="summarizeOneEnquiry(e)"
              :disabled="e.summarizing"
            >
              {{ e.summarizing ? 'Analyzing...' : 'AI Insights' }}
            </button>

            <button 
              class="action-btn status-trigger"
              @click="toggleContacted(e.id)"
            >
              {{ e.contacted ? 'Mark Pending' : 'Mark Done' }}
            </button>

            <button class="action-btn delete-trigger" @click="deleteEnquiry(e.id)">
              🗑️
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ... ALL PREVIOUS STYLES REMAIN ... */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');

.admin-layout { min-height: 100vh; background: #f8fafc; font-family: 'Plus Jakarta Sans', sans-serif; color: #1e293b; }

/* Filter Bar Styles */
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  background: white;
  padding: 10px 15px;
  border-radius: 18px;
  border: 1px solid #e2e8f0;
}

.filter-tabs {
  display: flex;
  gap: 10px;
}

.filter-tab {
  border: none;
  background: transparent;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  color: #64748b;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: 0.2s;
}

.filter-tab:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.filter-tab.active {
  background: #0f172a;
  color: white;
}

.count-pill {
  font-size: 11px;
  background: #f1f5f9;
  color: #475569;
  padding: 2px 8px;
  border-radius: 6px;
}

.filter-tab.active .count-pill {
  background: rgba(255,255,255,0.2);
  color: white;
}

.count-pill.amber { color: #c2410c; background: #fff7ed; }
.count-pill.green { color: #059669; background: #ecfdf5; }

.filter-status-text {
  font-size: 13px;
  color: #64748b;
}

/* Nav & Header Styles */
.dashboard-nav { background: #ffffff; padding: 15px 40px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 100; }
.nav-brand { display: flex; align-items: center; gap: 15px; }
.logo-box { width: 40px; height: 40px; background: #6366f1; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; }
.brand-main { font-weight: 800; font-size: 1.1rem; display: block; }
.weight-light { font-weight: 400; color: #64748b; }
.brand-tag { font-size: 9px; font-weight: 800; color: #6366f1; letter-spacing: 1.5px; }

.nav-actions { display: flex; gap: 15px; }
.btn-ghost { background: transparent; border: 1px solid #e2e8f0; padding: 8px 16px; border-radius: 10px; font-weight: 600; cursor: pointer; transition: 0.2s; }
.btn-ghost:hover { background: #f1f5f9; }
.btn-logout { background: #fee2e2; color: #ef4444; border: none; padding: 8px 16px; border-radius: 10px; font-weight: 700; cursor: pointer; }

.dashboard-main { max-width: 1400px; margin: 40px auto; padding: 0 40px; }
.dashboard-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; }
.header-text h1 { font-size: 2.2rem; font-weight: 800; letter-spacing: -1px; margin-bottom: 5px; }
.header-text p { color: #64748b; font-size: 1rem; }
.btn-manage { background: #0f172a; color: white; border: none; padding: 12px 24px; border-radius: 14px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: 0.3s; }
.btn-manage:hover { background: #6366f1; transform: translateY(-2px); }

/* Enquiry Cards */
.enquiry-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 30px; }
.enquiry-card { background: white; border-radius: 24px; padding: 30px; border: 1px solid #e2e8f0; transition: 0.3s; position: relative; }
.enquiry-card:hover { transform: translateY(-5px); border-color: #cbd5e1; box-shadow: 0 20px 40px -10px rgba(0,0,0,0.05); }

/* Fade out contacted cards slightly to emphasize new ones */
.contacted-card-style {
  opacity: 0.8;
  border-left: 6px solid #10b981;
}

.card-status-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; }
.property-pill { background: #f1f5f9; color: #475569; padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 700; }
.status-badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 6px; }
.bg-amber { background: #fff7ed; color: #c2410c; }
.bg-green { background: #ecfdf5; color: #059669; }

.client-profile { display: flex; align-items: center; gap: 15px; margin-bottom: 25px; }
.avatar-circle { width: 50px; height: 50px; background: #e0e7ff; color: #4338ca; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.2rem; }
.client-info h3 { margin: 0; font-size: 1.1rem; font-weight: 700; }
.client-meta { font-size: 12px; color: #64748b; margin: 2px 0 0; }

.message-container label { font-size: 9px; font-weight: 800; color: #94a3b8; display: block; margin-bottom: 8px; letter-spacing: 0.5px; }
.message-bubble { background: #f8fafc; padding: 15px; border-radius: 15px; font-size: 14px; line-height: 1.5; font-style: italic; color: #334155; }

.ai-insight-box { margin-top: 20px; background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border: 1px solid #ddd6fe; padding: 18px; border-radius: 18px; position: relative; }
.ai-header { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.ai-header strong { font-size: 11px; letter-spacing: 1px; color: #6d28d9; }
.ai-insight-box p { font-size: 13px; color: #4c1d95; line-height: 1.5; margin: 0; font-weight: 500; }

.card-actions { margin-top: 30px; display: flex; gap: 12px; }
.action-btn { flex: 1; padding: 10px; border-radius: 12px; font-weight: 700; font-size: 12px; cursor: pointer; border: 1px solid transparent; transition: 0.2s; }
.ai-trigger { background: #1e1b4b; color: white; }
.ai-trigger:hover { background: #6366f1; }
.status-trigger { background: #f1f5f9; color: #475569; }
.status-trigger:hover { background: #e2e8f0; }
.delete-trigger { flex: 0 0 45px; background: transparent; border: 1px solid #fee2e2; }
.delete-trigger:hover { background: #fee2e2; }

.expand-enter-active, .expand-leave-active { transition: all 0.3s ease; max-height: 200px; opacity: 1; }
.expand-enter-from, .expand-leave-to { max-height: 0; opacity: 0; overflow: hidden; }

.empty-state-card { text-align: center; padding: 80px; background: white; border-radius: 40px; border: 2px dashed #e2e8f0; }
.empty-icon { font-size: 3rem; margin-bottom: 20px; }
</style>