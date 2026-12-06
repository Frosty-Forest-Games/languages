// Makes the audio files: `npm run audio`. See docs/00-APP-PLAN.md §8.
//
// Reads every card file, works out what each audio file should say and in which voice, and asks a
// text-to-speech service for the files that are missing or whose text has changed. Each item gets
// two files: <name>.mp3 (female voice, the default) and <name>.male.mp3 (male voice). English words
// also get one pair per extra accent: <name>.us.mp3, <name>.us.male.mp3, and so on.
//
//   npm run audio                  make what's missing or changed
//   npm run audio -- --dry         only list what would be made, and how many characters that is
//   npm run audio -- --lang ka     one language only
//   npm run audio -- --limit 5     stop after 5 files (to try it out)
//   npm run audio -- --voice female    one voice only
//
// Settings come from .env (never committed):
//   AUDIO_PROVIDER=azure            or elevenlabs
//   AZURE_SPEECH_KEY=…              AZURE_SPEECH_REGION=westeurope
//   ELEVENLABS_API_KEY=…            ELEVENLABS_VOICE_FEMALE=…  ELEVENLABS_VOICE_MALE=…
//   AUDIO_RATE=-10%                 speaking speed (Azure), slightly slow for learners
//
// Your own recordings win: drop an MP3 with the same name into audio/ and the script leaves it
// alone from then on (it notices the file isn't the one it made). Delete the file to get TTS back.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DATA = join(ROOT, 'data');
const AUDIO_DIR = process.env.AUDIO_DIR ?? join(ROOT, 'audio'); // AUDIO_DIR: only for testing the script
const MANIFEST = join(AUDIO_DIR, 'manifest.json');

// ---------- Settings ----------

function loadEnv(): void {
  const file = join(ROOT, '.env');
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}
loadEnv();

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const DRY = flag('dry');
const ONLY_LANG = option('lang');
const LIMIT = Number(option('limit') ?? Infinity);
const ONLY_VOICE = option('voice') as Gender | undefined;
const PROVIDER = (process.env.AUDIO_PROVIDER ?? 'azure').toLowerCase();
const RATE = process.env.AUDIO_RATE ?? '-10%';

// ---------- What to say ----------

type Gender = 'female' | 'male';
interface Voices { female: string; male: string }

interface Job {
  /** Path as written in the data, e.g. audio/ka/words/erti.mp3 (the female file). */
  path: string;
  text: string;
  voices: Voices;
  where: string;
}

/** The file for a voice: the data path for the female voice, <name>.male.mp3 for the male one. */
const fileFor = (path: string, g: Gender) => (g === 'female' ? path : path.replace(/\.mp3$/, '.male.mp3'));

type Raw = Record<string, unknown>;

function collectJobs(): { jobs: Job[]; warnings: string[] } {
  const jobs = new Map<string, Job>();
  const warnings: string[] = [];
  const add = (path: unknown, text: unknown, voices: Voices | undefined, where: string) => {
    if (typeof path !== 'string' || !path) return;
    if (typeof text !== 'string' || !text.trim()) return void warnings.push(`${where}: has audio "${path}" but nothing to say (add "say")`);
    if (!voices) return void warnings.push(`${where}: no voices in config.json`);
    const old = jobs.get(path);
    // The same word in capitals (Georgian Mtavruli signs) may share the file.
    if (old && old.text.toLowerCase() !== text.trim().toLowerCase()) warnings.push(`${where}: "${path}" is also used by ${old.where} with different text`);
    if (!old) jobs.set(path, { path, text: text.trim(), voices, where });
  };

  for (const lang of readdirSync(DATA).filter((d) => !d.startsWith('_') && statSync(join(DATA, d)).isDirectory())) {
    if (ONLY_LANG && lang !== ONLY_LANG) continue;
    const config = JSON.parse(readFileSync(join(DATA, lang, 'config.json'), 'utf8')) as {
      cardKind: string; voices: Record<string, Voices>; variants?: { code: string; voices: Voices }[];
      regionVoices?: Record<string, Voices | string>;
    };
    const accents = Object.keys(config.voices);
    // English regions without an accent of their own in Settings (Canada, Scotland…): their voice, or
    // the name of an accent whose voice they borrow.
    const regionVoice = (r: string): Voices | undefined => {
      const v = config.voices[r] ?? config.regionVoices?.[r];
      return typeof v === 'string' ? config.voices[v] : v;
    };
    for (const section of readdirSync(join(DATA, lang)).filter((d) => statSync(join(DATA, lang, d)).isDirectory()).sort()) {
      for (const file of readdirSync(join(DATA, lang, section)).filter((f) => f.endsWith('.json')).sort()) {
        const cards = JSON.parse(readFileSync(join(DATA, lang, section, file), 'utf8')) as Raw[];
        for (const c of cards) {
          const where = `${lang}/${section}/${file} "${c.id}"`;
          // English: the card's region picks the voice; otherwise the first accent listed, and every
          // other accent gets its own copy (x.us.mp3, x.au.mp3…) for the accent chosen in Settings.
          const english = config.cardKind === 'english';
          const voices = english
            ? (c.region ? regionVoice(String(c.region)) : config.voices[accents[0]])
            : config.voices.default;
          const say = (o: Raw) => (o.say ?? o.text) as string | undefined;
          if ('letter' in c) add(c.audio, c.say, voices, where);
          else if (typeof c.audio === 'string') {
            add(c.audio, say(c), voices, where);
            if (english && !c.region)
              for (const a of accents.slice(1)) add(c.audio.replace(/\.mp3$/, `.${a}.mp3`), say(c), config.voices[a], `${where} (${a})`);
          }
          else if (c.audio && typeof c.audio === 'object') {
            // Spanish: one file per variant, in that variant's voice and wording.
            const vars = (c.variants ?? {}) as Record<string, Raw>;
            for (const [v, path] of Object.entries(c.audio as Record<string, string>)) {
              const vv = config.variants?.find((x) => x.code === v);
              add(path, vars[v]?.say ?? vars[v]?.text ?? say(c), vv?.voices, `${where} (${v})`);
            }
          }
          for (const e of (c.examples as Raw[] | undefined) ?? []) {
            if (typeof e.audio === 'string') add(e.audio, say(e), voices, `${where} example "${e.text}"`);
            else if (e.audio && typeof e.audio === 'object')
              for (const [v, path] of Object.entries(e.audio as Record<string, string>))
                add(path, say(e), config.variants?.find((x) => x.code === v)?.voices, `${where} example "${e.text}" (${v})`);
          }
        }
      }
    }
  }
  return { jobs: [...jobs.values()], warnings };
}

