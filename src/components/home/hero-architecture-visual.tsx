"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Tactile isometric modular architecture graphic inspired by the visual reference:
 * warm alabaster/stone geometric blocks, recessed circular dial, cobalt sphere,
 * translucent refraction planes, brushed metallic nodes, and amber sensor disc.
 * Contains zero hardcoded company branding.
 */
export function HeroArchitectureVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[600px] select-none" aria-hidden="true">
      <svg
        viewBox="0 0 640 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full overflow-visible drop-shadow-[0_24px_45px_rgba(31,30,28,0.06)]"
      >
        <defs>
          {/* Warm stone block gradients */}
          <linearGradient id="stoneTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDFCFA" />
            <stop offset="100%" stopColor="#F1EDE5" />
          </linearGradient>
          <linearGradient id="stoneLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECE7DE" />
            <stop offset="100%" stopColor="#DCD5C9" />
          </linearGradient>
          <linearGradient id="stoneRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E1DBD0" />
            <stop offset="100%" stopColor="#CFC7B9" />
          </linearGradient>

          {/* Recessed dish / shadow gradients */}
          <radialGradient id="recessBowl" cx="55%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#F9F7F3" />
            <stop offset="62%" stopColor="#E6E0D6" />
            <stop offset="100%" stopColor="#CEC7BA" />
          </radialGradient>

          {/* Cobalt Sphere */}
          <radialGradient id="cobaltSphere" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#6D8DF5" />
            <stop offset="38%" stopColor="#264EC7" />
            <stop offset="85%" stopColor="#1A3A9C" />
            <stop offset="100%" stopColor="#122B78" />
          </radialGradient>

          {/* Amber Disc */}
          <linearGradient id="amberDisc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7A73B" />
            <stop offset="55%" stopColor="#E48A17" />
            <stop offset="100%" stopColor="#C46E09" />
          </linearGradient>

          {/* Brushed Metallic Node */}
          <linearGradient id="metalCap" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8D6D0" />
            <stop offset="45%" stopColor="#A9A6A0" />
            <stop offset="70%" stopColor="#E5E3DD" />
            <stop offset="100%" stopColor="#8E8B85" />
          </linearGradient>

          {/* Translucent glass / acrylic fins */}
          <linearGradient id="glassFin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#E9E6DE" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#C8C2B6" stopOpacity="0.65" />
          </linearGradient>

          {/* Soft floor shadow */}
          <radialGradient id="ambientFloorShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1F1E1C" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1F1E1C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient ground shadows */}
        <ellipse cx="320" cy="368" rx="235" ry="72" fill="url(#ambientFloorShadow)" />

        {/* Back-right diagonal modular blocks (Amber & Metallic Sensor Nodes) */}
        <g>
          {/* Upper-right amber block */}
          <polygon
            points="515,105 585,145 515,185 445,145"
            fill="url(#stoneTop)"
            stroke="#E5DFD3"
            strokeWidth="1"
          />
          <polygon points="445,145 515,185 515,245 445,205" fill="url(#stoneLeft)" />
          <polygon points="515,185 585,145 585,205 515,245" fill="url(#stoneRight)" />
          {/* Amber circular inset */}
          <ellipse cx="515" cy="145" rx="28" ry="16" fill="#D5CEC1" />
          <ellipse cx="515" cy="147" rx="24" ry="13.5" fill="url(#amberDisc)" />

          {/* Mid-right metallic block */}
          <polygon
            points="440,148 510,188 440,228 370,188"
            fill="url(#stoneTop)"
            stroke="#E5DFD3"
            strokeWidth="1"
          />
          <polygon points="370,188 440,228 440,288 370,248" fill="url(#stoneLeft)" />
          <polygon points="440,228 510,188 510,248 440,288" fill="url(#stoneRight)" />
          {/* Metallic node */}
          <ellipse cx="440" cy="188" rx="23" ry="13" fill="#B8B3A8" />
          <ellipse cx="440" cy="186" rx="21" ry="12" fill="url(#metalCap)" />
        </g>

        {/* Left recessed dial module */}
        <g>
          <polygon
            points="275,182 375,240 275,298 175,240"
            fill="url(#stoneTop)"
            stroke="#E5DFD3"
            strokeWidth="1"
          />
          <polygon points="175,240 275,298 275,356 175,298" fill="url(#stoneLeft)" />
          <polygon points="275,298 375,240 375,298 275,356" fill="url(#stoneRight)" />

          {/* Recessed dial well */}
          <ellipse cx="275" cy="240" rx="58" ry="33.5" fill="#DFD9CD" />
          <ellipse cx="275" cy="242" rx="52" ry="30" fill="#ECE7DE" />
          {/* Arc segment inside dial */}
          <path
            d="M233 242 C233 228 252 218 275 218 C295 218 311 226 315 236 L295 239 C292 233 284 229 275 229 C261 229 250 235 250 242 C250 249 261 255 275 255 L275 266 C252 266 233 255 233 242 Z"
            fill="#FAF9F6"
            stroke="#D6CFC2"
            strokeWidth="1"
          />
          <ellipse
            cx="275"
            cy="241"
            rx="18"
            ry="10.5"
            fill="#F4F1EA"
            stroke="#DFD9CD"
            strokeWidth="1"
          />
          {/* Subtle indicator dot */}
          <ellipse cx="275" cy="202" rx="5" ry="3" fill="#FAF9F6" />
        </g>

        {/* Center primary bowl block with Cobalt Sphere */}
        <g>
          <polygon
            points="375,240 475,298 375,356 275,298"
            fill="url(#stoneTop)"
            stroke="#E5DFD3"
            strokeWidth="1"
          />
          <polygon points="275,298 375,356 375,414 275,356" fill="url(#stoneLeft)" />
          <polygon points="375,356 475,298 475,356 375,414" fill="url(#stoneRight)" />

          {/* Recessed spherical bowl */}
          <ellipse cx="375" cy="298" rx="60" ry="34.5" fill="url(#recessBowl)" />
          {/* Cast shadow of cobalt sphere */}
          <ellipse cx="386" cy="304" rx="28" ry="15" fill="#1F1E1C" fillOpacity="0.16" />

          {/* Interactive / subtle float Cobalt Sphere */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <circle cx="390" cy="283" r="30" fill="url(#cobaltSphere)" />
            <ellipse
              cx="379"
              cy="271"
              rx="9"
              ry="5"
              transform="rotate(-24 379 271)"
              fill="#FFFFFF"
              fillOpacity="0.38"
            />
          </motion.g>
        </g>

        {/* Layered Translucent Glass / Acrylic Compute Slices */}
        <g>
          {[0, 1, 2, 3].map((idx) => {
            const dx = idx * 14;
            const dy = idx * 8;
            return (
              <g key={idx} transform={`translate(${dx}, ${dy})`}>
                <polygon
                  points="250,312 290,289 290,342 250,365"
                  fill="url(#glassFin)"
                  stroke="#FFFFFF"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                />
              </g>
            );
          })}
        </g>

        {/* Front-left sculpted block with metallic cylinder */}
        <g>
          <polygon
            points="180,344 252,386 180,428 108,386"
            fill="url(#stoneTop)"
            stroke="#E5DFD3"
            strokeWidth="1"
          />
          <polygon points="108,386 180,428 180,478 108,436" fill="url(#stoneLeft)" />
          <polygon points="180,428 252,386 252,436 180,478" fill="url(#stoneRight)" />
          <ellipse cx="180" cy="382" rx="26" ry="15" fill="#B2ADA2" />
          <ellipse cx="180" cy="376" rx="26" ry="15" fill="url(#metalCap)" />
          <ellipse
            cx="180"
            cy="376"
            rx="21"
            ry="11.5"
            fill="none"
            stroke="#F8F7F4"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </g>

        {/* Bottom-right architectural wave ribbon */}
        <g opacity="0.92">
          <path
            d="M360 470 C395 430, 445 450, 480 412 C515 374, 560 392, 605 352 L605 405 C565 440, 520 426, 485 462 C455 492, 410 478, 380 495 Z"
            fill="url(#stoneTop)"
            stroke="#E5DFD3"
            strokeWidth="1"
          />
          <path
            d="M380 495 C410 478, 455 492, 485 462 C520 426, 565 440, 605 405 L605 432 C565 465, 520 452, 485 486 C460 508, 425 500, 395 508 Z"
            fill="url(#stoneRight)"
          />
        </g>
      </svg>
    </div>
  );
}
