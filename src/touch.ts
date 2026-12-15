type TouchAction = "skill" | "roll" | "rage";

function actionName(target: Element): TouchAction | undefined {
  const name =
    target.closest<HTMLButtonElement>("button[data-touch]")?.dataset.touch;
  if (name === "skill" || name === "roll" || name === "rage") return name;
}

export function touchControls(
  root: HTMLElement,
  active: () => boolean,
  action: (input: TouchAction) => void,
) {
  let stick: HTMLElement | undefined;
  let pointer: number | undefined;
  const input = { x: 0, y: 0, reset };

  function reset() {
    const held = pointer;
    pointer = undefined;
    input.x = input.y = 0;
    stick?.style.removeProperty("--stick-x");
    stick?.style.removeProperty("--stick-y");
    if (held !== undefined && stick?.hasPointerCapture(held))
      stick.releasePointerCapture(held);
    stick = undefined;
  }

  function move(event: PointerEvent) {
    if (event.pointerId !== pointer || !stick) return;
    const box = stick.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    const distance = Math.hypot(x, y);
    const radius = box.width * 0.29;
    const scale = Math.min(1, radius / (distance || 1));
    input.x = distance > 5 ? x / distance : 0;
    input.y = distance > 5 ? y / distance : 0;
    stick.style.setProperty("--stick-x", `${x * scale}px`);
    stick.style.setProperty("--stick-y", `${y * scale}px`);
  }

  root.addEventListener("pointerdown", (event) => {
    if (!active() || event.button !== 0 || !(event.target instanceof Element))
      return;
    const name = actionName(event.target);
    if (name) {
      event.preventDefault();
      action(name);
      return;
    }
    const target = event.target.closest<HTMLElement>(".touch-stick");
    if (!target || pointer !== undefined) return;
    event.preventDefault();
    stick = target;
    pointer = event.pointerId;
    target.setPointerCapture(pointer);
    move(event);
  });
  root.addEventListener("pointermove", move);
  for (const name of [
    "pointerup",
    "pointercancel",
    "lostpointercapture",
  ] as const)
    root.addEventListener(name, (event) => {
      if (event.pointerId === pointer) reset();
    });
  root.addEventListener("click", (event) => {
    // Pointer actions already fire on press; this is for keyboard activation.
    if (event.detail !== 0 || !active() || !(event.target instanceof Element))
      return;
    const name = actionName(event.target);
    if (name) action(name);
  });
  return input;
}
