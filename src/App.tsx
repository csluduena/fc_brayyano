import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useSpring, animated, config } from 'react-spring'
import './App.css'

function App() {
  const [currentSection, setCurrentSection] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const totalSections = 5

  const scrollSpring = useSpring({
    transform: `translateY(-${currentSection * 100}vh)`,
    config: { ...config.slow, tension: 120, friction: 40 }
  })

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      
      if (isScrolling) return

      setIsScrolling(true)
      
      if (e.deltaY > 0 && currentSection < totalSections - 1) {
        setCurrentSection(prev => prev + 1)
      } else if (e.deltaY < 0 && currentSection > 0) {
        setCurrentSection(prev => prev - 1)
      }

      setTimeout(() => setIsScrolling(false), 800)
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false })
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel)
      }
    }
  }, [currentSection, isScrolling])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling) return

      if (e.key === 'ArrowDown' && currentSection < totalSections - 1) {
        setIsScrolling(true)
        setCurrentSection(prev => prev + 1)
        setTimeout(() => setIsScrolling(false), 800)
      } else if (e.key === 'ArrowUp' && currentSection > 0) {
        setIsScrolling(true)
        setCurrentSection(prev => prev - 1)
        setTimeout(() => setIsScrolling(false), 800)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSection, isScrolling])

  return (
    <div ref={containerRef} className="app-container">
      <style>{`
        body { overflow: hidden; }
        .app-container { overflow: hidden; }
      `}</style>

      <motion.div 
        className="dynamic-background"
        animate={{
          background: [
            'linear-gradient(45deg, #ff0080, #ff8000, #ffff00)',
            'linear-gradient(135deg, #00ff80, #00ffff, #0080ff)',
            'linear-gradient(225deg, #8000ff, #ff0080, #ff8000)',
            'linear-gradient(315deg, #ffff00, #80ff00, #00ff80)',
            'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1)'
          ][currentSection] || 'linear-gradient(45deg, #ff0080, #ff8000, #ffff00)',
          filter: `hue-rotate(${currentSection * 72}deg) saturate(${1.5 + currentSection * 0.2})`
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <div className="particles-container">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="reactive-particle"
            animate={{
              x: [0, Math.sin(currentSection + i) * 100, 0],
              y: [0, Math.cos(currentSection + i) * 100, 0],
              scale: [0.5, 1 + currentSection * 0.2, 0.5],
              rotate: [0, 360 + currentSection * 90],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 2 + i * 0.1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.05
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <animated.div className="sections-container" style={scrollSpring}>
        
        <section className="section section-1">
          <motion.div
            className="content-container"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
              opacity: currentSection === 0 ? 1 : 0.3,
              scale: currentSection === 0 ? 1 : 0.8,
              rotateY: currentSection === 0 ? 0 : -45
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="mega-text hola-text"
              animate={{
                textShadow: [
                  "0 0 40px #ff0080, 0 0 80px #ff0080, 0 0 120px #ff0080",
                  "0 0 40px #00ff80, 0 0 80px #00ff80, 0 0 120px #00ff80",
                  "0 0 40px #8000ff, 0 0 80px #8000ff, 0 0 120px #8000ff"
                ],
                scale: [1, 1.05, 1],
                filter: [
                  "hue-rotate(0deg) saturate(2) brightness(1.2)",
                  "hue-rotate(120deg) saturate(3) brightness(1.5)",
                  "hue-rotate(240deg) saturate(2) brightness(1.2)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Holis
            </motion.h1>
            
            <motion.div 
              className="subtitle"
              animate={{
                y: [0, -10, 0],
                opacity: [0.7, 1, 0.7],
                scale: [0.9, 1, 0.9]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            >
             putín
            </motion.div>
          </motion.div>

          <motion.img
            src="/images/BrayanFC.png"
            alt="Brian"
            className="floating-brian brian-1"
            animate={{
              rotate: [0, 360],
              scale: [0.8, 1.2, 0.8],
              x: [0, 50, -50, 0],
              y: [0, -30, 30, 0],
              filter: [
                "hue-rotate(0deg) saturate(1.5) brightness(1.2)",
                "hue-rotate(180deg) saturate(2) brightness(1.5)",
                "hue-rotate(360deg) saturate(1.5) brightness(1.2)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </section>

        <section className="section section-2">
          <motion.div
            className="growing-container"
            animate={{
              scale: currentSection === 1 ? [0.5, 1.5, 1] : 0.5,
              rotate: currentSection === 1 ? [0, 180, 360] : 0,
              opacity: currentSection === 1 ? 1 : 0.2
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <motion.img
              src="/images/BrayanFC (1).png"
              alt="Brian Growing"
              className="growing-brian"
              animate={{
                scale: currentSection === 1 ? [1, 2, 1.5] : 0.5,
                filter: [
                  "blur(0px) saturate(2) brightness(1.3)",
                  "blur(2px) saturate(3) brightness(1.8)",
                  "blur(0px) saturate(2) brightness(1.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <motion.div
            className="side-text"
            animate={{
              x: currentSection === 1 ? [100, 0] : 100,
              opacity: currentSection === 1 ? 1 : 0,
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h2 className="side-title">VLLC</h2>
          </motion.div>
        </section>

        <section className="section section-3">
          <AnimatePresence>
            {currentSection === 2 && (
              <motion.div
                className="explosion-container"
                initial={{ scale: 0, rotate: 0 }}
                animate={{ 
                  scale: [0, 3, 1],
                  rotate: [0, 720, 360],
                  opacity: [0, 1, 1]
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
              >
                <motion.h1 
                  className="mega-text brian-explosion"
                  animate={{
                    textShadow: [
                      "0 0 50px #ff6b6b, 0 0 100px #4ecdc4, 0 0 150px #45b7d1",
                      "0 0 50px #4ecdc4, 0 0 100px #45b7d1, 0 0 150px #ff6b6b",
                      "0 0 50px #45b7d1, 0 0 100px #ff6b6b, 0 0 150px #4ecdc4"
                    ],
                    filter: [
                      "hue-rotate(0deg) contrast(2) brightness(1.5)",
                      "hue-rotate(120deg) contrast(3) brightness(2)",
                      "hue-rotate(240deg) contrast(2) brightness(1.5)"
                    ]
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <span className="glitch-text" data-text="FUCK CSS">FUCK CSS</span>
                </motion.h1>
              </motion.div>
            )}
          </AnimatePresence>

          {['/images/BrayanFC (2).png', '/images/BrayanFCs.png'].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt={`Brian ${i}`}
              className={`exploding-brian brian-${i + 2}`}
              animate={{
                scale: currentSection === 2 ? [0, 2, 0.5] : 0,
                rotate: currentSection === 2 ? [0, 360 * (i + 1)] : 0,
                x: currentSection === 2 ? [0, (i % 2 ? 200 : -200), 0] : 0,
                y: currentSection === 2 ? [0, (i % 2 ? -100 : 100), 0] : 0,
                opacity: currentSection === 2 ? [0, 1, 0.8] : 0
              }}
              transition={{ duration: 2, delay: i * 0.3 }}
            />
          ))}
        </section>

        <section className="section section-4">
          <motion.div
            className="party-container"
            animate={{
              scale: currentSection === 3 ? 1 : 0.5,
              opacity: currentSection === 3 ? 1 : 0
            }}
            transition={{ duration: 1 }}
          >
            <motion.h2 
              className="party-text"
              animate={{
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
                color: ['#ff0080', '#00ff80', '#8000ff', '#ff0080']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Brian Brayan Bran Brain Braian Brian't Brian Brayan Brain Braian Brian't Brian Brayan Brain Braian Brian't Brian Brayan Brain Braian Brian't   
            </motion.h2>
          </motion.div>

          {[
            '/images/1.png',
            '/images/brave_Bp0XksXcYE.png',
            '/images/BrayanFC.png',
            '/images/BrayanFC (1).png'
          ].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt={`Dancing Brian ${i}`}
              className={`dancing-brian dancing-${i}`}
              animate={{
                rotate: currentSection === 3 ? [0, 360] : 0,
                scale: currentSection === 3 ? [0.5, 1.5, 1] : 0,
                x: currentSection === 3 ? [0, Math.sin(i) * 100, 0] : 0,
                y: currentSection === 3 ? [0, Math.cos(i) * 100, 0] : 0,
                filter: [
                  `hue-rotate(${i * 90}deg) saturate(2)`,
                  `hue-rotate(${i * 90 + 180}deg) saturate(3)`,
                  `hue-rotate(${i * 90}deg) saturate(2)`
                ]
              }}
              transition={{ 
                duration: 2 + i * 0.5, 
                repeat: Infinity, 
                delay: i * 0.2 
              }}
            />
          ))}
        </section>

        <section className="section section-5">
          <motion.div
            className="final-container"
            animate={{
              scale: currentSection === 4 ? 1 : 0,
              opacity: currentSection === 4 ? 1 : 0
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <motion.h1 
              className="mega-text final-text"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                scale: [1, 1.1, 1],
                filter: [
                  "drop-shadow(0 0 30px #ff0080) brightness(1.5)",
                  "drop-shadow(0 0 60px #00ff80) brightness(2)",
                  "drop-shadow(0 0 30px #8000ff) brightness(1.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              EFE CE papu
            </motion.h1>
            
            <motion.div 
              className="birthday-subtitle"
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [0.9, 1.1, 0.9]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            >
            𝔗є  🆀µ𝓲Σ𝔯σ  𝔴ค¢𝐡๏
            </motion.div>
          </motion.div>

          <div className="mega-confetti">
            {[...Array(100)].map((_, i) => (
              <motion.div
                key={i}
                className="confetti-piece"
                animate={{
                  y: currentSection === 4 ? [-100, window.innerHeight + 100] : -100,
                  rotate: [0, 360],
                  x: [0, Math.random() * 400 - 200],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: currentSection === 4 ? Infinity : 0,
                  delay: Math.random() * 2,
                  ease: "linear"
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`
                }}
              />
            ))}
          </div>
        </section>
      </animated.div>

      <div className="section-indicators">
        {[...Array(totalSections)].map((_, i) => (
          <motion.div
            key={i}
            className={`indicator ${currentSection === i ? 'active' : ''}`}
            animate={{
              scale: currentSection === i ? 1.5 : 1,
              backgroundColor: currentSection === i ? '#fff' : 'rgba(255,255,255,0.5)'
            }}
            onClick={() => {
              if (!isScrolling) {
                setIsScrolling(true)
                setCurrentSection(i)
                setTimeout(() => setIsScrolling(false), 800)
              }
            }}
          />
        ))}
      </div>

      {currentSection === 0 && (
        <motion.div
          className="scroll-hint"
          animate={{
            y: [0, 10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          01001001 00100000 01101101 01101001 01110011 01110011 00100000 01000111 01100001 01101110 01101111 01101110 
        </motion.div>
      )}
    </div>
  )
}

export default App