import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import homePhoto from '../../assets/profile/home.jpeg';
import './NameTag.css';

const NameTag = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Directly transform horizontal movement into rotation for instant response
  const rotate = useTransform(x, [-300, 300], [-20, 20]);

  // Dynamically create the SVG path for the lanyard to make it curve naturally
  const pathString = useTransform(() => {
    const latestX = x.get();
    const latestY = y.get();

    // Anchor point (top of the screen/container)
    const startX = 0;
    const startY = -250;

    // Card attachment point
    const endX = latestX;
    const endY = latestY;

    // Control point for the Bezier curve
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;

    // Calculate the distance to simulate slack (string becoming loose)
    const dist = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
    const slack = Math.max(0, 250 - dist);

    // Offset the control point based on movement and slack to create a bouncy curve
    const controlX = midX + (latestX * 0.2);
    const controlY = midY + (slack * 1.5);

    return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;
  });

  return (
    <motion.div
      className="nametag-container"
      initial={{ y: -1000 }}
      animate={{ y: 0 }}
      transition={{
        type: "spring",
        stiffness: 50,
        damping: 10,
        delay: 0.5
      }}
    >
      {/* SVG for the Lanyard to draw the curve */}
      <svg style={{
        position: 'absolute',
        top: 250,
        left: '50%',
        width: 1,
        height: 1,
        overflow: 'visible',
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {/* Background stroke for border effect */}
        <motion.path
          d={pathString}
          stroke="#333"
          strokeWidth="18"
          fill="none"
          strokeLinecap="round"
        />
        {/* Main lanyard color */}
        <motion.path
          d={pathString}
          stroke="#111"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
          id="lanyard-path"
        />
        {/* Text along the path */}
        <text fill="white" fontSize="11" letterSpacing="3" opacity="0.8" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
          <textPath href="#lanyard-path" startOffset="50%" textAnchor="middle">
            3D CARD &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 3D CARD
          </textPath>
        </text>
      </svg>

      {/* The Draggable Card */}
      <motion.div
        className="nametag-physics-wrapper"
        style={{ x, y, rotate, marginTop: '250px', zIndex: 2 }}
        drag
        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
        dragElastic={1}
        dragTransition={{ bounceStiffness: 150, bounceDamping: 15 }}
        whileTap={{ cursor: "grabbing" }}
      >
        <div className="nametag-clip"></div>

        <div className="nametag-card">
          <div className="nametag-photo-placeholder">
            <img
              src={homePhoto}
              alt="Profile"
              draggable="false"
              style={{ pointerEvents: 'none' }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default NameTag;
