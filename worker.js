export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (!pathname.startsWith('/model/') || !['GET', 'HEAD'].includes(request.method)) {
      return new Response('Not found', { status: 404 });
    }
    const target = 'https://huggingface.co/devmasterheh/Herdex/resolve/main/' + pathname.slice(7);
    const headers = {};
    const range = request.headers.get('Range');
    if (range) headers.Range = range;
    const res = await fetch(target, { method: request.method, headers });
    return new Response(res.body, res);
  },
};
