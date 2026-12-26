<!-- an animated explanation of rabit. everything drawn is a function of one clock, so pausing and stepping need no extra state. -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { Button, LineText } from '@legitminh/keyflow';
  import { t as translate } from '$lib/i18n.svelte';
  import vietnamese from '$lib/locales/screens/project_rabit.vi.json';
  const t = (source: string) => translate(source, vietnamese);

  type Point = [number, number];
  const beat = 2.4; // seconds between beats
  const turn = 1.8; // seconds auto-tune spends on each output
  const computer: Point = [62, 132];
  const rabbit: Point = [205, 132];
  const microphone: Point = [62, 236];
  // travel: seconds from rabit to the output. late: the share of the slowest delay it has to make up.
  const outputs = [
    { y: 42, travel: 0.5, late: 1 },
    { y: 132, travel: 0.7, late: 0.75 },
    { y: 222, travel: 1.3, late: 0 }
  ];
  const outputX = 405;
  const slowest = 1.3;

  // still: a telling moment, shown when stepping while paused.
  const scenes = [
    { length: beat * 2, still: 0.7 },
    { length: beat * 3, still: 1.1 },
    { length: beat * 3, still: 1.4 },
    { length: beat * 3, still: 1.05 },
    { length: turn * 3 + 3, still: turn * 3 + 1.5 }
  ];
  const captions = $derived([
    t("your computer normally plays to one output."),
    t("rabit takes the sound before it plays, and copies it to every output you switch on. no driver needed."),
    t("some outputs are slower. bluetooth plays the same beat late, and you hear an echo."),
    t("so rabit holds the faster ones back, by the delay each output reports. every beat lands together."),
    t("if an output reports it wrong, auto-tune plays a sound on each one, listens with the microphone, and sets the delays.")
  ]);
  const names = $derived([t("speakers"), t("display"), t("bluetooth")]);

  let scene = $state(0);
  let time = $state(0); // seconds into the scene
  let playing = $state(false);
  let root: HTMLElement;

  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  const inBeat = $derived(time % beat);
  const tuning = $derived(scene === 4);
  const tuned = $derived(tuning && time >= turn * 3);
  const rabbitShown = $derived(scene === 0 ? 0 : scene === 1 ? clamp(time / 0.5) : 1);

  function step(by: number) {
    scene = (scene + by + scenes.length) % scenes.length;
    time = playing ? 0 : scenes[scene].still;
  }

  const wire = (y: number) => `M ${rabbit[0] + 45} ${rabbit[1]} C 310 ${rabbit[1]} 300 ${y} ${outputX - 34} ${y}`;
  function along(y: number, progress: number): Point {
    const p = progress, q = 1 - p;
    const mix = (a: number, b: number, c: number, d: number) => q * q * q * a + 3 * q * q * p * b + 3 * q * p * p * c + p * p * p * d;
    return [mix(rabbit[0] + 45, 310, 300, outputX - 34), mix(rabbit[1], rabbit[1], y, y)];
  }
  const between = (a: Point, b: Point, p: number): Point => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
  const start: Point = [computer[0] + 42, computer[1]];
  const direct: Point = [outputX - 34, outputs[0].y];

  const intake = 0.5; // seconds from the computer to rabit
  const wait = (index: number) => scene === 3 ? slowest - outputs[index].travel : 0;
  const travel = (index: number) => scene === 1 ? 0.7 : outputs[index].travel;
  const arrival = (index: number) => scene === 0 ? 1 : intake + wait(index) + travel(index);

  /** the moving dots of the current moment. */
  const dots = $derived.by((): Point[] => {
    if (tuning) {
      if (tuned) return [];
      const index = Math.floor(time / turn);
      const p = (time % turn - 0.3) / (0.4 + outputs[index].travel * 0.6);
      return p >= 0 && p < 1 ? [between([outputX - 34, outputs[index].y], [microphone[0] + 22, microphone[1]], p)] : [];
    }
    if (scene === 0) return inBeat < 1 ? [between(start, direct, inBeat)] : [];
    if (inBeat < intake) return [between(start, [rabbit[0] - 45, rabbit[1]], inBeat / intake)];
    return outputs.flatMap((output, index) => {
      const p = (inBeat - intake - wait(index)) / travel(index);
      return p < 1 ? [along(output.y, Math.max(0.12, p))] : [];
    });
  });

  /** how far the ring around an output has spread, from 0 to 1, or null while it is quiet. */
  function ring(index: number): number | null {
    let since: number;
    if (tuning) since = tuned || Math.floor(time / turn) !== index ? -1 : time % turn - 0.1;
    else if (scene === 0 && index > 0) return null;
    else since = inBeat - arrival(index);
    return since >= 0 && since < 0.6 ? since / 0.6 : null;
  }
  const held = $derived(scene === 3 ? 1 : tuned ? clamp((time - turn * 3) / 0.8) : 0);

  onMount(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) time = scenes[0].still; else playing = true;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(root);
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const passed = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (playing && visible) {
        time += passed;
        if (time >= scenes[scene].length) { time = 0; scene = (scene + 1) % scenes.length; }
      }
      frame = requestAnimationFrame(tick);
    });
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  });
</script>

