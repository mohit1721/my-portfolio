/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
      cpus: 1,
    },
    images: {
      loader: 'custom',
      loaderFile: './loader.js',
      remotePatterns: [
        {
      
          protocol: "https",
          hostname: "images.pexels.com",
        },
        {
        
          protocol: "https",
          hostname: "i.ibb.co",
        },
        {
          protocol: "https",
          hostname: "res.cloudinary.com",
        },
      ],
    },
  };
  
  export default nextConfig;
  
