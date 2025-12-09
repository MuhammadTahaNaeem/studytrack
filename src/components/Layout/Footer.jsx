import { Github, Heart } from 'lucide-react';
import { APP_NAME, APP_VERSION } from '../../constants/config';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="backdrop-blur-xl bg-white/5 border-t border-white/10 mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          {/* Copyright */}
          <div className="flex items-center gap-2">
            <span>© {currentYear} {APP_NAME}</span>
            <span>•</span>
            <span>v{APP_VERSION}</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
