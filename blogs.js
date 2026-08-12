/* ========================================
   NEKSUS BLOGS — Firebase Firestore Data Layer
   ======================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  orderBy,
  query
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBP2PEZw4GzRCW_M5tkpzAxYlLElD3OZcs",
  authDomain: "neksus-bf562.firebaseapp.com",
  projectId: "neksus-bf562",
  storageBucket: "neksus-bf562.firebasestorage.app",
  messagingSenderId: "709637132392",
  appId: "1:709637132392:web:da1052074262b4f308abdd",
  measurementId: "G-ZKNVD17YS4"
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);
const COLLECTION = 'blogs';

/* ── Helpers ── */
function generateId() {
  return 'blog_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getCategoryColor(cat) {
  const map = {
    'Development': '#3b82f6',
    'Marketing':   '#10b981',
    'Design':      '#f59e0b',
    'News':        '#983e97',
  };
  return map[cat] || '#983e97';
}

function createNew() {
  return {
    id: generateId(),
    category: '',
    title: '',
    image: '',
    summary: '',
    sections: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

/* ── Firestore CRUD ── */
async function getAll() {
  try {
    const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => d.data());
  } catch (e) {
    console.error('getAll error:', e);
    return [];
  }
}

async function getById(id) {
  try {
    const snap = await getDoc(doc(db, COLLECTION, id));
    return snap.exists() ? snap.data() : null;
  } catch (e) {
    console.error('getById error:', e);
    return null;
  }
}

async function save(blog) {
  try {
    blog.updatedAt = new Date().toISOString();
    await setDoc(doc(db, COLLECTION, blog.id), blog);
    return blog;
  } catch (e) {
    console.error('save error:', e);
    throw e;
  }
}

async function remove(id) {
  try {
    await deleteDoc(doc(db, COLLECTION, id));
  } catch (e) {
    console.error('remove error:', e);
    throw e;
  }
}

async function seedIfEmpty() {
  try {
    const snap = await getDocs(collection(db, COLLECTION));
    if (!snap.empty) return;
    const demos = [
      {
        id: 'demo_1', category: 'Development',
        title: 'How to Build a High-Performance Website in 2025',
        image: '',
        summary: 'Modern web performance is more than page speed. We break down the pillars of a truly fast, scalable website.',
        sections: [
          { id: 's1', header: 'Why Performance Still Matters', content: [
            { type: 'paragraph', text: 'Users expect sub-second interactions. Every 100ms of latency costs conversion rates.' },
            { type: 'bullets', items: ['Core Web Vitals directly affect Google ranking', 'Mobile users on slow connections are a major audience', 'Perceived speed drives user trust'] }
          ]},
          { id: 's2', header: 'Key Strategies', content: [
            { type: 'paragraph', text: 'From server-side rendering to intelligent caching, the modern stack offers many tools.' },
            { type: 'bullets', items: ['Use edge functions for dynamic content', 'Implement aggressive image optimisation', 'Adopt component-level code splitting'] }
          ]}
        ],
        createdAt: new Date(Date.now() - 7*86400000).toISOString(),
        updatedAt: new Date(Date.now() - 7*86400000).toISOString(),
      },
      {
        id: 'demo_2', category: 'Marketing',
        title: 'The Anatomy of a Scroll-Stopping Social Ad',
        image: '',
        summary: 'We dissect what makes creatives stop thumbs and drive clicks in a saturated feed.',
        sections: [
          { id: 's1', header: 'Hook in the First Frame', content: [
            { type: 'paragraph', text: 'You have approximately 1.7 seconds to earn attention. The first frame must communicate value instantly.' }
          ]}
        ],
        createdAt: new Date(Date.now() - 3*86400000).toISOString(),
        updatedAt: new Date(Date.now() - 3*86400000).toISOString(),
      },
      {
        id: 'demo_3', category: 'Design',
        title: "Dark Mode Done Right: A Designer's Checklist",
        image: '',
        summary: 'A practical checklist to ensure your dark UI is beautiful, accessible, and consistent.',
        sections: [
          { id: 's1', header: 'Colour Is Everything', content: [
            { type: 'paragraph', text: 'Do not simply invert your light palette. Dark mode needs its own colour system.' },
            { type: 'bullets', items: ['Use slightly desaturated colours on dark backgrounds', 'Ensure text contrast ratio is at least 4.5:1', 'Avoid pure black — use very dark grey'] }
          ]}
        ],
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 'demo_4', category: 'News',
        title: 'NeksusTeam Expands Service Offering for 2025',
        image: '',
        summary: 'AI-powered marketing automation and expanded mobile development capabilities are now available.',
        sections: [
          { id: 's1', header: "What's New", content: [
            { type: 'paragraph', text: 'NeksusTeam is proud to launch two new service lines that directly respond to client demand.' },
            { type: 'bullets', items: ['AI-powered marketing automation', 'Cross-platform mobile development (React Native)', 'Dedicated account manager for all plans'] }
          ]}
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ];
    await Promise.all(demos.map(d => setDoc(doc(db, COLLECTION, d.id), d)));
  } catch (e) {
    console.error('seedIfEmpty error:', e);
  }
}

window.NeksusBlogs = { getAll, getById, save, remove, generateId, createNew, seedIfEmpty, formatDate, getCategoryColor };
export { getAll, getById, save, remove, generateId, createNew, seedIfEmpty, formatDate, getCategoryColor };