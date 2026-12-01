const redirects = require('./content/redirects.json');

/** Strip the trailing slash so the paths match Next's default URL format */
const toPath = path => (path === '/' ? path : path.replace(/\/+$/, ''));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  /* Merged, removed and duplicate addresses from the page review (content/redirects.json) */
  async redirects() {
    return redirects.map(({ source, destination }) => ({ source: toPath(source), destination, permanent: true }));
  },
}

module.exports = nextConfig
