import { useState, useEffect, useRef } from 'react'
import {
  Phone, Mail, MapPin, ChevronDown, ArrowUpRight, Download,
  Code, Layers, Zap, Star, Award, BookOpen, ExternalLink,
  Briefcase, GraduationCap, Send, Github, Linkedin, Folder, FileBadge, CheckCircle,
  Sparkles, MousePointer2, Eye, Globe, Cpu, Terminal, Braces, Fingerprint
} from 'lucide-react'
import { FadeIn, Typewriter } from './components'

// ========== ANIMATED BACKGROUND COMPONENT ==========
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0514]">
      {/* Animated gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 25%, #0f0518 50%, #1a0a2e 75%, #2d1b4e 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradMove 15s ease infinite'
        }}
      />

      {/* Floating orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[400px] h-[400px] rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)',
            top: '5%', left: '5%',
            animation: 'floatOrb1 12s ease-in-out infinite'
          }}
        />
        <div className="absolute w-[300px] h-[300px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.5) 0%, transparent 70%)',
            top: '60%', right: '10%',
            animation: 'floatOrb2 15s ease-in-out infinite'
          }}
        />
        <div className="absolute w-[350px] h-[350px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)',
            bottom: '5%', left: '40%',
            animation: 'floatOrb3 18s ease-in-out infinite'
          }}
        />
        <div className="absolute w-[250px] h-[250px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.6) 0%, transparent 70%)',
            top: '30%', right: '30%',
            animation: 'floatOrb4 10s ease-in-out infinite'
          }}
        />
      </div>

      {/* Subtle grid */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  )
}

