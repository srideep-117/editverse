import { MEDIA_ASSETS } from "./assets";
import type { ProjectItem } from "../types/editverse";

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-cinematic-city-short",
    title: "Blue Hour City Portrait",
    category: "Cinematic Editing",
    level: "Intermediate",
    aspectRatio: "2.39:1 Anamorphic",
    durationTarget: "90 seconds",
    recommendedSoftware: "DaVinci Resolve / Premiere Pro",
    description:
      "Cut an atmospheric 90-second visual essay built on ambient foley, slow pacing, match cuts on movement, and cohesive twilight color grading.",
    imageUrl: MEDIA_ASSETS.twilightStreet,
    deliverables: [
      "90-second 24fps master render (ProRes or high-bitrate H.264)",
      "Three distinct sound layers: ambience, foley, and score",
      "Unified cool shadow / warm highlight color palette",
    ],
    steps: [
      { id: "pcs-1", label: "Select hero establishing frames", detail: "Curate 12–15 strongest compositions with clear directional motion." },
      { id: "pcs-2", label: "Lay down natural city ambience bed", detail: "Build mood with rain, distant traffic, and soft wind before adding music." },
      { id: "pcs-3", label: "Cut rough rhythm on movement", detail: "Use J-cuts so audio leads scene shifts by 12–24 frames." },
      { id: "pcs-4", label: "Match exposure and split-tone grade", detail: "Balance highlights cleanly on waveform and keep skin/practical lights warm." },
    ],
  },
  {
    id: "proj-movie-trailer-recut",
    title: "Three-Act Thriller Trailer Recut",
    category: "Movie Edits",
    level: "Advanced",
    aspectRatio: "16:9 / 2.39:1",
    durationTarget: "1m 45s",
    recommendedSoftware: "Premiere Pro / DaVinci Resolve",
    description:
      "Re-edit raw dramatic scenes into a tight theatrical teaser complete with cold open, rising BPM percussion stems, silence drops, and a sharp button ending.",
    imageUrl: MEDIA_ASSETS.alpineRidge,
    deliverables: [
      "Three-act pacing arc with clear escalation",
      "Clean dialogue extraction with subtle room reverb tail",
      "Title cards timed to hit accents and final stinger",
    ],
    steps: [
      { id: "pmt-1", label: "Write a 6-line dialogue spine", detail: "Choose only lines that establish world, conflict, and stakes." },
      { id: "pmt-2", label: "Build Act I curiosity and cold open", detail: "Let a single evocative sound cue open before the first frame." },
      { id: "pmt-3", label: "Accelerate Act III montage", detail: "Shorten average shot length from 2.5s down to 0.4s at climax." },
      { id: "pmt-4", label: "Place dramatic silence before title slam", detail: "Drop all stems for 18 frames before the closing reveal." },
    ],
  },
  {
    id: "proj-instagram-reel-hook",
    title: "Creator Product Spotlight Reel",
    category: "Instagram Reels",
    level: "Beginner",
    aspectRatio: "9:16 Vertical",
    durationTarget: "30–45 seconds",
    recommendedSoftware: "CapCut Desktop / Premiere Pro",
    description:
      "Turn handheld camera footage into a crisp 9:16 showcase featuring an immediate visual hook, clean safe-zone typography, and beat-aligned transitions.",
    imageUrl: MEDIA_ASSETS.cameraLens,
    deliverables: [
      "1080×1920 vertical master at 30fps or 60fps",
      "High-contrast subtitles inside UI safe margins",
      "Punchy 2-second hook frame without logo intro",
    ],
    steps: [
      { id: "pir-1", label: "Lead with your highest-motion shot", detail: "Start on action or a bold question at 00:00:00." },
      { id: "pir-2", label: "Tighten vocal pauses aggressively", detail: "Keep narrative momentum brisk with subtle scale punch-ins." },
      { id: "pir-3", label: "Style minimal readable captions", detail: "Limit to 2–4 words per line with clear contrast." },
      { id: "pir-4", label: "Balance music ducking under voice", detail: "Keep background music roughly -18 dB to -22 dB below speech." },
    ],
  },
  {
    id: "proj-youtube-video-essay",
    title: "Retention-Focused YouTube Video Essay",
    category: "YouTube Videos",
    level: "Intermediate",
    aspectRatio: "16:9 Landscape",
    durationTarget: "6–8 minutes",
    recommendedSoftware: "Premiere Pro / Resolve / Kdenlive",
    description:
      "Edit a compelling educational essay blending A-roll talking head, clean motion-graphic callouts, archival stills, and chapter transitions.",
    imageUrl: MEDIA_ASSETS.heroSuite,
    deliverables: [
      "Full 4K or 1080p YouTube master normalized to -14 LUFS",
      "Clear visual pattern interrupts every 20–35 seconds",
      "Cohesive chapter title cards and clean lower thirds",
    ],
    steps: [
      { id: "pyt-1", label: "Lock the audio story first (radio cut)", detail: "Ensure the entire argument flows cleanly before adding B-roll." },
      { id: "pyt-2", label: "Design a reusable graphic system", detail: "Use consistent typography, easing, and palette across callouts." },
      { id: "pyt-3", label: "Illustrate abstract ideas visually", detail: "Swap talking head with subtle parallax diagrams and screen highlights." },
      { id: "pyt-4", label: "Export clean master + check loudness", detail: "Verify dialogue sits between -6 dB and -3 dB peaks." },
    ],
  },
  {
    id: "proj-gaming-montage",
    title: "High-Precision Gaming Montage",
    category: "Gaming Montages",
    level: "Intermediate",
    aspectRatio: "16:9 · 60fps",
    durationTarget: "45–75 seconds",
    recommendedSoftware: "Premiere Pro / Resolve / CapCut",
    description:
      "Craft a razor-sharp 60fps gameplay showcase using velocity speed ramps, clean muzzle/impact audio sync, subtle glow accents, and zero visual clutter.",
    imageUrl: MEDIA_ASSETS.motionDesk,
    deliverables: [
      "Smooth 60fps render with optical flow slow motion",
      "Frame-accurate kill/impact sync to percussion hits",
      "Balanced game SFX mixed cleanly with music bed",
    ],
    steps: [
      { id: "pgm-1", label: "Mark every transient beat on music track", detail: "Place timeline markers on kicks, snares, and drops first." },
      { id: "pgm-2", label: "Align impact frames exactly on downbeats", detail: "Shift clips so the decisive action lands 1 frame early or dead-on." },
      { id: "pgm-3", label: "Shape smooth Bezier velocity ramps", detail: "Ramp up fast into transitions and breathe slow through highlights." },
      { id: "pgm-4", label: "Layer crisp game audio beneath score", detail: "High-pass music briefly so sharp in-game hits stay punchy." },
    ],
  },
  {
    id: "proj-music-video-cut",
    title: "Multi-Cam Live Music Video",
    category: "Music Videos",
    level: "Advanced",
    aspectRatio: "16:9 / 4:3",
    durationTarget: "3 minutes",
    recommendedSoftware: "DaVinci Resolve / Premiere Pro",
    description:
      "Sync multiple camera angles to a master studio track, cut dynamically across verse/chorus energy shifts, and finish with textured lighting cohesion.",
    imageUrl: MEDIA_ASSETS.stageSilhouette,
    deliverables: [
      "Synced multi-cam timeline matched to master WAV",
      "Distinct pacing contrast between verses and choruses",
      "Stylized concert grade preserving deep shadow detail",
    ],
    steps: [
      { id: "pmv-1", label: "Sync all takes by waveform or timecode", detail: "Create a clean multi-cam clip locked to the studio master WAV." },
      { id: "pmv-2", label: "Map song structure with color-coded markers", detail: "Label Intro, Verse, Pre-Chorus, Chorus, Bridge, and Outro." },
      { id: "pmv-3", label: "Match performance energy to framing", detail: "Use wider atmospheric shots in verses; tight handheld energy in choruses." },
      { id: "pmv-4", label: "Add subtle halation and grain consistency", detail: "Prevent stage LEDs from clipping harshly into neon banding." },
    ],
  },
];
