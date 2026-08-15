import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BorderGlow from "./components/BorderGlow";

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const aigcCollection = [
  { id: "01", src: assetUrl("assets/aigc-collection/01.mp4"), poster: assetUrl("assets/aigc-collection/01.jpg"), label: "AIGC 动态影像 01" },
  { id: "02", src: assetUrl("assets/aigc-collection/02.mp4"), poster: assetUrl("assets/aigc-collection/02.jpg"), label: "AIGC 动态影像 02" },
  { id: "03", src: assetUrl("assets/aigc-collection/03.mp4"), poster: assetUrl("assets/aigc-collection/03.jpg"), label: "AIGC 动态影像 03" },
  { id: "04", src: assetUrl("assets/aigc-collection/04.mp4"), poster: assetUrl("assets/aigc-collection/04.jpg"), label: "AIGC 动态影像 04" },
  { id: "05", src: assetUrl("assets/aigc-collection/05.mp4"), poster: assetUrl("assets/aigc-collection/05.jpg"), label: "AIGC 动态影像 05" },
];

const conceptCollection = Array.from({ length: 20 }, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return {
    id,
    src: assetUrl(`assets/concept-collection/${id}.webp`),
    label: `角色与场景概念作品 ${id}`,
  };
});

const beishiVlogCollection = [
  { id: "01", src: assetUrl("assets/beishi-vlog/01.mp4"), poster: assetUrl("assets/beishi-vlog/01.jpg"), label: "贝氏品牌 VLOG 01" },
  { id: "02", src: assetUrl("assets/beishi-vlog/02.mp4"), poster: assetUrl("assets/beishi-vlog/02.jpg"), label: "贝氏品牌 VLOG 02" },
  { id: "03", src: assetUrl("assets/beishi-vlog/03.mp4"), poster: assetUrl("assets/beishi-vlog/03.jpg"), label: "贝氏品牌 VLOG 03" },
  { id: "04", src: assetUrl("assets/beishi-vlog/04.mp4"), poster: assetUrl("assets/beishi-vlog/04.jpg"), label: "贝氏品牌 VLOG 04" },
];

const foodContentCollection = Array.from({ length: 8 }, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return {
    id,
    src: assetUrl(`assets/food-content/${id}.mp4`),
    poster: assetUrl(`assets/food-content/${id}.jpg`),
    label: `食品品类内容 ${id}`,
  };
});

const portfolioProjects = [
  {
    index: "01",
    title: "AIGC动态影像",
    type: "AI FILM / ART DIRECTION",
    summary: "以生成式工具完成概念推演、关键画面与动态叙事，收录五支 AIGC 影像作品。",
    meta: ["概念视觉", "AI VIDEO", "动态叙事"],
    visual: "showreel",
    layout: "left-tall",
    assetCount: "5 个视频",
  },
  {
    index: "02",
    title: "角色与场景概念开发",
    type: "CHARACTER / WORLD BUILDING",
    summary: "收录角色三视图、概念设定与东方幻想场景等 20 张视觉开发作品。",
    meta: ["角色设定", "场景构建", "风格统一"],
    visual: "concept-gallery",
    layout: "middle-top",
    assetCount: "20 张图片",
  },
  {
    index: "03",
    title: "贝氏品牌VLOG案例",
    type: "BRAND VLOG / SOCIAL CONTENT",
    summary: "以生活化镜头、节奏剪辑和轻叙事表达品牌气质，收录四支贝氏品牌 VLOG。",
    meta: ["品牌VLOG", "实拍剪辑", "生活化叙事"],
    visual: "brand-vlog",
    layout: "middle-bottom",
    assetCount: "4 个视频",
  },
  {
    index: "04",
    title: "食品品类内容矩阵",
    type: "FOOD / PRODUCT CONTENT",
    summary: "以产品特写、食用场景与节奏化剪辑构建食品品类内容表达，收录八支短视频作品。",
    meta: ["食品内容", "产品特写", "场景化表达"],
    visual: "food-matrix",
    layout: "right-tall",
    assetCount: "8 个视频",
  },
];

const strengths = [
  {
    no: "A",
    index: "01",
    en: "END-TO-END PRODUCTION",
    title: "全流程制作",
    text: "从脚本、分镜、拍摄到剪辑与交付，独立推进完整制作链路，减少沟通损耗。",
    tags: "SCRIPT / SHOOT / EDIT",
  },
  {
    no: "B",
    index: "02",
    en: "COMMERCIAL AESTHETICS",
    title: "商业视觉判断",
    text: "以设计专业训练为基础，把控构图、色彩与风格，让成片兼顾品牌调性和商品表达。",
    tags: "ART DIRECTION / VISUAL",
  },
  {
    no: "C",
    index: "03",
    en: "AI-NATIVE WORKFLOW",
    title: "AIGC 工作流",
    text: "将生成式工具用于创意推演、分镜参考与素材生产，拓展制作边界并提升迭代效率。",
    tags: "MJ / COMFYUI / KLING",
  },
  {
    no: "D",
    index: "04",
    en: "GROWTH & ITERATION",
    title: "数据驱动迭代",
    text: "基于完播率、点击率和转化率建立测试闭环，让创意不止于好看，也能持续优化。",
    tags: "DATA / TEST / OPTIMIZE",
  },
];

