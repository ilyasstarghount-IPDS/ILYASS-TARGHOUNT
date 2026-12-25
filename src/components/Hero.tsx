
import { useEffect, useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Play,
} from "lucide-react";

import heroImage from "../assets/hero-new.png";
import "../styles/hero.css";

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSceneRef = useRef<HTMLDivElement>(null);

  // Scroll transition
  const { scrollYProgress } = useScroll({
    target: videoSceneRef,
    offset: ["start start", "end start"],
  });

  // Video fades out gradually
  const videoOpacity = useTransform(
    scrollYProgress,
    [0, 0.4, 0.85],
    [1, 0.65, 0]
  );

  // Profile appears gradually
  const profileOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7],
    [0.65, 0.85, 1]
  );

  // Profile moves upward
  const profileY = useTransform(
    scrollYProgress,
    [0, 0.7],
    [55, 0]
  );

  // Play video in fullscreen
  const handlePlayVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.currentTime = 0;
      video.muted = false;
      video.controls = true;

      await video.play();

      if (video.requestFullscreen) {
        await video.requestFullscreen();
      }
    } catch (error) {
      console.error("Erreur vidéo :", error);

      video.muted = true;
      video.controls = false;
    }
  };

  // Restore background video after fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      const video = videoRef.current;
      if (!video) return;

      if (!document.fullscreenElement) {
        video.muted = true;
        video.controls = false;
        video.play().catch(() => {});
      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  return (
    <section id="home" className="hero">

      {/* CINEMATIC VIDEO */}

      <motion.div
        ref={videoSceneRef}
        className="hero-video-scene"
        style={{ opacity: videoOpacity }}
      >
        <video
          ref={videoRef}
          className="hero-background-video"
          src="/videos/my-story.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        <div className="hero-video-overlay"></div>

        <button
          className="hero-video-play"
          onClick={handlePlayVideo}
          aria-label="Regarder mon histoire"
          title="Regarder mon histoire"
        >
          <Play size={30} fill="currentColor" />
        </button>
      </motion.div>

      {/* PROFILE INFORMATION */}

      <motion.div
        className="hero-profile-section"
        style={{
          opacity: profileOpacity,
          y: profileY,
        }}
      >
        <div className="hero-grid"></div>

        <div className="hero-circle hero-circle-1"></div>
        <div className="hero-circle hero-circle-2"></div>
        <div className="hero-circle hero-circle-3"></div>

        <div className="hero-blur hero-blur-1"></div>
        <div className="hero-blur hero-blur-2"></div>

        <div className="hero-container">

          {/* LEFT CONTENT */}

          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">
              Bonjour, je suis
            </span>

            <h1 className="hero-title">
              Ilyass
              <br />
              <span>Targhount</span>
            </h1>

            <TypeAnimation
              sequence={[
                "Ingénierie Pédagogique",
                2000,
                "Digital Learning Designer",
                2000,
                "Concepteur e-learning",
                2000,
                "Instructional Designer",
                2000,
                "IA appliquée à l'éducation",
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="hero-job"
            />

            <p className="hero-description">
              Passionné par l'innovation pédagogique,
              je conçois des expériences d'apprentissage
              interactives grâce au Digital Learning,
              aux technologies éducatives et à
              l'intelligence artificielle.
            </p>

            {/* STATS */}

            <div className="hero-stats">
              <div className="stat-card">
                <h3>10+</h3>
                <p>Projets réalisés</p>
              </div>

              <div className="stat-card">
                <h3>15+</h3>
                <p>Outils maîtrisés</p>
              </div>

              <div className="stat-card">
                <h3>5+</h3>
                <p>Expériences</p>
              </div>
            </div>

            {/* BUTTONS */}

            <div className="hero-buttons">
              <a href="/projects" className="btn-primary">
                Voir mes projets
                <ArrowRight size={18} />
              </a>

              <a
                href="/CV_Ilyass_Targhount.pdf"
                download="CV_Ilyass_Targhount.pdf"
                className="cv-btn"
              >
                <Download size={18} />
                Télécharger mon CV
              </a>
            </div>

            {/* SOCIAL LINKS */}

            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/ilyass-targhount-9219303b1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="https://github.com/ilyasstarghount-IPDS"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>

              <a href="/contact" aria-label="Contact">
                <Mail size={20} />
              </a>

              <a
                href="https://wa.me/212674258927"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT CONTENT - PROFILE IMAGE */}

          <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-image-wrapper">
              <div className="hero-image-glow"></div>

              <div className="hero-image-card">
                <img
                  src={heroImage}
                  alt="Ilyass Targhount"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
