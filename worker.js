// Serves the CV from R2 on the site's own domain; everything else is a static asset.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/cv') return env.ASSETS.fetch(request);

    const cv = await env.CV_BUCKET.get('cv.pdf');
    if (!cv) return new Response('CV not found', { status: 404 });

    const disposition = url.searchParams.has('download') ? 'attachment' : 'inline';
    return new Response(cv.body, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${disposition}; filename="Viet-Xuan-Nguyen-CV.pdf"`,
        // Recruiters must get the new CV right after it is replaced.
        'Cache-Control': 'no-cache',
      },
    });
  },
};
