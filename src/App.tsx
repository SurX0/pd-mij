/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Mic2, 
  Play, 
  Instagram, 
  Twitter, 
  Mail, 
  ArrowRight, 
  ChevronRight,
  Headphones,
  Calendar,
  Clock,
  Youtube,
  Music2,
  Send,
  UserPlus
} from "lucide-react";

const episodes = []; // Removed content as requested

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-accent/20 selection:text-brand-accent">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-ink/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mic2 className="w-6 h-6 text-brand-accent" />
            <span className="text-xl font-serif font-bold tracking-tight">podcast-mijlociu</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-brand-ink/60">
            <a href="#about" className="hover:text-brand-accent transition-colors">Despre</a>
            <a href="#join" className="hover:text-brand-accent transition-colors">Participă</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a>
          </div>
          <button className="bg-brand-accent text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-ink transition-all duration-300 shadow-lg shadow-brand-accent/10">
            Ascultă acum
          </button>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                  </span>
                  Nou episod disponibil
                </div>
                <h1 className="text-7xl md:text-8xl font-serif leading-[0.9] mb-8">
                  Povești reale, <br />
                  <span className="italic text-brand-accent">oameni ca tine.</span>
                </h1>
                <p className="text-xl text-brand-muted max-w-lg mb-10 leading-relaxed">
                  Un podcast despre viața, provocările și victoriile clasei de mijloc din România. Găzduit cu drag de Mihaela Diana Mihai.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center gap-3 bg-brand-ink text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform">
                    <Play className="w-5 h-5 fill-current" />
                    Ultimul episod
                  </button>
                  <button className="flex items-center gap-3 border border-brand-ink/20 px-8 py-4 rounded-full font-medium hover:bg-brand-ink/5 transition-colors">
                    Toate platformele
                  </button>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative z-10">
                  <img 
                    src="https://picsum.photos/seed/podcast-host/800/1000" 
                    alt="Mihaela Diana Mihai" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/60 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 text-white">
                    <p className="text-sm uppercase tracking-widest opacity-80 mb-1">Gazda ta</p>
                    <h3 className="text-3xl font-serif">Mihaela Diana Mihai</h3>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-accent/5 rounded-full blur-3xl"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats / Platforms */}
        <section className="py-12 border-y border-brand-ink/5 bg-white/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale">
              <div className="flex items-center gap-2">
                <Music2 className="w-6 h-6" />
                <span className="text-xl font-serif font-bold italic">Spotify</span>
              </div>
              <div className="flex items-center gap-2">
                <Youtube className="w-6 h-6" />
                <span className="text-xl font-serif font-bold italic">YouTube</span>
              </div>
              <div className="flex items-center gap-2">
                <Music2 className="w-6 h-6" />
                <span className="text-xl font-serif font-bold italic">TikTok</span>
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="w-6 h-6" />
                <span className="text-xl font-serif font-bold italic">Instagram</span>
              </div>
            </div>
          </div>
        </section>

        {/* Join Us Section */}
        <section id="join" className="py-32">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-accent/10 text-brand-accent mb-8">
              <UserPlus className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-serif mb-6">Vrei să faci parte din podcast mijlociu?</h2>
            <p className="text-brand-muted text-lg mb-12 leading-relaxed">
              Te invit să completezi formularul de mai jos dacă ai o poveste interesantă de împărtășit sau dacă vrei să propui un subiect de discuție. Vocea ta contează!
            </p>
            
            <form className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl shadow-brand-ink/5 border border-brand-ink/5 text-left space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-1">Nume complet</label>
                  <input 
                    type="text" 
                    placeholder="Ion Popescu" 
                    className="w-full bg-brand-bg border border-brand-ink/5 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="ion@exemplu.ro" 
                    className="w-full bg-brand-bg border border-brand-ink/5 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted ml-1">Povestea ta pe scurt</label>
                <textarea 
                  rows={4}
                  placeholder="Spune-ne câteva cuvinte despre tine..." 
                  className="w-full bg-brand-bg border border-brand-ink/5 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-brand-ink text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-brand-accent transition-colors shadow-lg shadow-brand-ink/10">
                Trimite propunerea
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 bg-brand-ink text-white rounded-[60px] mx-6 mb-32 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-accent)_0%,_transparent_70%)]"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-5xl font-serif mb-8 leading-tight">
                  De ce <span className="italic text-brand-accent">podcast-mijlociu</span>?
                </h2>
                <div className="space-y-6 text-lg text-white/70 leading-relaxed">
                  <p>
                    Clasa de mijloc este motorul societății, dar poveștile noastre sunt rareori spuse cu onestitate. Suntem cei care muncesc, cei care visează la mai bine, cei care navighează între responsabilități și dorința de împlinire personală.
                  </p>
                  <p>
                    Acest podcast s-a născut din dorința de a crea un spațiu unde să vorbim despre ce contează cu adevărat pentru noi: de la cum ne gestionăm timpul și banii, până la cum ne păstrăm sănătatea mentală într-o lume tot mai rapidă.
                  </p>
                  <p>
                    Sunt Mihaela Diana Mihai și te invit să asculți poveștile unor oameni ca tine, care reușesc să facă lucruri extraordinare în viața de zi cu zi.
                  </p>
                </div>
                <div className="mt-12 flex items-center gap-6">
                  <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                      <img 
                        key={i}
                        src={`https://i.pravatar.cc/100?img=${i+10}`} 
                        className="w-12 h-12 rounded-full border-2 border-brand-ink" 
                        alt="Listener"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <p className="text-sm font-medium">Alătură-te ca ascultător.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                    <Headphones className="w-8 h-8 text-brand-accent mb-4" />
                    <h4 className="text-xl font-serif mb-2">Audio HD</h4>
                    <p className="text-sm text-white/50">Calitate premium pentru o experiență imersivă.</p>
                  </div>
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                    <Mic2 className="w-8 h-8 text-brand-accent mb-4" />
                    <h4 className="text-xl font-serif mb-2">Invitați Reali</h4>
                    <p className="text-sm text-white/50">Oameni din diverse domenii cu povești autentice.</p>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                    <Calendar className="w-8 h-8 text-brand-accent mb-4" />
                    <h4 className="text-xl font-serif mb-2">Săptămânal</h4>
                    <p className="text-sm text-white/50">Episoade noi în fiecare vineri dimineață.</p>
                  </div>
                  <div className="bg-brand-accent p-8 rounded-3xl">
                    <h4 className="text-xl font-serif mb-2 text-white">Newsletter</h4>
                    <p className="text-sm text-white/80 mb-4">Primește rezumatul și resursele fiecărui episod.</p>
                    <div className="relative">
                      <input 
                        type="email" 
                        placeholder="Email-ul tău" 
                        className="w-full bg-white/20 border-none rounded-xl px-4 py-2 text-sm placeholder:text-white/50 focus:ring-2 focus:ring-white/50 outline-none"
                      />
                      <button className="absolute right-1 top-1 bottom-1 bg-white text-brand-accent px-3 rounded-lg">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Mic2 className="w-6 h-6 text-brand-accent" />
                <span className="text-2xl font-serif font-bold tracking-tight">podcast-mijlociu</span>
              </div>
              <p className="text-brand-muted max-w-sm mb-8 leading-relaxed">
                Un proiect dedicat clasei de mijloc. Ascultă, învață și crește alături de noi în fiecare săptămână.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-brand-ink/10 flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Navigare</h4>
              <ul className="space-y-4 text-sm text-brand-muted">
                <li><a href="#" className="hover:text-brand-accent transition-colors">Acasă</a></li>
                <li><a href="#about" className="hover:text-brand-accent transition-colors">Despre noi</a></li>
                <li><a href="#join" className="hover:text-brand-accent transition-colors">Participă</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">Echipă</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-brand-muted">
                <li><a href="#" className="hover:text-brand-accent transition-colors">Termeni și condiții</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">Politică de confidențialitate</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors">Cookie-uri</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-brand-ink/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-brand-muted font-medium uppercase tracking-widest">
            <p>© 2026 Podcast Mijlociu. Toate drepturile rezervate.</p>
            <p>Creat cu ❤️ de Mihaela Diana Mihai</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
