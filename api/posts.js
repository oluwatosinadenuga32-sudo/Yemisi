// import { put, list, del } from '@vercel/blob';
// // ===== CHANGE THE ADMIN PASSWORD HERE, then redeploy =====
// const ADMIN_PASSWORD = 'Gold-Roof-Lantern-4827-Cedar';
// // =========================================================
// const path = id => `posts/${id}.json`;
// export default async function handler(req, res) {
//   res.setHeader('Cache-Control', 'no-store');
//   if (req.method === 'GET') {
//    try {
//     const { blobs } = await list({ prefix: 'posts/' });
//     const posts = await Promise.all(blobs.map(b =>
//       fetch(`${b.url}?v=${+new Date(b.uploadedAt)}`).then(r => r.json())));
//     return res.json(posts.sort((a, b) => b.date.localeCompare(a.date)));
//    } catch (e) { return res.status(500).json({ error: 'Blob store not connected' }); }
//   }
//   if (req.method !== 'POST') return res.status(405).json({});
//   if (String(req.headers['x-password'] || '').trim() !== ADMIN_PASSWORD.trim()) {
//     await new Promise(r => setTimeout(r, 1000));
//     return res.status(401).json({});
//   }
//   const { action, id, post } = req.body;
//   const valid = v => /^\d+$/.test(v);
//   if (action === 'save') {
//     const key = valid(post.id) ? post.id : String(Date.now());
//     await put(path(key), JSON.stringify({ ...post, id: key, date: post.date || new Date().toISOString() }),
//       { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
//   }
//   if (action === 'delete' && valid(id)) {
//     const { blobs } = await list({ prefix: path(id) });
//     if (blobs.length) await del(blobs.map(b => b.url));
//   }
//   res.json({ ok: true });
// }

import { put, list, del } from '@vercel/blob';

// ===== CHANGE THE ADMIN PASSWORD HERE, then redeploy =====
const ADMIN_PASSWORD = 'Gold-Roof-Lantern-4827-Cedar';
// =========================================================

// Works with either style of Vercel Blob connection
const store = process.env.BLOB_READ_WRITE_TOKEN ? {} : { storeId: process.env.BLOB_STORE_ID };
const path = id => `posts/${id}.json`;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const { blobs } = await list({ prefix: 'posts/', ...store });
      const posts = await Promise.all(blobs.map(b =>
        fetch(`${b.url}?v=${+new Date(b.uploadedAt)}`).then(r => r.json())));
      return res.json(posts.sort((a, b) => b.date.localeCompare(a.date)));
    }
    if (req.method !== 'POST') return res.status(405).json({});
    if (String(req.headers['x-password'] || '').trim() !== ADMIN_PASSWORD.trim()) {
      await new Promise(r => setTimeout(r, 1000));
      return res.status(401).json({});
    }
    const { action, id, post } = req.body;
    const valid = v => /^\d+$/.test(v);
    if (action === 'save') {
      const key = valid(post.id) ? post.id : String(Date.now());
      await put(path(key), JSON.stringify({ ...post, id: key, date: post.date || new Date().toISOString() }),
        { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', ...store });
    }
    if (action === 'delete' && valid(id)) {
      const { blobs } = await list({ prefix: path(id), ...store });
      if (blobs.length) await del(blobs.map(b => b.url), store);
    }
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
}

