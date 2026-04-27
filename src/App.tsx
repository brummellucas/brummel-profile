/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import profileImg from "./1729043320744.jfif";
import { motion } from "motion/react";
import { 
  Terminal, 
  Coffee, 
  Database, 
  Zap, 
  Code2, 
  Layout, 
  History, 
  Users, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Briefcase, 
  GraduationCap,
  Download,
  ChevronRight
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 border-b border-outline-variant/20 bg-surface/80 backdrop-blur-md shadow-2xl shadow-black/40">
        <div className="flex justify-between items-center h-16 px-8 max-w-7xl mx-auto">
          <span className="text-xl font-bold text-on-surface font-display tracking-tight text-shadow-sm shadow-tertiary/10">
            Brummel Cunha
          </span>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#about" className="text-tertiary label-caps border-b-2 border-tertiary pb-1">Sobre</a>
            <a href="#skills" className="text-on-surface-variant hover:text-on-surface transition-colors label-caps">Habilidades</a>
            <a href="#experience" className="text-on-surface-variant hover:text-on-surface transition-colors label-caps">Experiência</a>
            <a href="#projects" className="text-on-surface-variant hover:text-on-surface transition-colors label-caps">Projetos</a>
            <a href="#contact" className="text-on-surface-variant hover:text-on-surface transition-colors label-caps">Contato</a>
            <a 
              href="#" 
              className="bg-tertiary text-on-tertiary px-4 py-2 rounded-md label-caps hover:bg-tertiary/90 transition-all active:scale-95 flex items-center gap-2"
            >
              <Download size={14} />
              Currículo
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center px-8 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-tertiary/20 rounded-full blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="relative z-10 max-w-7xl mx-auto text-center"
          >
            <motion.p variants={fadeIn} className="label-caps text-tertiary mb-6 tracking-[0.3em]">
              Disponível para Oportunidades
            </motion.p>
            <motion.h1 variants={fadeIn} className="text-[4rem] md:text-[6rem] font-bold mb-4 tracking-tighter leading-none text-on-surface">
              Brummel Cunha
            </motion.h1>
            <motion.h2 variants={fadeIn} className="text-2xl md:text-4xl text-primary font-display font-medium mb-12">
              Desenvolvedor Júnior
            </motion.h2>
            
            <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-6">
              <a 
                href="https://linkedin.com/in/brummellucas" 
                target="_blank" 
                className="flex items-center gap-3 px-8 py-4 bg-tertiary text-on-tertiary label-caps rounded-lg glow-hover transition-all active:scale-95"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a 
                href="mailto:brummellucas.cunha@gmail.com" 
                className="flex items-center gap-3 px-8 py-4 border border-outline-variant text-on-surface label-caps rounded-lg hover:bg-surface-container transition-all active:scale-95"
              >
                <Mail size={18} />
                Email
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-xl-section px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-tertiary to-transparent opacity-10 rounded-2xl group-hover:opacity-20 transition-opacity"></div>
              <div className="relative rounded-2xl overflow-hidden border border-outline-variant shadow-2xl aspect-[4/5]">
                <img 
                  src={profileImg} 
                  alt="Brummel Cunha Profile" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl font-bold mb-8 border-b border-outline-variant pb-4">Perfil Profissional</h3>
              <div className="code-accent pl-6 py-4 bg-surface-container/30 rounded-r-lg">
                <p className="text-xl text-on-surface-variant leading-relaxed mb-6">
                  Estudante de <span className="text-tertiary font-semibold">Análise e Desenvolvimento de Sistemas</span> pela UCDB. Atualmente busco minha primeira oportunidade como desenvolvedor, focado em construir soluções eficientes e escaláveis.
                </p>
                <p className="text-lg text-on-surface-variant opacity-80">
                  Com sólida base em suporte de TI e manutenção de infraestrutura, trago uma visão técnica completa para o desenvolvimento de software, unindo hardware, redes e código.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-xl-section px-8 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <p className="label-caps text-tertiary mb-2">Capacidades</p>
              <h3 className="text-4xl font-bold">Experiência Técnica</h3>
            </div>

            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                { name: "Python", icon: Terminal },
                { name: "Java", icon: Coffee },
                { name: "MySQL", icon: Database },
                { name: "REST APIs", icon: Zap },
                { name: "Node.js", icon: Code2 },
                { name: "HTML/CSS", icon: Layout },
                { name: "Git/GitHub", icon: History },
                { name: "Agile", icon: Users },
              ].map((skill, index) => (
                <motion.div 
                  key={index}
                  variants={fadeIn}
                  whileHover={{ y: -5, borderColor: 'var(--color-tertiary)' }}
                  className="p-8 bg-surface-container border border-outline-variant rounded-xl flex flex-col items-center justify-center text-center transition-all group"
                >
                  <skill.icon size={48} className="text-tertiary mb-6 group-hover:scale-110 transition-transform" />
                  <span className="text-xl font-bold font-display">{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Soft Skills */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Competência Principal", title: "Trabalho em Equipe" },
                { label: "Analítico", title: "Resolução de Problemas" },
                { label: "Crescimento", title: "Aprendizado Contínuo" },
              ].map((skill, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface-container-high p-8 rounded-xl border-l-4 border-tertiary shadow-lg"
                >
                  <h4 className="label-caps text-tertiary mb-2">{skill.label}</h4>
                  <p className="text-2xl font-bold">{skill.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-xl-section px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Timeline: Experience */}
            <div>
              <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
                <Briefcase className="text-tertiary" />
                Experiência
              </h3>
              <div className="space-y-12 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-outline-variant/30">
                <div className="relative pl-12 group">
                  <div className="absolute left-0 w-6 h-6 bg-surface border-2 border-tertiary rounded-full top-1 z-10"></div>
                  <span className="label-caps text-tertiary bg-tertiary-container/30 px-3 py-1 rounded inline-block mb-3">2023 - Atual</span>
                  <h4 className="text-2xl font-bold mb-2">Suporte em TI</h4>
                  <p className="text-on-surface-variant">Manutenção, Active Directory, Outlook, Infraestrutura de Redes.</p>
                </div>
                <div className="relative pl-12 group opacity-60 hover:opacity-100 transition-opacity">
                  <div className="absolute left-[5px] w-4 h-4 bg-outline-variant rounded-full top-2 z-10"></div>
                  <span className="label-caps text-on-surface-variant block mb-3">2020 - 2022</span>
                  <h4 className="text-2xl font-bold mb-2">Atack Hiperatacado</h4>
                  <p className="text-on-surface-variant">Assistente de Operações - Logística e otimização de processos.</p>
                </div>
              </div>
            </div>

            {/* Timeline: Education */}
            <div>
              <h3 className="text-3xl font-bold mb-12 flex items-center gap-4">
                <GraduationCap className="text-tertiary" />
                Formação
              </h3>
              <div className="space-y-12 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-outline-variant/30">
                <div className="relative pl-12 group">
                  <div className="absolute left-0 w-6 h-6 bg-surface border-2 border-tertiary rounded-full top-1 z-10"></div>
                  <span className="label-caps text-tertiary inline-block mb-3">2024 - 2026</span>
                  <h4 className="text-2xl font-bold mb-2">UCDB</h4>
                  <p className="text-on-surface-variant">Tecnologia em Análise e Desenvolvimento de Sistemas.</p>
                </div>
                <div className="relative pl-12 group opacity-60">
                  <div className="absolute left-[5px] w-4 h-4 bg-outline-variant rounded-full top-2 z-10"></div>
                  <span className="label-caps text-on-surface-variant block mb-3">2016</span>
                  <h4 className="text-2xl font-bold mb-2">Senai</h4>
                  <p className="text-on-surface-variant">Assistente de PCP (Planejamento e Controle de Produção).</p>
                </div>
                <div className="relative pl-12 group opacity-60">
                  <div className="absolute left-[5px] w-4 h-4 bg-outline-variant rounded-full top-2 z-10"></div>
                  <span className="label-caps text-on-surface-variant block mb-3">2013 - 2014</span>
                  <h4 className="text-2xl font-bold mb-2">Senac</h4>
                  <p className="text-on-surface-variant">Técnico em Design de Interiores.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-xl-section px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="label-caps text-tertiary mb-2">Portfólio</p>
              <h3 className="text-4xl font-bold">Projetos em Destaque</h3>
            </div>

            <div className="max-w-4xl mx-auto">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group bg-surface-container-highest rounded-2xl overflow-hidden border border-outline-variant hover:border-tertiary transition-all shadow-2xl"
              >
                <div className="h-80 overflow-hidden relative">
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
                    alt="Banking System Project" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="bg-tertiary text-on-tertiary px-4 py-1.5 rounded-full label-caps shadow-xl">Python</span>
                  </div>
                </div>
                <div className="p-12">
                  <h4 className="text-4xl font-bold mb-6 group-hover:text-tertiary transition-colors">Sistema Bancário em Python</h4>
                  <p className="text-xl text-on-surface-variant mb-10 leading-relaxed">
                    Uma aplicação financeira de linha de comando que implementa uma lógica robusta para depósitos, saques e geração de extratos. Foco em segurança, validação de tipos e arquitetura limpa.
                  </p>
                  <div className="flex gap-6">
                    <a href="#" className="flex items-center gap-3 text-tertiary label-caps hover:gap-5 transition-all">
                      Ver Código
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-xl-section px-8 text-center max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary-container p-16 rounded-3xl border border-tertiary/10 relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-tertiary/10 rounded-full blur-[80px]"></div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Vamos construir algo juntos?</h3>
            <p className="text-xl text-on-primary-container mb-12 max-w-2xl mx-auto opacity-80">
              Estou pronto para contribuir com seu time de desenvolvimento trazendo dedicação, curiosidade e soluções técnicas.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <a 
                href="mailto:brummellucas.cunha@gmail.com" 
                className="bg-tertiary text-on-tertiary px-12 py-5 rounded-xl label-caps shadow-2xl glow-hover transition-all active:scale-95"
              >
                Enviar Email
              </a>
              <a 
                href="https://linkedin.com/in/brummellucas" 
                target="_blank"
                className="bg-surface-container-high text-on-surface px-12 py-5 rounded-xl label-caps border border-outline-variant hover:border-tertiary transition-all active:scale-95"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant/10 bg-surface-container-lowest">
        <div className="flex flex-col md:flex-row justify-between items-center py-16 px-8 max-w-7xl mx-auto gap-8 text-center md:text-left">
          <div>
            <span className="text-2xl font-bold text-on-surface block mb-3 font-display">Brummel Cunha</span>
            <p className="text-sm opacity-50 uppercase tracking-[0.2em] font-display">
              © 2024 Brummel Cunha. Construído com Precisão.
            </p>
          </div>
          <div className="flex gap-10">
            <a href="https://linkedin.com/in/brummellucas" className="text-on-surface-variant hover:text-tertiary transition-colors label-caps">LinkedIn</a>
            <a href="#" className="text-on-surface-variant hover:text-tertiary transition-colors label-caps">GitHub</a>
            <a href="mailto:brummellucas.cunha@gmail.com" className="text-on-surface-variant hover:text-tertiary transition-colors label-caps">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
