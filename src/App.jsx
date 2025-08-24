import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import Card from "./Card";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const cardsData = [
  { id: 1, title: "Beginners friendly", desc: "Jump right in! Our resources cater to all skill levels.", color: "#d8ff41" },
  { id: 2, title: "Easy to implement", desc: "Get started effortlessly with our code snippets.", color: "#a0ff80" },
  { id: 3, title: "Performance optimized", desc: "Built with efficiency in mind: combining performance with creativity.", color: "#92ffae" },
];

export default function App() {
  const cardsRef = useRef([]);
  const [scrollDirection, setScrollDirection] = useState(null);
  const lastScrollTop = useRef(0);

  useEffect(() => {
    // Smooth scroll init
    const lenis = new Lenis({ smooth: true, lerp: 0.1 });

    function raf(t) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Detect scroll direction with ScrollTrigger instance
    ScrollTrigger.create({
      onUpdate: (self) => {
        const currentScroll = self.scroll();
        setScrollDirection(currentScroll > lastScrollTop.current ? "down" : "up");
        lastScrollTop.current = currentScroll <= 0 ? 0 : currentScroll; // For Mobile or negative scrolling
      }
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);

  useEffect(() => {
    if (!scrollDirection) return;

    cardsRef.current.forEach((card, i) => {
      // Clear previous animations to avoid conflicts
      gsap.killTweensOf(card);

      const isDown = scrollDirection === "down";

      // Calculate diagonal positions for cards dynamically
      let xPos, yPos;
      if (isDown) {
        // Left to right diagonal on scroll down
        // third card top right (index 2), second middle (1), first bottom left (0)
        // y from top (0) to bottom (2), x diagonal from left(0) to right(1)
        xPos = (i / 2) * 100; // e.g., 0, 50, 100%
        yPos = (2 - i) * 150; // 300, 150, 0 px from top
      } else {
        // Right to left diagonal on scroll up
        // first card top left (0), second middle (1), third card bottom right (2)
        xPos = (1 - i / 2) * 100; // e.g., 100, 50, 0%
        yPos = i * 150; // 0, 150, 300
      }

      // Animate cards to positions with fade in + slide from top in sequence
      gsap.fromTo(card,
        {
          opacity: 0,
          x: 0,
          y: yPos - 50
        },
        {
          opacity: 1,
          x: xPos,
          y: yPos,
          delay: i * 0.25,
          duration: 0.7,
          ease: "power2.out"
        });
    });
  }, [scrollDirection]);

  return (
    <div className="container">
      <header className="header">
        <span className="logo">Made With Gsap</span>
        <nav className="nav">
          <span>Collection<sup>50</sup></span>
          <span>Pricing</span>
          <span>FAQ</span>
        </nav>
        <div className="right">
          <span className="signin">SIGN IN</span>
          <button className="start-btn">↳ START LEARNING NOW</button>
        </div>
      </header>
      <main className="main-content" style={{ height: "500px", position: "relative" }}>
        {cardsData.map((card, i) => (
          <Card
            key={card.id}
            title={card.title}
            desc={card.desc}
            color={card.color}
            ref={(el) => (cardsRef.current[i] = el)}
          />
        ))}
      </main>
    </div>
  );
}
