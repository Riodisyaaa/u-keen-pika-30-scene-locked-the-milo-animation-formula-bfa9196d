import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MILO FORMULA — Scene-Locked
LOCK (every scene): "Milo, small orange tabby, round face, big amber eyes, white chest, short tail, dark tip; 2D storybook, cel shading, head 1/3 body height. Same cat every shot."
PROMPT: [LOCK]+[Scene: place+action]+[Camera: shot+move]+[Light: time+source]+[Sound: rain+hum+music]+[Style: palette+fps].
SOUND: rain -18dB constant, lantern hum 220Hz -30dB, solo piano 72bpm D major, no drums; one meow max/scene; voice-over only S5.
WORKFLOW: 1) Character sheet: Midjourney --ar 16:9 --seed 42. 2) Runway Gen-4: 50 steps, CFG 7, 24fps, 1280x720, seed 42+scene#. 3) Topaz Video AI 2x to 2560x1440. 4) DaVinci Resolve, teal-orange LUT, duck rain -2dB under voice. 5) QC: freeze-frame cat each cut.
SCENES: S1 rainy street, Milo under awning, wide, blue hour. S2 puddles, low angle, first glow. S3 follows glow, tracking, warm rim. S4 alley, lantern swings, close-up, amber key. S5 lifts lantern, hero, glow spreads. S6 dawn, rain stops, hum fades, Milo home.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log("chars:", [...ENTRY].length + 1);
