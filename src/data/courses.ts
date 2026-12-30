import { MEDIA_ASSETS } from "./assets";
import type { Course } from "../types/editverse";

export const COURSES: Course[] = [
  {
    id: "foundations-pc-editing",
    title: "Foundations of PC Video Editing",
    level: "Beginner",
    category: "Core Craft",
    description:
      "Learn project setup, media organization, proxy workflows, non-destructive timelines, and clean first-assembly cutting from scratch.",
    duration: "3h 40m",
    softwareFocus: "Any NLE",
    imageUrl: MEDIA_ASSETS.heroSuite,
    accentHue: "purple",
    outcomes: [
      "Build a repeatable folder structure for every edit project",
      "Understand frame rates, resolution, codecs, and bitrates",
      "Assemble clean rough cuts using keyboard-driven trimming",
    ],
    lessons: [
      {
        id: "fpe-1",
        title: "Setting up your workstation and scratch disks",
        duration: "18m",
        summary: "Separate OS, raw footage, cache, and exports to eliminate timeline stutter.",
      },
      {
        id: "fpe-2",
        title: "Frame rates, shutter speed, and timeline settings",
        duration: "24m",
        summary: "Match 24, 30, and 60 fps footage intentionally without choppy motion.",
      },
      {
        id: "fpe-3",
        title: "Ingest, bins, and proxy creation",
        duration: "32m",
        summary: "Organize A-roll, B-roll, and audio stems while editing 4K smoothly on mid-range PCs.",
      },
      {
        id: "fpe-4",
        title: "The three-point edit and ripple trimming",
        duration: "29m",
        summary: "Use In/Out points and overwrite vs. insert edits instead of dragging clips.",
      },
      {
        id: "fpe-5",
        title: "Clean dialogue cuts and J/L-cut timing",
        duration: "31m",
        summary: "Lead and lag audio across visual cuts so conversations feel natural.",
      },
      {
        id: "fpe-6",
        title: "Exporting crisp H.264 and H.265 masters",
        duration: "26m",
        summary: "Dial in target bitrates, loudness targets, and color space tags for YouTube and web.",
      },
    ],
  },
  {
    id: "davinci-resolve-kickstart",
    title: "DaVinci Resolve Kickstart",
    level: "Beginner",
    category: "Software Track",
    description:
      "Navigate the Media, Cut, Edit, Fairlight, and Deliver pages in DaVinci Resolve to finish your first polished short film.",
    duration: "4h 15m",
    softwareFocus: "DaVinci Resolve",
    imageUrl: MEDIA_ASSETS.motionDesk,
    accentHue: "blue",
    outcomes: [
      "Move confidently between Resolve's core workspaces",
      "Use Smart Bins, Speed Editor logic, and Adjustment Clips",
      "Deliver balanced audio and clean color-managed renders",
    ],
    lessons: [
      {
        id: "drk-1",
        title: "Interface orientation and Project Manager",
        duration: "22m",
        summary: "Configure databases, auto-backups, and dual-screen layouts.",
      },
      {
        id: "drk-2",
        title: "Fast rough cuts on the Cut page",
        duration: "28m",
        summary: "Use Source Tape and Smart Insert to cut an entire shoot quickly.",
      },
      {
        id: "drk-3",
        title: "Precision timeline control on the Edit page",
        duration: "38m",
        summary: "Track selectors, sync locks, trim mode, and linked selection mastery.",
      },
      {
        id: "drk-4",
        title: "Titles, lower thirds, and compound clips",
        duration: "30m",
        summary: "Build reusable clean graphics without cluttering your main timeline.",
      },
      {
        id: "drk-5",
        title: "Dialogue leveling in Fairlight",
        duration: "34m",
        summary: "Apply EQ, compression, and voice isolation to rescue room echo.",
      },
      {
        id: "drk-6",
        title: "Deliver page presets and render queues",
        duration: "23m",
        summary: "Queue multiple aspect ratios and archive master files reliably.",
      },
    ],
  },
  {
    id: "short-form-retention-basics",
    title: "Short-Form Pacing & Reels Basics",
    level: "Beginner",
    category: "Social Content",
    description:
      "Structure vertical 9:16 videos with sharp three-second hooks, readable dynamic captions, and clean beat-synced cuts.",
    duration: "2h 50m",
    softwareFocus: "CapCut Desktop / Premiere",
    imageUrl: MEDIA_ASSETS.cameraLens,
    accentHue: "violet",
    outcomes: [
      "Design high-contrast opening frames that hold viewer attention",
      "Place subtitles inside mobile safe zones across platforms",
      "Time B-roll changes and micro-zooms to vocal cadence",
    ],
    lessons: [
      {
        id: "sfr-1",
        title: "Vertical framing and platform safe zones",
        duration: "19m",
        summary: "Keep faces and key captions clear of interface overlays on Reels and Shorts.",
      },
      {
        id: "sfr-2",
        title: "Crafting the first three seconds",
        duration: "25m",
        summary: "Combine visual motion, clear stakes, and immediate sound cues.",
      },
      {
        id: "sfr-3",
        title: "Clean caption styling and readability",
        duration: "28m",
        summary: "Balance line length, contrast, kerning, and subtle emphasis.",
      },
      {
        id: "sfr-4",
        title: "Cutting to rhythm and breath marks",
        duration: "30m",
        summary: "Trim dead air aggressively without creating robotic jump cuts.",
      },
      {
        id: "sfr-5",
        title: "Subtle punch-ins and sound risers",
        duration: "24m",
        summary: "Use light whooshes and scale ramps that serve the story.",
      },
    ],
  },
  {
    id: "storytelling-rhythm-pacing",
    title: "Storytelling, Rhythm & Pacing",
    level: "Intermediate",
    category: "Editorial Theory",
    description:
      "Move beyond software mechanics into emotional timing, match cuts, eyeline continuity, tension building, and narrative arcs.",
    duration: "5h 05m",
    softwareFocus: "Any NLE",
    imageUrl: MEDIA_ASSETS.twilightStreet,
    accentHue: "purple",
    outcomes: [
      "Control perceived energy by adjusting average shot length",
      "Execute invisible match cuts and spatial geography cuts",
      "Build three-act structure inside documentaries and essays",
    ],
    lessons: [
      {
        id: "srp-1",
        title: "The Rule of Six and cutting for emotion",
        duration: "32m",
        summary: "Prioritize emotional truth and story over mechanical continuity.",
      },
      {
        id: "srp-2",
        title: "Average shot length and energy curves",
        duration: "29m",
        summary: "Alternate dense montage beats with breathing room for impact.",
      },
      {
        id: "srp-3",
        title: "Match cuts, action cuts, and eyeline trace",
        duration: "41m",
        summary: "Guide viewer gaze across cuts so transitions feel effortless.",
      },
      {
        id: "srp-4",
        title: "Editing dialogue scenes with subtext",
        duration: "39m",
        summary: "Hold on listener reactions to heighten tension and comedy.",
      },
      {
        id: "srp-5",
        title: "Structuring music beds and silence",
        duration: "35m",
        summary: "Use strategic dropouts before reveals to double emotional weight.",
      },
      {
        id: "srp-6",
        title: "Running self-critique passes like a senior editor",
        duration: "33m",
        summary: "Watch cuts muted, eyes closed, and at 1.25x speed to spot drag.",
      },
    ],
  },
  {
    id: "motion-keyframes-speed-ramps",
    title: "Keyframes, Easing & Speed Ramps",
    level: "Intermediate",
    category: "Motion Craft",
    description:
      "Master graph editors, Bezier velocity curves, optical flow speed ramping, masking transitions, and tactile camera motion.",
    duration: "4h 30m",
    softwareFocus: "Premiere Pro / Resolve",
    imageUrl: MEDIA_ASSETS.stageSilhouette,
    accentHue: "blue",
    outcomes: [
      "Replace linear robotic movement with custom Bezier easing",
      "Build silky 60fps-to-24fps optical flow speed ramps",
      "Combine motion blur and rotoscoped wipes seamlessly",
    ],
    lessons: [
      {
        id: "mks-1",
        title: "Reading value vs. speed graphs",
        duration: "31m",
        summary: "Understand acceleration, overshoot, and settling curves visually.",
      },
      {
        id: "mks-2",
        title: "Precision Bezier easing for UI and titles",
        duration: "34m",
        summary: "Craft responsive motion that lands cleanly without harsh stops.",
      },
      {
        id: "mks-3",
        title: "Smooth speed ramping and frame blending",
        duration: "38m",
        summary: "Ramp between real-time action and slow motion using Optical Flow.",
      },
      {
        id: "mks-4",
        title: "Seamless whip pan and object-wipe transitions",
        duration: "36m",
        summary: "Align directional motion vectors and matched exposure curves.",
      },
      {
        id: "mks-5",
        title: "Animating layered parallax stills",
        duration: "35m",
        summary: "Bring archival photos and posters to life with subtle depth cameras.",
      },
    ],
  },
  {
    id: "sound-design-mixing-lab",
    title: "Cinema Sound Design & Mixing",
    level: "Intermediate",
    category: "Audio",
    description:
      "Build layered cinematic soundscapes with foley, ambience beds, sub hits, clean dialogue EQ, and broadcast loudness metering.",
    duration: "3h 55m",
    softwareFocus: "Fairlight / Audition",
    accentHue: "violet",
    outcomes: [
      "Layer room tone, foley, risers, and hits without muddiness",
      "Carve EQ space around dialogue and music stems",
      "Hit -14 LUFS web and -24 LUFS broadcast standards reliably",
    ],
    lessons: [
      {
        id: "sdm-1",
        title: "Building a structured audio stem template",
        duration: "24m",
        summary: "Organize DX, MX, SFX, Foley, and Ambience buses for rapid mixing.",
      },
      {
        id: "sdm-2",
        title: "Cleaning noise floor and harsh sibilance",
        duration: "31m",
        summary: "Balance de-noise, high-pass filters, and dynamic de-essers.",
      },
      {
        id: "sdm-3",
        title: "Layering textures for cinematic transitions",
        duration: "36m",
        summary: "Pair low-end hits with airy sweeps tuned to scene tone.",
      },
      {
        id: "sdm-4",
        title: "Ducking and sidechain compression for voiceover",
        duration: "29m",
        summary: "Keep narration clear while preserving musical groove.",
      },
      {
        id: "sdm-5",
        title: "Loudness metering and final limiter checks",
        duration: "27m",
        summary: "Export distortion-free mixes with true peaks under -1.0 dBTP.",
      },
    ],
  },
  {
    id: "cinema-color-grading-science",
    title: "Color Grading & Film Emulation",
    level: "Advanced",
    category: "Color Science",
    description:
      "Master ACES and DaVinci Wide Gamut node trees, shot matching, waveform scopes, skin tone protection, and subtle film grain.",
    duration: "6h 20m",
    softwareFocus: "DaVinci Resolve",
    imageUrl: MEDIA_ASSETS.alpineRidge,
    accentHue: "purple",
    outcomes: [
      "Build modular fixed node trees for consistent series grading",
      "Read Parade, Waveform, and Vectorscope objectively",
      "Emulate halation, gentle roll-off, and organic print contrast",
    ],
    lessons: [
      {
        id: "ccg-1",
        title: "Color management: Rec.709, Log, and DWG",
        duration: "42m",
        summary: "Map camera Log footage accurately into a wide working color space.",
      },
      {
        id: "ccg-2",
        title: "Balancing exposure and white balance via scopes",
        duration: "36m",
        summary: "Stop trusting tired eyes—anchor black point and neutrals with waveforms.",
      },
      {
        id: "ccg-3",
        title: "Shot matching across mixed cameras",
        duration: "44m",
        summary: "Match Sony S-Log3, Canon C-Log, and iPhone Log into one seamless scene.",
      },
      {
        id: "ccg-4",
        title: "Protecting skin tones on the vectorscope",
        duration: "38m",
        summary: "Isolate and balance hue vs. sat without plastic qualifier artifacts.",
      },
      {
        id: "ccg-5",
        title: "Creative look development and split toning",
        duration: "47m",
        summary: "Separate cool shadow tones from rich amber highlights cleanly.",
      },
      {
        id: "ccg-6",
        title: "Subtle halation, bloom, and 35mm grain",
        duration: "39m",
        summary: "Soften harsh digital sharpness for timeless theatrical texture.",
      },
    ],
  },
  {
    id: "vfx-compositing-cleanups",
    title: "Node Compositing & Screen Cleanups",
    level: "Advanced",
    category: "VFX & Finishing",
    description:
      "Execute planar screen replacements, rig removals, multi-point chroma keying, and seamless sky extensions inside Fusion and After Effects.",
    duration: "5h 45m",
    softwareFocus: "Fusion / After Effects",
    accentHue: "blue",
    outcomes: [
      "Track reflective screens cleanly with corner-pin planar trackers",
      "Paint out boom mics, tripods, and unwanted distractions",
      "Match grain, edge blur, and black levels for invisible composites",
    ],
    lessons: [
      {
        id: "vfx-1",
        title: "Premultiplication, alpha channels, and node flow",
        duration: "37m",
        summary: "Avoid dark halos by mastering linear math and clean merge graphs.",
      },
      {
        id: "vfx-2",
        title: "Planar tracking and natural screen inserts",
        duration: "43m",
        summary: "Preserve glass reflections and finger occlusions on phones and monitors.",
      },
      {
        id: "vfx-3",
        title: "Wire, mic, and tripod paint-out workflows",
        duration: "41m",
        summary: "Use clean plates and frame offsets for rapid invisible fixes.",
      },
      {
        id: "vfx-4",
        title: "Multi-stage chroma keying and hair detail",
        duration: "46m",
        summary: "Separate core matte from soft edge matte plus despill balancing.",
      },
      {
        id: "vfx-5",
        title: "Integrating grain, lens distortion, and black levels",
        duration: "38m",
        summary: "Make CG overlays sit naturally inside real camera footage.",
      },
    ],
  },
  {
    id: "feature-post-production-pipeline",
    title: "Pro Finishing & Online Delivery",
    level: "Advanced",
    category: "Pipeline",
    description:
      "Navigate multi-editor turnover, XML/AAF roundtrips, QC spotting sessions, archival LTO habits, and client revision discipline.",
    duration: "4h 10m",
    softwareFocus: "Premiere / Resolve",
    accentHue: "violet",
    outcomes: [
      "Roundtrip timelines cleanly between Premiere Pro and DaVinci Resolve",
      "Run structured client review passes with frame-accurate notes",
      "Deliver DCP, ProRes 422 HQ, and clean textless archival masters",
    ],
    lessons: [
      {
        id: "fpp-1",
        title: "Preparing timelines for XML and AAF turnover",
        duration: "35m",
        summary: "Flatten nested sequences and consolidate handles cleanly.",
      },
      {
        id: "fpp-2",
        title: "Reconforming offline edits with camera originals",
        duration: "40m",
        summary: "Verify timecode sync, speed changes, and optical sizing via difference matte.",
      },
      {
        id: "fpp-3",
        title: "Quality control spotting and flash-frame audits",
        duration: "32m",
        summary: "Catch dead pixels, audio pops, spelling errors, and legal safe breaches.",
      },
      {
        id: "fpp-4",
        title: "ProRes masters, mezzanine files, and archival",
        duration: "34m",
        summary: "Preserve full bit depth and clean textless versions for global clients.",
      },
    ],
  },
];

export const ALL_LESSONS = COURSES.flatMap((course) =>
  course.lessons.map((lesson) => ({
    ...lesson,
    courseId: course.id,
    courseTitle: course.title,
    level: course.level,
  }))
);

export const FEATURED_COURSES = COURSES.filter((course) =>
  [
    "foundations-pc-editing",
    "storytelling-rhythm-pacing",
    "cinema-color-grading-science",
  ].includes(course.id)
);