<div class="explainer" bind:this={root}>
  <svg viewBox="0 0 480 272" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
    <!-- wires -->
    <g class="wire">
      <path d={`M ${start[0]} ${start[1]} L ${direct[0]} ${direct[1]}`} opacity={1 - rabbitShown} />
      <g opacity={rabbitShown * (tuning && !tuned ? 0.3 : 1)}>
        <path d={`M ${start[0]} ${start[1]} H ${rabbit[0] - 45}`} />
        {#each outputs as output}<path d={wire(output.y)} />{/each}
      </g>
    </g>

    <!-- computer -->
    <g class="shape">
      <rect x={computer[0] - 30} y={computer[1] - 24} width="60" height="40" rx="4" />
      <path d={`M ${computer[0] - 40} ${computer[1] + 23} H ${computer[0] + 40}`} />
    </g>
    <text x={computer[0]} y={computer[1] + 44}>{t("computer")}</text>

    <!-- microphone, only while auto-tune listens -->
    {#if tuning}
      <g class="shape">
        <rect x={microphone[0] - 6} y={microphone[1] - 20} width="12" height="22" rx="6" />
        <path d={`M ${microphone[0] - 12} ${microphone[1] - 6} a 12 12 0 0 0 24 0 M ${microphone[0]} ${microphone[1] + 6} v 7`} />
      </g>
      <text x={microphone[0]} y={microphone[1] + 30}>{t("microphone")}</text>
    {/if}

    <image href="/images/projects/rabit.png" x={rabbit[0] - 48} y={rabbit[1] - 48} width="96" height="96" opacity={rabbitShown} />

    {#each outputs as output, index}
      {@const spread = ring(index)}
      <g opacity={scene === 0 && index > 0 ? 0.3 : 1}>
        <g class="shape">
          {#if index === 0}
            <path d={`M ${outputX - 16} ${output.y - 7} h 10 l 14 -11 v 36 l -14 -11 h -10 z`} />
          {:else if index === 1}
            <rect x={outputX - 24} y={output.y - 19} width="48" height="30" rx="3" />
            <path d={`M ${outputX} ${output.y + 11} v 7 M ${outputX - 12} ${output.y + 18} h 24`} />
          {:else}
            <rect x={outputX - 25} y={output.y - 16} width="50" height="32" rx="12" />
            <circle cx={outputX} cy={output.y} r="8" />
          {/if}
        </g>
        <text x={outputX} y={output.y + 37}>{names[index]}</text>
      </g>
      {#if spread !== null}
        <circle class="ring" cx={outputX} cy={output.y} r={26 + spread * 16} opacity={1 - spread} />
      {/if}
      <!-- the delay rabit adds to this output -->
      {#if held > 0 && output.late > 0}
        <rect class="held" x={outputX - 92} y={output.y - 22} width={52 * output.late * held} height="7" rx="3.5" />
      {/if}
    {/each}
    {#if held > 0}<text class="note" x={outputX - 66} y="12" opacity={held}>{t("delay")}</text>{/if}

    {#each dots as [x, y]}<circle class="dot" cx={x} cy={y} r="7" />{/each}
  </svg>

  <!-- links hold a key only while visible; a priority keeps them from shifting these keys. -->
  <LineText><div class="controls">
    <Button priority={-3} on_close={() => { playing = !playing; }}>{playing ? t("pause") : t("play")}</Button>
    <Button priority={-2} on_close={() => step(-1)}>{t("previous step")}</Button>
    <Button priority={-1} on_close={() => step(1)}>{t("next step")}</Button>
  </div></LineText>
  <!-- every caption takes up the same space, so the page never moves -->
  <LineText><div class="captions">
    {#each captions as caption, index}
      <p class:current={scene === index} aria-hidden={scene !== index}>{index + 1}/{captions.length} · {caption}</p>
    {/each}
  </div></LineText>
</div>

<style>
  .explainer { max-width: calc(var(--min-box) * 20); }
  svg { display: block; width: 100%; height: auto; max-height: 50vh; }
  text { fill: currentColor; font-size: 15px; text-anchor: middle; }
  .shape, .wire { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .wire { stroke-width: 1.5; stroke-dasharray: 1 6; }
  .dot, .held { fill: #e03131; }
  .ring { fill: none; stroke: #e03131; stroke-width: 3; }
  .captions { display: grid; }
  .captions p { grid-area: 1 / 1; margin: 0; visibility: hidden; }
  .captions p.current { visibility: visible; }
  .controls { display: flex; flex-wrap: wrap; gap: 0 calc(var(--min-box) / 4); }
</style>