// ---------- Text-to-speech providers ----------

const escapeXml = (s: string) => s.replace(/[<>&'"]/g, (ch) => `&#${ch.charCodeAt(0)};`);
/** " | " in the text is a short pause (used between a letter's name and its example word). */
const PAUSE = /\s*\|\s*/g;

interface Provider {
  check?(voices: string[]): Promise<void>;
  speak(text: string, voice: string, g: Gender): Promise<Buffer>;
}

function ssml(text: string, voice: string): string {
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice.slice(0, 5)}">` +
    `<voice name="${voice}"><prosody rate="${RATE}">${escapeXml(text).replace(PAUSE, ' <break time="700ms"/> ')}</prosody></voice></speak>`;
}

const ELEVEN = {
  key: process.env.ELEVENLABS_API_KEY,
  ids: { female: process.env.ELEVENLABS_VOICE_FEMALE, male: process.env.ELEVENLABS_VOICE_MALE } as Record<Gender, string | undefined>,
  model: process.env.ELEVENLABS_MODEL ?? 'eleven_multilingual_v2',
  body: (text: string) => JSON.stringify({ text: text.replace(PAUSE, ' <break time="0.7s" /> '), model_id: ELEVEN.model }),
};

/** Everything that decides how a file sounds. When it changes, the file is made again. */
function recipe(text: string, voice: string, g: Gender): string {
  if (PROVIDER === 'elevenlabs') return `elevenlabs|${ELEVEN.model}|${ELEVEN.ids[g]}|${ELEVEN.body(text)}`;
  if (PROVIDER === 'fake') return `fake|${voice}|${text}`;
  return `azure|${ssml(text, voice)}`;
}

class HttpError extends Error {
  status: number;
  retryAfter?: number;
  constructor(status: number, message: string, retryAfter?: number) {
    super(message);
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

async function post(url: string, headers: Record<string, string>, body: string): Promise<Buffer> {
  const res = await fetch(url, { method: 'POST', headers, body });
  if (!res.ok) {
    const retry = Number(res.headers.get('retry-after')) || undefined;
    throw new HttpError(res.status, `${res.status} ${res.statusText}: ${(await res.text()).slice(0, 300)}`, retry);
  }
  return Buffer.from(await res.arrayBuffer());
}

function azure(): Provider {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) throw new Error('Put AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in the .env file (see docs/00-APP-PLAN.md §8).');
  return {
    async check(voices) {
      const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/voices/list`, { headers: { 'Ocp-Apim-Subscription-Key': key } });
      if (res.status === 401) throw new Error('Azure refused the key (401). Check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in .env.');
      if (!res.ok) throw new Error(`Azure voice list: ${res.status} ${res.statusText}`);
      const known = new Set(((await res.json()) as { ShortName: string }[]).map((v) => v.ShortName));
      const missing = voices.filter((v) => !known.has(v));
      if (missing.length) throw new Error(`Azure has no voice called ${missing.join(', ')} in region ${region}. Fix "voices" in data/<lang>/config.json.`);
    },
    speak: (text, voice) => post(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
      'User-Agent': 'flashcards-audio',
    }, ssml(text, voice)),
  };
}

function elevenlabs(): Provider {
  // Not tried yet: an alternative, see docs/00-APP-PLAN.md §8. Voices come from .env, not config.json.
  const { key, ids } = ELEVEN;
  if (!key || !ids.female || !ids.male) throw new Error('Put ELEVENLABS_API_KEY, ELEVENLABS_VOICE_FEMALE and ELEVENLABS_VOICE_MALE in .env.');
  return {
    speak: (text, _voice, g) => post(`https://api.elevenlabs.io/v1/text-to-speech/${ids[g]}?output_format=mp3_44100_64`, {
      'xi-api-key': key, 'Content-Type': 'application/json',
    }, ELEVEN.body(text)),
  };
}

/** For testing the script without a service: writes the text itself instead of sound. */
function fake(): Provider {
  return { speak: async (t, v) => Buffer.from(`${v}: ${t}`) };
}

// ---------- Main ----------

const sha = (b: string | Buffer) => createHash('sha256').update(b).digest('hex').slice(0, 16);

interface Entry { recipe: string; mp3: string }

async function main(): Promise<void> {
  const { jobs, warnings } = collectJobs();
  const manifest: Record<string, Entry> = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
  const provider = DRY ? undefined : PROVIDER === 'elevenlabs' ? elevenlabs() : PROVIDER === 'fake' ? fake() : azure();

  interface Todo { key: string; abs: string; text: string; voice: string; g: Gender; recipe: string; why: string }
  const todo: Todo[] = [];
  let own = 0;
  let upToDate = 0;
  for (const job of jobs) {
    for (const g of ['female', 'male'] as Gender[]) {
      if (ONLY_VOICE && g !== ONLY_VOICE) continue;
      const key = fileFor(job.path, g); // audio/ka/words/erti.male.mp3
      const abs = join(AUDIO_DIR, key.replace(/^audio\//, ''));
      const voice = job.voices[g];
      const r = sha(recipe(job.text, voice, g));
      const entry = manifest[key];
      let why = 'new';
      if (existsSync(abs)) {
        if (!entry || entry.mp3 !== sha(readFileSync(abs))) { own++; continue; } // not made by this script: a recording
        if (entry.recipe === r) { upToDate++; continue; }
        why = 'changed';
      }
      todo.push({ key, abs, text: job.text, voice, g, recipe: r, why });
    }
  }

  for (const w of warnings) console.log(`⚠️  ${w}`);
  const chars = todo.reduce((s, t) => s + t.text.length, 0);
  console.log(`${jobs.length} items with audio · ${upToDate} files up to date · ${own} own recordings kept · ${todo.length} to make (${chars} characters)`);
  if (DRY) {
    for (const t of todo.slice(0, 40)) console.log(`  ${t.why.padEnd(8)} ${t.key}  “${t.text}”`);
    if (todo.length > 40) console.log(`  … and ${todo.length - 40} more`);
    return;
  }
  if (!todo.length) return;

  await provider!.check?.([...new Set(todo.map((t) => t.voice))]);

  let made = 0;
  let wait = 0;
  for (const t of todo) {
    if (made >= LIMIT) break;
    for (let attempt = 1; ; attempt++) {
      try {
        if (wait) await new Promise((r) => setTimeout(r, wait));
        const mp3 = await provider!.speak(t.text, t.voice, t.g);
        mkdirSync(dirname(t.abs), { recursive: true });
        writeFileSync(t.abs, mp3);
        manifest[t.key] = { recipe: t.recipe, mp3: sha(mp3) };
        writeFileSync(MANIFEST, JSON.stringify(sortKeys(manifest), null, 1) + '\n'); // saved each time, so stopping halfway loses nothing
        made++;
        wait = Math.max(0, wait - 100); // speed back up slowly after being told to slow down
        const total = Math.min(todo.length, LIMIT);
        if (process.stdout.isTTY) process.stdout.write(`\r  made ${made} of ${total}   `);
        else if (made % 50 === 0 || made === total) console.log(`  made ${made} of ${total}`);
        break;
      } catch (e) {
        const err = e as HttpError;
        const busy = err.status === 429 || (err.status ?? 0) >= 500 || err.status === undefined;
        if (!busy || attempt >= 8) throw new Error(`${t.key}: ${err.message}`);
        wait = Math.min(60_000, Math.max(wait * 2, (err.retryAfter ?? 1) * 1000, 1000));
        process.stdout.write(`\r  the service says to slow down: waiting ${Math.round(wait / 1000)} s…   `);
      }
    }
  }
  console.log(`\n✅ Made ${made} audio files.`);
}

function sortKeys<T>(o: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
}

main().catch((e) => {
  console.error(`\n❌ ${(e as Error).message}`);
  process.exit(1);
});
