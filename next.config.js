const redirects = require('./content/redirects.json');

/** Strip the trailing slash so the paths match Next's default URL format */
const toPath = path => (path === '/' ? path : path.replace(/\/+$/, ''));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  /* Merged, removed and duplicate addresses from the page review (content/redirects.json). Pages hidden for now
     (reason "hidden") redirect temporarily, so browsers and search engines don't remember it when they come back */
  async redirects() {
    return redirects.map(({ source, destination, reason }) => ({ source: toPath(source), destination, permanent: reason !== 'hidden' }));
  },
}

module.exports = nextConfig
