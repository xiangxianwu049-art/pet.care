'use client';

import { useEffect, useState } from "react";

const slides = [
  { image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=80", alt: "企银管家接待前台", title: "接待前台", text: "到店后由顾问接待，先确认基础需求与沟通节奏。", aria: "查看接待前台" },
  { image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1500&q=80", alt: "企银管家洽谈空间", title: "独立洽谈空间", text: "适合一对一梳理征信、经营、资产和还款计划。", aria: "查看洽谈空间" },
  { image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1500&q=80", alt: "企银管家办公环境", title: "办公协同区", text: "顾问团队统一整理材料清单，持续同步申请进度。", aria: "查看办公环境" },
] as const;

export default function EnvironmentSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="environment-slider" aria-label="公司环境轮播图">
      <div className="slider-dots" aria-label="轮播切换">
        {slides.map((slide, index) => (
          <button className={"slider-dot" + (index === activeSlide ? " is-active" : "")} type="button" aria-label={slide.aria} onClick={() => showSlide(index)} key={slide.title} />
        ))}
      </div>
      <div className="slides" style={{ transform: "translateX(-" + activeSlide * 100 + "%)" }}>
        {slides.map((slide) => (
          <figure className="slide" key={slide.title}>
            <img src={slide.image} alt={slide.alt} />
            <figcaption className="slide-caption">
              <strong>{slide.title}</strong>
              <span>{slide.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="slider-controls">
        <button className="slider-btn" type="button" aria-label="上一张" onClick={() => showSlide(activeSlide - 1)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button className="slider-btn" type="button" aria-label="下一张" onClick={() => showSlide(activeSlide + 1)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