const experiences = [
  {
    no: "01",
    period: "2025.09 — 2026.07",
    company: "厦门中合星美公关顾问有限公司",
    role: "拍摄剪辑师",
    label: "BRAND VIDEO / AIGC",
    summary: "参与食品品牌电商账号从 0 到 1 的内容建设，独立衔接创意拆解、拍摄执行、素材整理与剪辑包装。",
    highlights: [
      "围绕传播目标策划信息流、沉浸式 VLOG 等多类型内容，适配不同受众与传播场景。",
      "引入 AI 工具辅助创意、分镜与素材库建设，提升高频内容的制作与迭代效率。",
      "根据完播率、点击率与转化率调整节奏和视觉表达，累计打造多支百万播放视频。",
    ],
    tags: ["账号 0→1", "AI 素材库", "百万级内容"],
    side: "left",
  },
  {
    no: "02",
    period: "2024.02 — 2025.06",
    company: "厦门狂麦商贸有限公司",
    role: "视频剪辑",
    label: "E-COMMERCE / CONTENT",
    summary: "负责电商短视频剪辑、特效包装、现场拍摄与素材统筹，让镜头表达同时服务商品卖点与转化目标。",
    highlights: [
      "对接外部模特完成实地拍摄，并根据成片需求调整动作、景别与产品展示方式。",
      "覆盖篮球、健身带、护膝、泳镜等商品内容，完成场景化表达与热点内容改编。",
      "单条核心视频播放量突破 500 万，累计产出 6 条百万级视频；协助店铺销量三个月由 10 万级提升至百万级。",
    ],
    tags: ["500W+ 单条播放", "6 条百万级", "10→100W 销量级"],
    side: "right",
  },
  {
    no: "03",
    period: "2019 — 2023",
    company: "莆田学院",
    role: "室内设计 · 本科",
    label: "EDUCATION / VISUAL FOUNDATION",
    summary: "系统接受设计专业训练，建立构图、色彩、空间与视觉秩序基础，并将其迁移到商业视频的画面表达中。",
    highlights: [
      "以空间关系理解镜头层次与场景组织。",
      "以色彩和构图训练建立稳定的视觉判断。",
      "从设计思维出发平衡审美、信息传达与商业目标。",
    ],
    tags: ["构图", "色彩", "空间审美"],
    side: "left",
  },
];

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [navPinned, setNavPinned] = useState(false);
  const [activeCollectionIndex, setActiveCollectionIndex] = useState<number | null>(null);
  const [activeConceptIndex, setActiveConceptIndex] = useState<number | null>(null);
  const [activeVlogIndex, setActiveVlogIndex] = useState<number | null>(null);
  const [activeFoodIndex, setActiveFoodIndex] = useState<number | null>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      gsap.set(root.querySelector(".opening-sequence"), { display: "none" });
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finishOpening = () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(openingSafetyTimer);
      ScrollTrigger.refresh();
    };

    const openingSafetyTimer = window.setTimeout(() => {
      gsap.set(root.querySelector(".opening-sequence"), { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(root.querySelectorAll(".hero-title-mask b, .hero-intro-detail, .cinematic-nav"), { clearProps: "transform,opacity,visibility" });
      finishOpening();
    }, 5600);

    const context = gsap.context(() => {
      const opening = gsap.timeline({ defaults: { ease: "power4.out" } });

      opening
        .set(".hero-video", { scale: 1.14 })
        .set(".cinematic-nav", { y: -28, autoAlpha: 0 })
        .set(".hero-title-mask b", { yPercent: 118, scaleX: 0.76, transformOrigin: "left center" })
        .set(".hero-intro-detail", { y: 28, autoAlpha: 0 })
        .fromTo(".opening-mark", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.18)
        .fromTo(".opening-word", { clipPath: "inset(0 100% 0 0)", letterSpacing: "0.32em" }, { clipPath: "inset(0 0% 0 0)", letterSpacing: "0.12em", duration: 1.2 }, 0.3)
        .fromTo(".opening-progress i", { scaleX: 0 }, { scaleX: 1, duration: 1.35, transformOrigin: "left center", ease: "power3.inOut" }, 0.38)
        .to(".opening-meta", { autoAlpha: 0, y: -12, duration: 0.42 }, 1.42)
        .to(".opening-panel.is-top", { yPercent: -102, duration: 1.12, ease: "expo.inOut" }, 1.5)
        .to(".opening-panel.is-bottom", { yPercent: 102, duration: 1.12, ease: "expo.inOut" }, 1.5)
        .to(".opening-sequence", { autoAlpha: 0, duration: 0.18, pointerEvents: "none" }, 2.48)
        .to(".hero-video", { scale: 1, duration: 2.1, ease: "power3.out" }, 2.03)
        .to(".cinematic-nav", { y: 0, autoAlpha: 1, duration: 0.92 }, 2.18)
        .to(".hero-title-mask b", { yPercent: 0, scaleX: 1, duration: 1.3, stagger: 0.14, ease: "expo.out" }, 2.2)
        .to(".hero-intro-detail", { y: 0, autoAlpha: 1, duration: 0.92, stagger: 0.08 }, 2.52)
        .fromTo(".archive-axis, .cinematic-status, .scroll-cue", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 2.68)
        .call(finishOpening);

      gsap.utils.toArray<HTMLElement>(".motion-section", root).forEach((section) => {
        const label = section.querySelector(".section-label");
        const title = section.querySelector(".motion-title");

        if (label) {
          gsap.from(label, {
            autoAlpha: 0,
            x: -70,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          });
        }

        if (title) {
          gsap.from(title, {
            autoAlpha: 0,
            yPercent: 92,
            scaleX: 0.72,
            clipPath: "inset(0 0 100% 0)",
            transformOrigin: "left bottom",
            duration: 1.45,
            ease: "expo.out",
            scrollTrigger: { trigger: title, start: "top 88%", once: true },
          });
        }
      });

      const revealGroups = [
        { trigger: ".about-showcase", targets: ".about-intro > *, .about-portrait-orbit", y: 70, stagger: 0.08 },
        { trigger: ".about-proof", targets: ".about-proof-card", y: 80, stagger: 0.1 },
        { trigger: ".experience-timeline", targets: ".timeline-item", y: 110, stagger: 0.16 },
        { trigger: ".portfolio-showcase", targets: ".case-card", y: 120, stagger: 0.13 },
        { trigger: ".strength-grid", targets: ".capability-card", y: 95, stagger: 0.12 },
        { trigger: ".capability-flow", targets: ".capability-flow span", y: 34, stagger: 0.055 },
      ];

      revealGroups.forEach(({ trigger, targets, y, stagger }) => {
        const elements = gsap.utils.toArray<HTMLElement>(targets, root);
        if (!elements.length) return;
        gsap.from(elements, {
          autoAlpha: 0,
          y,
          scale: 0.965,
          clipPath: "inset(14% 0 0 0 round 18px)",
          duration: 1.18,
          stagger,
          ease: "power4.out",
          clearProps: "transform,clipPath",
          scrollTrigger: { trigger, start: "top 80%", once: true },
        });
      });

      if (window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>(".case-media", root).forEach((media) => {
          gsap.fromTo(media, { yPercent: -3, scale: 1.05 }, {
            yPercent: 3,
            scale: 1.08,
            ease: "none",
            scrollTrigger: { trigger: media.parentElement, start: "top bottom", end: "bottom top", scrub: 1.2 },
          });
        });

        gsap.fromTo(".about-portrait-disc", { yPercent: -4, scale: 1.04 }, {
          yPercent: 5,
          scale: 1.08,
          ease: "none",
          scrollTrigger: { trigger: ".about-showcase", start: "top bottom", end: "bottom top", scrub: 1.4 },
        });
      }

      gsap.from(".contact-kicker, .email-link, .footer-bottom", {
        autoAlpha: 0,
        y: 56,
        duration: 1.05,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: ".contact-inner", start: "top 66%", once: true },
      });
    }, root);

    return () => {
      window.clearTimeout(openingSafetyTimer);
      document.body.style.overflow = previousOverflow;
      context.revert();
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setNavPinned(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      const video = heroVideoRef.current;
      if (!video) return;
      if (document.hidden) video.pause();
      else void video.play().catch(() => undefined);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (activeCollectionIndex === null && activeConceptIndex === null && activeVlogIndex === null && activeFoodIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCollectionIndex(null);
        setActiveConceptIndex(null);
        setActiveVlogIndex(null);
        setActiveFoodIndex(null);
      }
      if (event.key === "ArrowLeft") {
        if (activeCollectionIndex !== null) {
          setActiveCollectionIndex((current) => current === null ? null : (current - 1 + aigcCollection.length) % aigcCollection.length);
        } else if (activeConceptIndex !== null) {
          setActiveConceptIndex((current) => current === null ? null : (current - 1 + conceptCollection.length) % conceptCollection.length);
        } else if (activeVlogIndex !== null) {
          setActiveVlogIndex((current) => current === null ? null : (current - 1 + beishiVlogCollection.length) % beishiVlogCollection.length);
        } else {
          setActiveFoodIndex((current) => current === null ? null : (current - 1 + foodContentCollection.length) % foodContentCollection.length);
        }
      }
      if (event.key === "ArrowRight") {
        if (activeCollectionIndex !== null) {
          setActiveCollectionIndex((current) => current === null ? null : (current + 1) % aigcCollection.length);
        } else if (activeConceptIndex !== null) {
          setActiveConceptIndex((current) => current === null ? null : (current + 1) % conceptCollection.length);
        } else if (activeVlogIndex !== null) {
          setActiveVlogIndex((current) => current === null ? null : (current + 1) % beishiVlogCollection.length);
        } else {
          setActiveFoodIndex((current) => current === null ? null : (current + 1) % foodContentCollection.length);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCollectionIndex, activeConceptIndex, activeVlogIndex, activeFoodIndex]);

  return (
    <main ref={mainRef}>
      <div className="opening-sequence" aria-hidden="true">
        <div className="opening-panel is-top" />
        <div className="opening-panel is-bottom" />
        <div className="opening-meta">
          <span className="opening-mark">CY / 2026</span>
          <strong className="opening-word">CREATIVE ARCHIVE</strong>
          <div className="opening-progress"><i /></div>
          <small>AI VISUAL · FILM · MOTION</small>
        </div>
      </div>
      <nav className={`cinematic-nav${navPinned ? " is-pinned" : ""}`} aria-label="主导航">
        <a className="archive-brand" href="#top" aria-label="返回首页">
          <span>CY</span>
          <strong>CHEN YANCI</strong>
          <small>个人作品集</small>
        </a>
        <div className="cinematic-links">
          <a href="#about">关于</a>
          <a href="#experience">经历</a>
          <a href="#work">作品</a>
          <a href="#strengths">优势</a>
          <a className="cinematic-contact" href="mailto:15105922470@163.com">联系我 <i /></a>
        </div>
      </nav>

      <section className="hero cinematic-hero" id="top">
        <video
          ref={heroVideoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={assetUrl("assets/hero-showreel-poster.jpg")}
          aria-hidden="true"
        >
          <source src={assetUrl("assets/hero-showreel.mp4")} type="video/mp4" />
        </video>
        <div className="cinematic-shade" />
        <div className="cinematic-grid" />
        <div className="cinematic-scan" />

        <div className="archive-axis" aria-hidden="true">
          <span>ARCHIVE FLOW</span><i /><b>01</b>
        </div>

        <div className="cinematic-content content-width">
          <div className="cinematic-copy">
            <p className="cinematic-kicker hero-intro-detail"><span>✦</span> CHEN YANCI / AI VISUAL CREATOR</p>
            <h1 className="hero-title">
              <span className="hero-title-mask"><b>AI 视觉内容</b></span>
              <span className="hero-title-mask is-accent"><b>创作者</b></span>
            </h1>
            <h2 className="hero-intro-detail">陈燕赐的个人作品集</h2>
            <div className="cinematic-divider hero-intro-detail"><span>✦</span></div>
            <p className="cinematic-desc hero-intro-detail">将品牌、产品与故事，转化为<br />可被看见、被记住的视觉现场。</p>
            <div className="cinematic-actions hero-intro-detail">
              <a className="cinematic-primary" href="#work">开始探索 <span>→</span></a>
              <a className="cinematic-secondary" href="#about">了解创作者</a>
            </div>
            <p className="cinematic-footnote hero-intro-detail">AIGC DESIGN · SHOOTING · EDITING · MOTION</p>
          </div>
        </div>

        <div className="cinematic-status">
          <div><small>PLAYER ID</small><strong>CHEN_YANCI</strong></div>
          <div><small>STATUS</small><strong><i /> ONLINE</strong></div>
        </div>

        <div className="film-progress" aria-hidden="true">
          <span>BACKGROUND FILM · 00:15</span><i><b /></i>
        </div>

        <a className="scroll-cue" href="#about" aria-label="向下查看关于我">
          <span>SCROLL TO EXPLORE</span><i>↓</i>
        </a>
      </section>

      <section className="about-stage section-shell motion-section" id="about">
        <div className="about-stage-grid" />
        <div className="content-width about-stage-inner">
          <div className="section-label about-stage-label">
            <span>01</span><span>ABOUT ME / 关于我</span><i>CHEN YANCI · 2026</i>
          </div>

          <div className="about-showcase">
            <div className="about-intro">
              <p className="about-hello"><span>✦</span> HELLO / 你好</p>
              <h2 className="motion-title"><span>我是陈燕赐</span><small>ABOUT ME</small></h2>
              <p className="about-role">AI 设计师 <i>/</i> 视频剪辑师</p>
              <p className="about-lead">具备 AIGC 内容生成与商业视频拍摄剪辑的复合经验。</p>
              <p className="about-body">可以独立推进“创意构思—脚本分镜—现场拍摄—素材筛选—后期成片”完整工作流，并将生成式工具用于概念推演、视觉素材与制作提效。比起只把画面做得好看，我更在意它能否准确传达信息，并为品牌带来结果。</p>
              <div className="about-actions">
                <a className="about-primary" href="#work">查看我的作品 <span>↗</span></a>
                <a className="about-secondary" href="mailto:15105922470@163.com">联系我</a>
              </div>
              <div className="about-chips">
                <span><b>视觉系统 × AI 工作流</b><small>创意到成片</small></span>
                <span><b>品牌视频 × 商业短视频</b><small>内容与转化</small></span>
              </div>
            </div>

            <div className="about-portrait-orbit" aria-label="陈燕赐个人形象">
              <div className="about-orbit orbit-outer" />
              <div className="about-orbit orbit-inner" />
              <div className="about-portrait-disc">
                <img src={assetUrl("assets/about-portrait-natural.webp")} alt="陈燕赐个人头像" loading="lazy" decoding="async" />
              </div>
              <div className="about-now"><strong>NOW</strong><span>开放合作 / 求职中</span></div>
              <div className="about-location"><span>25</span><i />XIAMEN</div>
              <div className="about-monogram">CY</div>
            </div>
          </div>

          <div className="about-proof" aria-label="项目数据">
            <BorderGlow className="about-proof-card" edgeSensitivity={24} glowColor="268 88 72" backgroundColor="#100d19" borderRadius={15} glowRadius={30} glowIntensity={.8} coneSpread={24} colors={["#7c3aed", "#c084fc", "#8b5cf6"]}>
              <article><span>EXPERIENCE</span><strong>2<em>+</em></strong><p>年商业视频经验</p></article>
            </BorderGlow>
            <BorderGlow className="about-proof-card" edgeSensitivity={24} glowColor="278 86 74" backgroundColor="#100d19" borderRadius={15} glowRadius={30} glowIntensity={.8} coneSpread={24} colors={["#8b5cf6", "#d8b4fe", "#6d28d9"]}>
              <article><span>TOP PERFORMANCE</span><strong>500<em>W+</em></strong><p>单条核心视频播放</p></article>
            </BorderGlow>
            <BorderGlow className="about-proof-card" edgeSensitivity={24} glowColor="258 88 74" backgroundColor="#100d19" borderRadius={15} glowRadius={30} glowIntensity={.8} coneSpread={24} colors={["#6d28d9", "#a78bfa", "#c084fc"]}>
              <article><span>VIRAL CONTENT</span><strong>6<em>条</em></strong><p>百万级视频产出</p></article>
            </BorderGlow>
            <BorderGlow className="about-proof-card" edgeSensitivity={24} glowColor="288 82 74" backgroundColor="#100d19" borderRadius={15} glowRadius={30} glowIntensity={.8} coneSpread={24} colors={["#9333ea", "#e9d5ff", "#7c3aed"]}>
              <article><span>BUSINESS GROWTH</span><strong>10→100<em>W</em></strong><p>三个月店铺销量级别</p></article>
            </BorderGlow>
          </div>
        </div>
      </section>

      <section className="experience-stage section-shell motion-section" id="experience">
        <div className="experience-glow" />
        <div className="content-width experience-inner">
          <div className="experience-heading">
            <div>
              <p>02 / THE JOURNEY</p>
              <h2 className="motion-title">Work Experience</h2>
              <span>个人经历 / 每一段经历都在塑造现在的我</span>
            </div>
            <div className="experience-range"><small>CHEN YANCI</small><strong>2019 — 2026</strong></div>
          </div>

          <div className="experience-timeline">
            <div className="experience-axis" aria-hidden="true" />
            {experiences.map((item) => (
              <article className={`timeline-item is-${item.side}`} key={item.no}>
                <div className="timeline-date">{item.period}</div>
                <div className="timeline-point" aria-hidden="true"><span>{item.no}</span></div>
                <div className="timeline-card">
                  <p className="timeline-label">{item.label}</p>
                  <h3>{item.company}</h3>
                  <h4>{item.role}</h4>
                  <p className="timeline-summary">{item.summary}</p>
                  <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                  <div className="timeline-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work section-shell motion-section" id="work">
        <div className="content-width">
          <div className="section-label"><span>03</span><span>THE PRACTITIONER / PORTFOLIO</span></div>
          <div className="work-heading">
            <div>
              <p className="work-kicker">VISUAL ARCHIVE · CASE STUDY</p>
              <h2 className="motion-title">作品集<span>/</span>案例分享</h2>
            </div>
            <p>从视觉实验到商业转化，<br />呈现创意如何变成可被看见的结果。</p>
          </div>
          <div className="portfolio-showcase">
            <div className="portfolio-overview">
              <span>SELECTED WORKS / 2024—2026</span>
              <p>AIGC 视觉 · 商业短视频 · 拍摄剪辑</p>
              <b>04 SELECTED CASES</b>
            </div>
            <div className="portfolio-mosaic">
              {portfolioProjects.map((project) => (
                    <article
                      className={`case-card is-${project.layout} visual-${project.visual}${["01", "02", "03", "04"].includes(project.index) ? " is-collection" : ""}`}
                      key={project.index}
                      role={["01", "02", "03", "04"].includes(project.index) ? "button" : undefined}
                      tabIndex={["01", "02", "03", "04"].includes(project.index) ? 0 : undefined}
                      aria-haspopup={["01", "02", "03", "04"].includes(project.index) ? "dialog" : undefined}
                      aria-label={project.index === "01" ? "打开 AIGC动态影像作品合集" : project.index === "02" ? "打开角色与场景概念开发图片合集" : project.index === "03" ? "打开贝氏品牌VLOG案例作品合集" : project.index === "04" ? "打开食品品类内容矩阵作品合集" : undefined}
                      onClick={() => {
                        if (project.index === "01") setActiveCollectionIndex(0);
                        if (project.index === "02") setActiveConceptIndex(0);
                        if (project.index === "03") setActiveVlogIndex(0);
                        if (project.index === "04") setActiveFoodIndex(0);
                      }}
                      onKeyDown={(event) => {
                        if (["01", "02", "03", "04"].includes(project.index) && (event.key === "Enter" || event.key === " ")) {
                          event.preventDefault();
                          if (project.index === "01") setActiveCollectionIndex(0);
                          if (project.index === "02") setActiveConceptIndex(0);
                          if (project.index === "03") setActiveVlogIndex(0);
                          if (project.index === "04") setActiveFoodIndex(0);
                        }
                      }}
                    >
                      <div className="case-media" aria-hidden="true">
                        {project.visual === "showreel" && (
                          <img className="case-cover-image" src={assetUrl("assets/aigc-collection/01.jpg")} alt="" loading="lazy" decoding="async" />
                        )}
                        {project.visual === "ambient" && (
                          <img className="case-cover-image" src={assetUrl("assets/hero-showreel-poster.jpg")} alt="" loading="lazy" decoding="async" />
                        )}
                        {project.visual === "concept-gallery" && (
                          <img className="case-cover-image" src={assetUrl("assets/concept-collection/14.webp")} alt="" loading="lazy" decoding="async" />
                        )}
                        {project.visual === "brand-vlog" && (
                          <div className="vlog-preview-grid">
                            <img src={assetUrl("assets/beishi-vlog/02.jpg")} alt="" loading="lazy" decoding="async" />
                            <img src={assetUrl("assets/beishi-vlog/01.jpg")} alt="" loading="lazy" decoding="async" />
                            <img src={assetUrl("assets/beishi-vlog/03.jpg")} alt="" loading="lazy" decoding="async" />
                          </div>
                        )}
                        {project.visual === "food-matrix" && (
                          <div className="food-preview-grid">
                            <img src={assetUrl("assets/food-content/01.jpg")} alt="" loading="lazy" decoding="async" />
                            <img src={assetUrl("assets/food-content/02.jpg")} alt="" loading="lazy" decoding="async" />
                            <img src={assetUrl("assets/food-content/03.jpg")} alt="" loading="lazy" decoding="async" />
                            <img src={assetUrl("assets/food-content/04.jpg")} alt="" loading="lazy" decoding="async" />
                          </div>
                        )}
                        {project.visual === "metric" && (
                          <><strong className="metric-main">5.0<em>M</em></strong><span className="metric-label">ORGANIC VIEWS / ONE VIDEO</span><div className="metric-wave"><i /><i /><i /><i /><i /><i /></div></>
                        )}
                        {project.visual === "commerce-grid" && (
                          <div className="commerce-scenes"><i><b>01</b></i><i><b>02</b></i><i><b>03</b></i><i><b>04</b></i></div>
                        )}
                        {project.visual === "growth" && (
                          <><div className="growth-axis"><i /><i /><i /><i /><i /><b /></div><strong className="growth-number">10→100<em>W</em></strong><span className="growth-caption">SALES LEVEL / 03 MONTHS</span></>
                        )}
                      </div>
                      <div className="case-shade" />
                      <div className="case-topline"><span>{project.type}</span><b>{project.assetCount}</b></div>
                      <div className="case-copy">
                        <p>作品 / 案例 {project.index}</p>
                        <h4>{project.title}</h4>
                        <span>{project.summary}</span>
                        <div>{project.meta.map((tag) => <small key={tag}>{tag}</small>)}</div>
                      </div>
                      <span className="case-open" aria-hidden="true">↗</span>
                    </article>
              ))}
            </div>
          </div>
          <p className="work-note">更多完整项目、制作过程与成片将持续更新。</p>
        </div>
      </section>

      {activeCollectionIndex !== null && (
        <div
          className="collection-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="collection-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveCollectionIndex(null);
          }}
        >
          <div className="collection-panel">
            <header className="collection-header">
              <div>
                <p>CASE 01 / 05 VIDEOS</p>
                <h2 id="collection-title">AIGC动态影像</h2>
              </div>
              <p className="collection-intro">五支生成式动态影像作品，涵盖概念视觉、角色叙事与电影化动态表达。</p>
              <button className="collection-close" type="button" onClick={() => setActiveCollectionIndex(null)} aria-label="关闭作品合集">×</button>
            </header>

            <div className="collection-stage">
              <video
                key={aigcCollection[activeCollectionIndex].src}
                controls
                playsInline
                preload="metadata"
                poster={aigcCollection[activeCollectionIndex].poster}
                aria-label={aigcCollection[activeCollectionIndex].label}
              >
                <source src={aigcCollection[activeCollectionIndex].src} type="video/mp4" />
              </video>
              <button
                className="collection-arrow is-prev"
                type="button"
                onClick={() => setActiveCollectionIndex((activeCollectionIndex - 1 + aigcCollection.length) % aigcCollection.length)}
                aria-label="上一条视频"
              >←</button>
              <button
                className="collection-arrow is-next"
                type="button"
                onClick={() => setActiveCollectionIndex((activeCollectionIndex + 1) % aigcCollection.length)}
                aria-label="下一条视频"
              >→</button>
              <span className="collection-counter">{String(activeCollectionIndex + 1).padStart(2, "0")} / 05</span>
            </div>

            <div className="collection-thumbs" aria-label="选择作品">
              {aigcCollection.map((item, index) => (
                <button
                  className={index === activeCollectionIndex ? "is-active" : ""}
                  type="button"
                  key={item.id}
                  onClick={() => setActiveCollectionIndex(index)}
                  aria-label={`查看${item.label}`}
                  aria-current={index === activeCollectionIndex ? "true" : undefined}
                >
                  <img src={item.poster} alt="" loading="lazy" decoding="async" />
                  <span>{item.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeConceptIndex !== null && (
        <div
          className="collection-modal concept-collection-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-collection-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveConceptIndex(null);
          }}
        >
          <div className="collection-panel">
            <header className="collection-header">
              <div>
                <p>CASE 02 / 20 IMAGES</p>
                <h2 id="concept-collection-title">角色与场景概念开发</h2>
              </div>
              <p className="collection-intro">角色三视图、服装与表情设定，以及东方幻想场景和世界观概念，共 20 张视觉开发作品。</p>
              <button className="collection-close" type="button" onClick={() => setActiveConceptIndex(null)} aria-label="关闭图片合集">×</button>
            </header>

            <div className="collection-stage is-image">
              <img
                key={conceptCollection[activeConceptIndex].src}
                src={conceptCollection[activeConceptIndex].src}
                alt={conceptCollection[activeConceptIndex].label}
                decoding="async"
              />
              <button
                className="collection-arrow is-prev"
                type="button"
                onClick={() => setActiveConceptIndex((activeConceptIndex - 1 + conceptCollection.length) % conceptCollection.length)}
                aria-label="上一张图片"
              >←</button>
              <button
                className="collection-arrow is-next"
                type="button"
                onClick={() => setActiveConceptIndex((activeConceptIndex + 1) % conceptCollection.length)}
                aria-label="下一张图片"
              >→</button>
              <span className="collection-counter">{String(activeConceptIndex + 1).padStart(2, "0")} / 20</span>
            </div>

            <div className="collection-thumbs is-many" aria-label="选择概念作品">
              {conceptCollection.map((item, index) => (
                <button
                  className={index === activeConceptIndex ? "is-active" : ""}
                  type="button"
                  key={item.id}
                  onClick={() => setActiveConceptIndex(index)}
                  aria-label={`查看${item.label}`}
                  aria-current={index === activeConceptIndex ? "true" : undefined}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                  <span>{item.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeVlogIndex !== null && (
        <div
          className="collection-modal vlog-collection-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vlog-collection-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveVlogIndex(null);
          }}
        >
          <div className="collection-panel">
            <header className="collection-header">
              <div>
                <p>CASE 03 / 04 VIDEOS</p>
                <h2 id="vlog-collection-title">贝氏品牌VLOG案例</h2>
              </div>
              <p className="collection-intro">四支贝氏品牌 VLOG，以生活化实拍、轻叙事和节奏剪辑呈现品牌内容表达。</p>
              <button className="collection-close" type="button" onClick={() => setActiveVlogIndex(null)} aria-label="关闭贝氏品牌VLOG合集">×</button>
            </header>

            <div className="collection-stage is-portrait-video">
              <video
                key={beishiVlogCollection[activeVlogIndex].src}
                controls
                playsInline
                preload="metadata"
                poster={beishiVlogCollection[activeVlogIndex].poster}
                aria-label={beishiVlogCollection[activeVlogIndex].label}
              >
                <source src={beishiVlogCollection[activeVlogIndex].src} type="video/mp4" />
              </video>
              <button
                className="collection-arrow is-prev"
                type="button"
                onClick={() => setActiveVlogIndex((activeVlogIndex - 1 + beishiVlogCollection.length) % beishiVlogCollection.length)}
                aria-label="上一条视频"
              >←</button>
              <button
                className="collection-arrow is-next"
                type="button"
                onClick={() => setActiveVlogIndex((activeVlogIndex + 1) % beishiVlogCollection.length)}
                aria-label="下一条视频"
              >→</button>
              <span className="collection-counter">{String(activeVlogIndex + 1).padStart(2, "0")} / 04</span>
            </div>

            <div className="collection-thumbs is-four" aria-label="选择贝氏品牌VLOG作品">
              {beishiVlogCollection.map((item, index) => (
                <button
                  className={index === activeVlogIndex ? "is-active" : ""}
                  type="button"
                  key={item.id}
                  onClick={() => setActiveVlogIndex(index)}
                  aria-label={`查看${item.label}`}
                  aria-current={index === activeVlogIndex ? "true" : undefined}
                >
                  <img src={item.poster} alt="" loading="lazy" decoding="async" />
                  <span>{item.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeFoodIndex !== null && (
        <div
          className="collection-modal food-collection-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="food-collection-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveFoodIndex(null);
          }}
        >
          <div className="collection-panel">
            <header className="collection-header">
              <div>
                <p>CASE 04 / 08 VIDEOS</p>
                <h2 id="food-collection-title">食品品类内容矩阵</h2>
              </div>
              <p className="collection-intro">八支食品品类短视频，以产品特写、食用场景和节奏化剪辑呈现多样内容表达。</p>
              <button className="collection-close" type="button" onClick={() => setActiveFoodIndex(null)} aria-label="关闭食品品类内容合集">×</button>
            </header>

            <div className="collection-stage is-portrait-video">
              <video
                key={foodContentCollection[activeFoodIndex].src}
                controls
                playsInline
                preload="metadata"
                poster={foodContentCollection[activeFoodIndex].poster}
                aria-label={foodContentCollection[activeFoodIndex].label}
              >
                <source src={foodContentCollection[activeFoodIndex].src} type="video/mp4" />
              </video>
              <button
                className="collection-arrow is-prev"
                type="button"
                onClick={() => setActiveFoodIndex((activeFoodIndex - 1 + foodContentCollection.length) % foodContentCollection.length)}
                aria-label="上一条视频"
              >←</button>
              <button
                className="collection-arrow is-next"
                type="button"
                onClick={() => setActiveFoodIndex((activeFoodIndex + 1) % foodContentCollection.length)}
                aria-label="下一条视频"
              >→</button>
              <span className="collection-counter">{String(activeFoodIndex + 1).padStart(2, "0")} / 08</span>
            </div>

            <div className="collection-thumbs is-many" aria-label="选择食品品类内容作品">
              {foodContentCollection.map((item, index) => (
                <button
                  className={index === activeFoodIndex ? "is-active" : ""}
                  type="button"
                  key={item.id}
                  onClick={() => setActiveFoodIndex(index)}
                  aria-label={`查看${item.label}`}
                  aria-current={index === activeFoodIndex ? "true" : undefined}
                >
                  <img src={item.poster} alt="" loading="lazy" decoding="async" />
                  <span>{item.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <section className="strengths capabilities-stage motion-section" id="strengths">
        <div className="capabilities-grid" aria-hidden="true" />
        <div className="capabilities-ghost" aria-hidden="true">CAPABILITIES</div>
        <div className="capabilities-inner content-width section-shell">
          <div className="section-label capability-label">
            <span>04</span><span>CAPABILITIES / 个人优势</span><span className="section-screen">SCREEN 05</span>
          </div>

          <div className="strength-header">
            <div>
              <p className="capability-kicker">THE VALUE I BRING</p>
              <h2 className="motion-title">WHY<br /><span>ME?</span></h2>
            </div>
            <div className="capability-manifesto">
              <span>DESIGN × MOTION × AI × GROWTH</span>
              <p>不只完成一条片子，而是把审美判断、影像执行、AI 效率与数据反馈，整合成一套可持续迭代的内容工作流。</p>
              <div><i>01</i><b>一人多能</b><i>02</i><b>快速落地</b><i>03</i><b>结果导向</b></div>
            </div>
          </div>

          <div className="strength-grid">
            {strengths.map((item) => (
              <article className="capability-card" key={item.no}>
                <div className="capability-card-top">
                  <span className="strength-no">{item.no}</span>
                  <span>{item.index} / 04</span>
                </div>
                <div className="capability-card-copy">
                  <p className="capability-en">{item.en}</p>
                  <h3>{item.title}</h3>
                  <p className="capability-description">{item.text}</p>
                </div>
                <div className="capability-tags">
                  {item.tags.split(" / ").map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <span className="capability-watermark" aria-hidden="true">{item.no}</span>
              </article>
            ))}
          </div>

          <div className="capability-flow" aria-label="内容工作流">
            <small>WORKFLOW</small>
            <span>INSIGHT</span><i>→</i><span>CONCEPT</span><i>→</i><span>PRODUCTION</span><i>→</i><span>DELIVERY</span><i>→</i><span>OPTIMIZE</span>
          </div>

          <div className="tool-cloud" aria-label="专业工具">
            {['PREMIERE PRO', 'AFTER EFFECTS', '剪映', 'MIDJOURNEY', 'COMFYUI', '即梦', '可灵', 'CHATGPT', 'GEMINI'].map((tool) => (
              <span className="capability-tool" key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </section>

      <footer className="contact motion-section" id="contact">
        <div className="contact-grid" />
        <div className="contact-inner content-width">
          <div className="section-label light"><span>05</span><span>LET&apos;S TALK / 联系我</span></div>
          <p className="contact-kicker">HAVE A PROJECT IN MIND?</p>
          <h2 className="motion-title">LET’S MAKE<br />SOMETHING <span>VISIBLE.</span></h2>
          <a className="email-link" href="mailto:15105922470@163.com">15105922470@163.com <span>↗</span></a>
          <div className="footer-bottom">
            <div><p>陈燕赐 / CHEN YANCI</p><p>AI DESIGNER &amp; VIDEO EDITOR</p></div>
            <div><p>BASED IN XIAMEN, CHINA</p><p>OPEN TO FULL-TIME &amp; PROJECTS</p></div>
            <div className="footer-time">PORTFOLIO © 2026</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