// ========== HERO ==========
export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    setIsLoaded(true)
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
        })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollTo = (id) => {
    const element = document.querySelector(id)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm mb-6 animate-pulse">
              <Sparkles size={16} />
              <span className="tracking-wider uppercase text-xs">Available for Work</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-2 text-white leading-tight">
              <span className="block" style={{ animationDelay: '0.2s' }}>FRONTEND</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-fuchsia-400">
                DEVELOPER
              </span>
            </h1>

            <div className="h-8 mb-6">
              <Typewriter text="Creating Digital Experiences" speed={60} />
            </div>

            <p className="text-slate-400 text-lg leading-relaxed mb-6 max-w-lg">
              Fresh Graduate — ADNSU Computer Engineering, 2022-2026.
              Passionate about creating modern, clean, responsive, and elegant websites.
              Turning ideas and designs into engaging digital experiences.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['React.js', 'Tailwind CSS', 'JavaScript', 'TypeScript'].map((tech, i) => (
                <span key={tech}
                  className="px-4 py-2 border border-purple-500/30 text-purple-300 text-sm rounded-lg hover:bg-purple-500/10 hover:border-purple-400 transition-all duration-300 cursor-default"
                  style={{ animationDelay: `${1 + i * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="public/Gunay_Sadikova_CV_OnePage (1).pdf"
                download="public/Gunay_Sadikova_CV_OnePage (1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 bg-white text-[#0a0514] font-medium rounded-lg hover:bg-slate-200 transition-all hover:scale-105 hover:shadow-lg hover:shadow-white/20"
              >
                <Download size={18} className="group-hover:animate-bounce" />
                Download CV
              </a>
              <button onClick={() => scrollTo('#portfolio')}
                className="group flex items-center gap-2 px-6 py-3 border border-slate-600 text-slate-300 rounded-lg hover:border-purple-500 hover:text-purple-400 transition-all hover:scale-105">
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                View Projects
              </button>
            </div>

            <p className="text-slate-500 text-sm italic mb-8 border-l-2 border-purple-500/30 pl-4">
              "Turning ideas into clean, modern, and meaningful digital experiences."
            </p>
          </div>

          {/* Right — photo */}
          <div className={`relative flex justify-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative" style={{ transform: `perspective(1000px) rotateY(${mousePos.x * 0.5}deg) rotateX(${-mousePos.y * 0.5}deg)`, transition: 'transform 0.3s ease-out' }}>
              {/* Outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 via-violet-600/20 to-fuchsia-600/30 rounded-[2rem] blur-2xl animate-pulse" />

              {/* Accreditation frame */}
              <div className="relative p-1 rounded-[2rem] bg-gradient-to-br from-purple-500/50 via-violet-500/30 to-purple-500/50">
                <div className="relative p-2 rounded-[1.8rem] bg-gradient-to-br from-purple-900/80 via-[#0a0514] to-violet-900/80">
                  {/* Corner decorations */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-purple-400/60 rounded-tl-lg" />
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-purple-400/60 rounded-tr-lg" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-purple-400/60 rounded-bl-lg" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-purple-400/60 rounded-br-lg" />

                  {/* Photo */}
                  <div className="relative w-72 h-96 md:w-80 md:h-[28rem] rounded-[1.5rem] overflow-hidden">
                    <img
                      src="https://i.postimg.cc/2SgLFcSS/Gunay-sekil-2026-04-23-170748.png"
                      alt="Gunay Sadikhova"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-purple-900 to-violet-900 flex items-center justify-center text-white text-7xl font-bold">GS</div>'
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent" />
                  </div>

                  {/* Badge */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-[#0a0514] border border-purple-500/30 rounded-full flex items-center gap-2">
                    <Fingerprint size={16} className="text-purple-400" />
                    <span className="text-purple-300 text-sm font-medium">Verified Developer</span>
                  </div>
                </div>
              </div>

              {/* Rotating rings */}
              <div className="absolute -inset-8 border border-purple-500/10 rounded-[2.5rem] animate-spin-slow pointer-events-none" />
              <div className="absolute -inset-12 border border-violet-500/5 rounded-[3rem] animate-spin-slow-reverse pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-3 gap-8 mt-20 pt-8 border-t border-purple-500/10 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            { icon: <Folder size={24} />, num: '3', label: 'Projects' },
            { icon: <FileBadge size={24} />, num: '3', label: 'Certificates' },
            { icon: <CheckCircle size={24} />, num: '3', label: 'Completed Works' },
          ].map((stat, i) => (
            <div key={i} className="text-center group cursor-default">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-purple-400 group-hover:scale-110 transition-transform">{stat.icon}</span>
                <span className="text-4xl font-bold text-white group-hover:text-purple-400 transition-colors">{stat.num}</span>
              </div>
              <p className="text-slate-500 text-sm uppercase tracking-wider group-hover:text-purple-300 transition-colors">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <ChevronDown className="text-purple-400/60 animate-bounce" size={32} />
        </div>
      </div>
    </section>
  )
}

// ========== ABOUT ==========
export function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2">
              <Eye size={16} />
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Gunay <span className="text-slate-500">Sadikhova</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="left">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 to-violet-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <Code className="text-purple-400" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Front-End Developer</h3>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  As a Front-End Developer, I create responsive, interactive, and modern web interfaces
                  using HTML, CSS, JavaScript, React.js, Tailwind CSS, and Bootstrap technologies.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  I focus on developing high-performance, scalable digital products that meet user needs.
                  Quick to learn new technologies, analytical thinker, and effective team player —
                  constantly striving to improve as a developer.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="space-y-6">
              {[
                { icon: <Zap size={20} />, title: 'Passionate Creator',
                  text: 'I love turning ideas into beautiful, user-friendly digital experiences. With strong skills in HTML, CSS, and JavaScript, I craft clean layouts and smooth interactions.' },
                { icon: <Layers size={20} />, title: 'Design Focused',
                  text: 'With a strong eye for design and a creative mindset, I transform concepts into modern, visually appealing interfaces that people truly enjoy using.' },
                { icon: <Star size={20} />, title: 'Always Learning',
                  text: 'Constantly learning, improving, and pushing myself to create impactful products. I stay updated with the latest technologies and best practices in web development.' },
              ].map((item, i) => (
                <div key={i} className="group relative bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:bg-purple-500/20 transition-colors group-hover:scale-110">
                      <span className="text-purple-400">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1 group-hover:text-purple-300 transition-colors">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ========== EXPERIENCE ==========
export function Experience() {
  const experiences = [
    {
      title: 'Front-End Developer (Freelance)',
      company: 'KartPak MMC',
      location: 'Bakı, Azərbaycan',
      period: '2026 – Hal-hazırda',
      icon: <Briefcase size={20} />,
      points: [
        'React, HTML, CSS və JavaScript texnologiyalarından istifadə edərək kartpak.az veb saytının frontend hissəsini hazırlayıram',
        'Responsive və müasir istifadəçi interfeyslərinin hazırlanmasına dəstək oluram',
        'Vizual dizaynın tətbiqi və səhifələrin optimallaşdırılması prosesində iştirak edirəm',
      ],
    },
    {
      title: 'Front-End Developer (Stajyer)',
      company: 'AfeaGroup',
      location: 'Bakı, Azərbaycan',
      period: 'Dekabr 2025 – Fevral 2026',
      icon: <Briefcase size={20} />,
      points: [
        'React, HTML, CSS və JavaScript texnologiyalarından istifadə edərək frontend tapşırıqları üzərində çalışmışam',
        'Responsive və müasir istifadəçi interfeyslərinin hazırlanmasına dəstək olmuşam',
        'Vizual dizaynın tətbiqi və səhifələrin optimallaşdırılması prosesində iştirak etmişəm',
      ],
    },
    {
      title: 'Front-End Developer (Stajyer)',
      company: 'DataLab',
      location: 'Bakı, Azərbaycan',
      period: '2025',
      icon: <Briefcase size={20} />,
      points: [
        'Frontend layihələr üzərində praktiki təcrübə qazanmışam',
        'HTML, CSS və JavaScript ilə responsiv interfeyslər hazırlamışam',
        'Komanda mühitində real layihələrdə iştirak etmişəm',
      ],
    },
    {
      title: 'Front-End Developer (Hackathon İştirakçısı)',
      company: 'PASHA Hackathon 5.0 — PASHA Holding',
      location: 'Bakı',
      period: 'May 2025',
      icon: <Award size={20} />,
      points: [
        '48 saat davam edən hackathon çərçivəsində frontend hissəsinin hazırlanmasında iştirak etdim',
        'HTML, CSS və JavaScript istifadə edərək bütün cihazlar üçün adaptive və responsive layoutlar yaratdım',
        'Məhsulun vizual görünüşünün yaxşılaşdırılmasına töhfə verdim',
        'Komanda işi və sürətli məhsul inkişafı bacarıqlarını inkişaf etdirdim',
      ],
    },
  ]

  return (
    <section id="experience" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2">
              <Terminal size={16} />
              Experience
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              İŞ <span className="text-slate-500">TƏCRÜBƏSI</span>
            </h2>
          </div>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-violet-500/50 to-transparent" />
          {experiences.map((exp, index) => (
            <FadeIn key={index} delay={index * 0.15} direction={index % 2 === 0 ? 'left' : 'right'}>
              <div className={`relative flex items-start gap-8 mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#0a0514] shadow-lg shadow-purple-500/50 z-10 animate-pulse" />
                <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                  <span className="text-purple-400 text-sm font-medium">{exp.period}</span>
                </div>
                <div className="ml-12 md:ml-0 md:w-1/2 bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-2 group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors group-hover:scale-110">
                      <span className="text-purple-400">{exp.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold group-hover:text-purple-300 transition-colors">{exp.title}</h3>
                      <p className="text-purple-400 text-sm">{exp.company}</p>
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm mb-3 md:hidden">{exp.period}</p>
                  <p className="text-slate-500 text-sm mb-4">{exp.location}</p>
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0 group-hover:scale-150 transition-transform" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== EDUCATION ==========
export function Education() {
  const education = [
    { title: "Bakalavr – Computer Engineering", institution: "ADNSU (Azerbaijan State Oil and Industry University)", period: "2022 – 2026" },
  ]
  const courses = [
    { title: "Frontend Development", institution: "Div Academy", period: "2025" },
    { title: "Front End Developer course", institution: "Algorithmics Global (#CodeForFuture)", period: "2024" },
    { title: "Frontend Development", institution: "Coursera", period: "2024" },
  ]

  return (
    <section id="education" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2">
              <GraduationCap size={16} />
              Education
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              TƏHSIL <span className="text-slate-500">& COURSES</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn direction="left">
            <div className="bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl p-8 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="text-purple-400" size={24} />
                Education
              </h3>
              {education.map((edu, index) => (
                <div key={index} className="relative pl-6 border-l-2 border-purple-500/30">
                  <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-purple-500 -translate-x-[7px]" />
                  <div className="mb-1">
                    <h4 className="text-white font-medium">{edu.title}</h4>
                    <p className="text-purple-400 text-sm">{edu.institution}</p>
                    <p className="text-slate-500 text-sm">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl p-8 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <BookOpen className="text-purple-400" size={24} />
                Courses & Certifications
              </h3>
              <div className="space-y-4">
                {courses.map((course, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-purple-500/30">
                    <div className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full bg-purple-500 -translate-x-[6px]" />
                    <div>
                      <h4 className="text-white font-medium text-sm">{course.title}</h4>
                      <p className="text-purple-400 text-sm">{course.institution}</p>
                      <p className="text-slate-500 text-xs">{course.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ========== SKILLS ==========
export function Skills() {
  const [animated, setAnimated] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: "Front-End",
      icon: <Code size={20} />,
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "React.js", level: 85 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Bootstrap", level: 85 },
        { name: "Responsive Design", level: 92 },
      ],
    },
    {
      title: "Tools",
      icon: <Layers size={20} />,
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Figma", level: 70 },
        { name: "Chrome DevTools", level: 85 },
        { name: "npm", level: 88 },
        { name: "Vite", level: 80 },
      ],
    },
    {
      title: "Additional",
      icon: <Zap size={20} />,
      skills: [
        { name: "REST API", level: 82 },
        { name: "AJAX", level: 80 },
        { name: "JSON", level: 90 },
        { name: "Agile/Scrum", level: 75 },
        { name: "Problem Solving", level: 85 },
        { name: "Teamwork", level: 90 },
      ],
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2">
              <Cpu size={16} />
              Skills
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              BACARIQLAR <span className="text-slate-500">& TOOLS</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <FadeIn key={catIndex} delay={catIndex * 0.2}>
              <div className="bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-2 h-full group">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors group-hover:scale-110">
                    <span className="text-purple-400">{category.icon}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-slate-400 text-sm">{skill.name}</span>
                        <span className="text-purple-400 text-xs">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                          style={{
                            width: animated ? `${skill.level}%` : '0%',
                            transitionDelay: `${index * 100}ms`
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== PORTFOLIO ==========
export function Portfolio() {
  const projects = [
    {
      title: "Avers B&T Corporate Website",
      description: "Corporate website with modern design and responsive layout.",
      link: "https://avers-b-and-task.vercel.app",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["React", "Tailwind CSS"],
    },
    {
      title: "E-commerce Website",
      description: "Full-featured e-commerce platform with modern UI.",
      link: "https://shoesprojectfinal-gop3.vercel.app",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      tags: ["JavaScript", "HTML/CSS"],
    },
    {
      title: "Zivar Restorant",
      description: "Restaurant website with elegant design and online menu.",
      link: "https://zivar-4b2n.vercel.app/",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      tags: ["React", "Tailwind CSS"],
    },
  ]

  return (
    <section id="portfolio" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2">
              <Globe size={16} />
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Project <span className="text-slate-500">Showcase</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl hover:shadow-purple-500/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-purple-500/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-12">
                    <ExternalLink size={18} className="text-purple-300" />
                  </div>
                  <div className="absolute inset-0 bg-purple-600/0 group-hover:bg-purple-600/10 transition-colors duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 border border-purple-500/20 text-purple-300 text-xs rounded group-hover:border-purple-400/50 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ========== CONTACT ==========
export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-purple-400 text-sm tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2">
              <MousePointer2 size={16} />
              Contact
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Contact <span className="text-slate-500">Me</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn direction="left">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Let's work together</h3>
                <p className="text-slate-400 leading-relaxed">
                  Feel free to reach out if you want to collaborate, discuss ideas, or simply say hello.
                  I'm open to full-time and freelance opportunities.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { href: "tel:+994775087111", icon: <Phone size={20} />, label: "Phone", value: "+994 77 508 71 11" },
                  { href: "mailto:ayg7154@gmail.com", icon: <Mail size={20} />, label: "Email", value: "ayg7154@gmail.com" },
                  { href: "https://github.com/gunay2005", icon: <Github size={20} />, label: "GitHub", value: "github.com/gunay2005", external: true },
                  { href: "https://linkedin.com/in/gun-ay-640552361", icon: <Linkedin size={20} />, label: "LinkedIn", value: "linkedin.com/in/gun-ay-640552361", external: true },
                ].map((item, i) => (
                  <a key={i} href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl hover:border-purple-500/40 transition-all duration-500 hover:-translate-y-1 group">
                    <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors group-hover:scale-110">
                      <span className="text-purple-400">{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm">{item.label}</p>
                      <p className="text-white group-hover:text-purple-300 transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-xl p-8 hover:border-purple-500/40 transition-all duration-500">
              <h3 className="text-xl font-semibold text-white mb-6">Send a message</h3>
              <div className="space-y-4">
                {[
                  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-slate-400 text-sm mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      value={formData[field.name]}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      onFocus={() => setFocusedField(field.name)}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full px-4 py-3 bg-[#0a0514]/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                        focusedField === field.name ? 'border-purple-500/50 shadow-lg shadow-purple-500/10' : 'border-purple-500/20'
                      }`}
                      placeholder={field.placeholder}
                      required
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    rows={4}
                    className={`w-full px-4 py-3 bg-[#0a0514]/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none transition-all duration-300 resize-none ${
                      focusedField === 'message' ? 'border-purple-500/50 shadow-lg shadow-purple-500/10' : 'border-purple-500/20'
                    }`}
                    placeholder="Your message..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-500 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/25 active:scale-95"
                >
                  {submitted ? <><CheckCircle size={18} /> Message sent!</> : <><Send size={18} /> Send Message</>}
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ========== FOOTER ==========
export function Footer() {
  return (
    <footer className="relative py-12 border-t border-purple-500/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white">
              Gunay <span className="text-slate-500">Sadikhova</span>
            </h3>
            <p className="text-slate-500 text-sm mt-1">Front-End Developer</p>
          </div>
          <div className="flex items-center gap-6">
            {[
              { href: "https://github.com/gunay2005", icon: <Github size={20} /> },
              { href: "https://linkedin.com/in/gun-ay-640552361", icon: <Linkedin size={20} /> },
              { href: "mailto:ayg7154@gmail.com", icon: <Mail size={20} /> },
            ].map((item, i) => (
              <a key={i} href={item.href} target={item.href.startsWith('http') ? "_blank" : undefined} rel="noopener noreferrer"
                className="text-slate-400 hover:text-purple-400 transition-all duration-300 hover:scale-110">
                {item.icon}
              </a>
            ))}
          </div>
          <p className="text-slate-600 text-sm">© 2026 Gunay Sadikhova</p>
        </div>
      </div>
    </footer>
  )
}

// ========== MAIN APP EXPORT ==========
export default function PortfolioApp() {
  return (
    <div className="relative min-h-screen text-white">
      <AnimatedBackground />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />

      {/* Global CSS animations */}
      <style>{`
        @keyframes gradMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatOrb1 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-40px) translateX(30px); }
        }
        @keyframes floatOrb2 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(30px) translateX(-40px); }
        }
        @keyframes floatOrb3 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-30px) translateX(-20px); }
        }
        @keyframes floatOrb4 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(20px) translateX(25px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
      `}</style>
    </div>
  )
}