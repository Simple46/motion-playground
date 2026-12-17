import { useEffect, useRef, useState } from "react";

const LABELS = [
  "Button",
  "Card",
  "Modal",
  "Toast",
  "Menu",
  "Badge",
  "Input",
  "Slider",
  "Tab",
  "Avatar",
  "Chip",
  "Tooltip",
];
const TONES = [
  "bg-accent text-ink",
  "bg-paper text-ink",
  "border border-paper/30 bg-ink text-paper",
  "border border-accent/40 bg-accent/20 text-paper",
  "bg-gradient-to-br from-accent to-paper text-ink",
  "border border-paper/20 bg-paper/10 text-paper",
];
const BLOCK_HEIGHT = 44;

let blockCount = 0;

export default function GravityPile({
  gravity = 1,
  bounce = 0.35,
  amount = 8,
  demo = false,
}) {
  const stage = useRef(null);
  const matter = useRef(null);
  const engine = useRef(null);
  const nodes = useRef(new Map()); // body label -> DOM element
  const timers = useRef([]);
  const latest = useRef({ gravity, bounce, amount });
  const actions = useRef({ spawn: () => {}, clear: () => {}, shake: () => {} });
  const [blocks, setBlocks] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    latest.current = { gravity, bounce, amount };
  });

  // the library loads only when this experiment opens
  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};

    (async () => {
      const mod = await import("matter-js");
      if (cancelled) return;

      const Matter = mod.default ?? mod;
      const { Engine, Runner, Bodies, Body, Composite, Events, Mouse, MouseConstraint } =
        Matter;
      const el = stage.current;

      const eng = Engine.create();
      const runner = Runner.create();
      matter.current = Matter;
      engine.current = eng;

      // walls around the stage, rebuilt when it resizes
      let walls = [];
      const buildWalls = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        const t = 60;

        Composite.remove(eng.world, walls);
        walls = [
          Bodies.rectangle(w / 2, h + t / 2, w + t * 2, t, { isStatic: true }),
          Bodies.rectangle(w / 2, -t / 2, w + t * 2, t, { isStatic: true }),
          Bodies.rectangle(-t / 2, h / 2, t, h * 3, { isStatic: true }),
          Bodies.rectangle(w + t / 2, h / 2, t, h * 3, { isStatic: true }),
        ];
        Composite.add(eng.world, walls);
      };
      buildWalls();
      const observer = new ResizeObserver(buildWalls);
      observer.observe(el);

      // grab and throw blocks with the pointer
      const mouse = Mouse.create(el);
      el.removeEventListener("mousewheel", mouse.mousewheel);
      el.removeEventListener("DOMMouseScroll", mouse.mousewheel);
      Composite.add(
        eng.world,
        MouseConstraint.create(eng, {
          mouse,
          constraint: { stiffness: 0.2, render: { visible: false } },
        })
      );

      // after every physics step, move each block's element to its body
      Events.on(eng, "afterUpdate", () => {
        eng.gravity.y = latest.current.gravity;

        for (const body of Composite.allBodies(eng.world)) {
          const node = nodes.current.get(body.label);
          if (!node) continue;
          node.style.transform = `translate3d(${body.position.x - node.offsetWidth / 2}px, ${
            body.position.y - node.offsetHeight / 2
          }px, 0) rotate(${body.angle}rad)`;
        }
      });

      actions.current = {
        spawn: () => {
          const id = blockCount;
          blockCount += 1;
          const label = LABELS[id % LABELS.length];
          const width = label.length * 9 + 48;

          const body = Bodies.rectangle(
            width / 2 + Math.random() * Math.max(1, el.clientWidth - width),
            30,
            width,
            BLOCK_HEIGHT,
            {
              label: `block-${id}`,
              restitution: latest.current.bounce,
              friction: 0.4,
              chamfer: { radius: 14 },
              angle: (Math.random() - 0.5) * 0.6,
            }
          );
          Composite.add(eng.world, body);
          setBlocks((all) => [...all, { id, label, width, tone: id % TONES.length }]);
        },
        clear: () => {
          Composite.allBodies(eng.world)
            .filter((b) => b.label.startsWith("block-"))
            .forEach((b) => Composite.remove(eng.world, b));
          setBlocks([]);
        },
        shake: () => {
          Composite.allBodies(eng.world)
            .filter((b) => b.label.startsWith("block-"))
            .forEach((b) =>
              Body.setVelocity(b, {
                x: (Math.random() - 0.5) * 24,
                y: -(8 + Math.random() * 10),
              })
            );
        },
      };

      Runner.run(runner, eng);
      setReady(true);

      teardown = () => {
        Runner.stop(runner);
        Events.off(eng);
        Composite.clear(eng.world, false);
        Engine.clear(eng);
        observer.disconnect();
      };
    })();

    return () => {
      cancelled = true;
      teardown();
      timers.current.forEach(clearTimeout);
    };
  }, []);

  // drop a fresh set whenever the library is ready or the amount changes
  useEffect(() => {
    if (!ready) return undefined;

    actions.current.clear();
    const pending = [];
    for (let i = 0; i < amount; i += 1) {
      pending.push(setTimeout(() => actions.current.spawn(), i * 120));
    }
    return () => pending.forEach(clearTimeout);
  }, [ready, amount]);

  // new bodies use the latest bounce; existing ones are updated too
  useEffect(() => {
    if (!ready) return;
    matter.current.Composite.allBodies(engine.current.world).forEach((b) => {
      if (b.label.startsWith("block-")) b.restitution = bounce;
    });
  }, [ready, bounce]);

  // demo mode: keep dropping blocks, and clear the pile when it gets tall
  useEffect(() => {
    if (!demo || !ready) return undefined;

    const id = setInterval(() => {
      if (blocks.length > 14) actions.current.clear();
      else actions.current.spawn();
    }, 700);

    return () => clearInterval(id);
  }, [demo, ready, blocks.length]);

  const pill =
    "label rounded-full border border-paper/20 bg-ink/70 px-4 py-2 backdrop-blur-md transition-colors hover:border-accent hover:text-accent";

  return (
    <div
      ref={stage}
      className="relative h-full w-full cursor-grab touch-none overflow-hidden active:cursor-grabbing"
    >
      {blocks.map((b) => (
        <div
          key={b.id}
          ref={(node) => {
            if (node) nodes.current.set(`block-${b.id}`, node);
            else nodes.current.delete(`block-${b.id}`);
          }}
          style={{
            width: b.width,
            height: BLOCK_HEIGHT,
            transform: "translate3d(-999px, -999px, 0)",
          }}
          className={`pointer-events-none absolute top-0 left-0 grid place-items-center rounded-[14px] text-sm font-bold select-none ${TONES[b.tone]}`}
        >
          {b.label}
        </div>
      ))}

      {!ready && (
        <p className="label absolute inset-0 grid place-items-center">
          Loading physics...
        </p>
      )}

      {!demo && ready && (
        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-2">
          <button type="button" onClick={() => actions.current.spawn()} className={pill}>
            Drop one
          </button>
          <button type="button" onClick={() => actions.current.shake()} className={pill}>
            Shake
          </button>
          <button type="button" onClick={() => actions.current.clear()} className={pill}>
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
