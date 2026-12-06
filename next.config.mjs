/** @type {import('next').NextConfig} */
const nextConfig = {
  // "export" builds plain HTML/CSS/JS files, so the site can be hosted
  // anywhere (Vercel, Netlify, GitHub Pages) without a server.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
