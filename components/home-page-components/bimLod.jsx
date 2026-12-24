import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaLayerGroup, FaClock, FaComments } from "react-icons/fa";
import { animationVariants } from "../../constants/animationVariants";

const levels = [
  {
    lod: "LOD 100",
    stage: "Conceptual",
    desc: "Basic conceptual design: a simple mass showing the approximate shape of the building.",
    use: "Early design, feasibility study",
  },
  {
    lod: "LOD 200",
    stage: "Schematic",
    desc: "Basic building form with approximate shape, size and location.",
    use: "Concept design, preliminary planning",
  },
  {
    lod: "LOD 300",
    stage: "Design Development",
    desc: "Detailed design with accurate dimensions and materials.",
    use: "Detailed design & coordination",
  },
  {
    lod: "LOD 350",
    stage: "Construction Documentation",
    desc: "Construction details and connections, including how building systems interface.",
    use: "Detailed drawings, MEP coordination",
  },
  {
    lod: "LOD 400",
    stage: "Construction",
    desc: "Actual construction-level model with real components.",
    use: "Construction & site use",
  },
  {
    lod: "LOD 500",
    stage: "As-Built",
    desc: "Final as-built model showing the actual building details.",
    use: "Facility management, maintenance",
  },
];

const purposes = [
  {
    icon: <FaLayerGroup />,
    title: "The right detail at every stage",
    desc: "Each model carries the level of detail and accuracy its project stage calls for, so planning is based on reliable information.",
  },
  {
    icon: <FaClock />,
    title: "Time and cost savings",
    desc: "Agreeing the level up front avoids over-modelling early and rework later.",
  },
  {
    icon: <FaComments />,
    title: "Clear communication",
    desc: "Every project team knows what a model can, and cannot, be relied on for.",
  },
];

// Home page section: how our BIM models comply with Level of Development.
const BimLod = () => {
  const sectionRef = useRef(null);
  const { hash, key } = useLocation();
  // Router links to "/#bim" (navbar) don't scroll on their own. Wait a frame
  // so this runs after the layout's scroll-to-top on a page change.
  useEffect(() => {
    if (hash !== "#bim") return;
    const id = requestAnimationFrame(() =>
      sectionRef.current?.scrollIntoView()
    );
    return () => cancelAnimationFrame(id);
  }, [hash, key]);
  return (
    <section ref={sectionRef} id="bim" className="container-x py-28 max-md:py-20 scroll-mt-16">
      <motion.div
        initial="initial"
        whileInView="animate"
        variants={animationVariants.fadeUp}
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 max-lg:grid-cols-1 gap-8 items-end"
      >
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Building Information Modeling (BIM)</span>
          <h2 className="section-title">
            BIM models built to the right{" "}
            <span className="text-brand-600">Level of Development.</span>
          </h2>
        </div>
        <p className="text-lg text-fg-soft leading-relaxed">
          Level of Development (LOD) defines how much detail and accuracy a BIM
          model should have at each stage of a project. Our models comply with
          the six main levels, from LOD 100 at concept through to LOD 500 at
          as-built.
        </p>
      </motion.div>

      <motion.ol
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: 0.07 }}
        className="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-5 mt-14"
      >
        {levels.map((l, i) => (
          <motion.li
            key={l.lod}
            variants={animationVariants.fadeUp}
            className="flex flex-col bg-card rounded-xl p-7 border border-line/5 shadow-card"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-3xl font-bold text-brand-600">
                {l.lod}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-fg-muted text-right">
                {l.stage}
              </span>
            </div>
            {/* how far along the detail scale this level sits */}
            <div
              className="mt-5 grid grid-cols-6 gap-1.5"
              role="img"
              aria-label={`Level ${i + 1} of 6`}
            >
              {levels.map((_, j) => (
                <span
                  key={j}
                  className={`h-1.5 rounded-full ${
                    j <= i ? "bg-brand-500" : "bg-fg/10"
                  }`}
                ></span>
              ))}
            </div>
            <p className="text-fg-soft leading-relaxed mt-5 flex-1">{l.desc}</p>
            <p className="mt-5 pt-4 border-t border-line/10 text-sm">
              <span className="text-fg-muted">Used for: </span>
              <span className="font-medium">{l.use}</span>
            </p>
          </motion.li>
        ))}
      </motion.ol>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1 }}
        className="mt-14"
      >
        <motion.h3
          variants={animationVariants.fadeUp}
          className="text-sm font-semibold uppercase tracking-[0.18em] text-fg-muted"
        >
          Why LOD matters
        </motion.h3>
        <div className="mt-6 grid grid-cols-3 max-md:grid-cols-1 gap-8">
          {purposes.map((p) => (
            <motion.div
              key={p.title}
              variants={animationVariants.fadeUp}
              className="flex gap-4"
            >
              <span className="w-11 h-11 shrink-0 rounded-lg bg-brand-600 text-white flex items-center justify-center">
                {p.icon}
              </span>
              <div>
                <h4 className="text-lg font-bold">{p.title}</h4>
                <p className="text-fg-soft leading-relaxed mt-1">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default BimLod;
