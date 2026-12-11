// GET  /api/content  -> { setup, content }   (Customer Care pages + contact details)
// POST /api/content  -> { content }          saves the whole content object
import { hasStorage, isAuthed, readContent, writeContent, cleanContent, send } from './_store.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      if (!hasStorage()) return send(res, 200, { setup: false, content: null });
      const content = await readContent();
      const cache = req.query?.fresh ? 'no-store' : 'public, s-maxage=30, stale-while-revalidate=600';
      return send(res, 200, { setup: true, content }, cache);
    }
    if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
    if (!hasStorage()) return send(res, 503, { error: 'Storage is not connected yet' });
    if (!isAuthed(req)) return send(res, 401, { error: 'Wrong passcode' });
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    return send(res, 200, { content: await writeContent(cleanContent(body.content)) });
  } catch (err) {
    return send(res, 400, { error: err.message || 'Something went wrong' });
  }
}
