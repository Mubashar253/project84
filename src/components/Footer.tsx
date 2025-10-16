export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4 gap-4">
        <p>© {new Date().getFullYear()} Mubashar Hassan | AI Startup</p>
        <div className="flex gap-4">
          <a
            href="https://wa.me/qr/ZS4HO46H2TEEF1"
            target="_blank"
            rel="noreferrer"
            className="hover:text-green-400"
          >
            WhatsApp
          </a>
          <a
            href="https://www.instagram.com/mubasha_hassan/?utm_source=qr&r=nametag"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-400"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/share/1FHxs17RDr/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            Facebook
          </a>
          <a
            href="http://2tiktok.com/@mubashar_hassan12"
            target="_blank"
            rel="noreferrer"
            className="hover:text-red-400"
          >
            TikTok
          </a>
        </div>
      </div>
    </footer>
  );
}
