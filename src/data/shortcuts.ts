import type { ShortcutItem } from "../types/editverse";

export const SHORTCUTS: ShortcutItem[] = [
  // DaVinci Resolve
  { id: "dr-1", action: "Play Reverse / Stop / Play Forward", software: "DaVinci Resolve", category: "Playback", windows: "J / K / L", mac: "J / K / L", description: "Tap J or L repeatedly to shuttle at 2x, 4x, or 8x speed." },
  { id: "dr-2", action: "Blade / Split Clip at Playhead", software: "DaVinci Resolve", category: "Timeline", windows: "Ctrl + B", mac: "Cmd + B", description: "Instantly slice selected clip(s) at the current playhead frame." },
  { id: "dr-3", action: "Select Blade Edit Mode", software: "DaVinci Resolve", category: "Tools", windows: "B", mac: "B", description: "Switch cursor into razor blade mode for rapid timeline cuts." },
  { id: "dr-4", action: "Select Normal Selection Mode", software: "DaVinci Resolve", category: "Tools", windows: "A", mac: "A", description: "Return cursor to the standard pointer tool." },
  { id: "dr-5", action: "Ripple Delete Selected Clip", software: "DaVinci Resolve", category: "Timeline", windows: "Shift + Backspace", mac: "Shift + Delete", description: "Remove clip and automatically close the resulting gap." },
  { id: "dr-6", action: "Toggle Snapping", software: "DaVinci Resolve", category: "Timeline", windows: "N", mac: "N", description: "Enable or disable magnetic snapping to clip edges and markers." },
  { id: "dr-7", action: "Toggle Linked Selection", software: "DaVinci Resolve", category: "Audio", windows: "Ctrl + Shift + L", mac: "Cmd + Shift + L", description: "Temporarily unlink audio and video selection for J/L cuts." },
  { id: "dr-8", action: "Add Serial Color Node", software: "DaVinci Resolve", category: "Color", windows: "Alt + S", mac: "Option + S", description: "Append a new serial node inside the Color page node graph." },
  { id: "dr-9", action: "Bypass All Grades", software: "DaVinci Resolve", category: "Color", windows: "Shift + D", mac: "Shift + D", description: "Compare raw source log/video against your active color grade." },
  { id: "dr-10", action: "Add Timeline Marker", software: "DaVinci Resolve", category: "Timeline", windows: "M", mac: "M", description: "Drop a note or beat marker at the exact playhead position." },

  // Adobe Premiere Pro
  { id: "pr-1", action: "Play Reverse / Stop / Play Forward", software: "Adobe Premiere Pro", category: "Playback", windows: "J / K / L", mac: "J / K / L", description: "Core shuttle navigation for fast dialogue and B-roll review." },
  { id: "pr-2", action: "Add Edit (Split at Playhead)", software: "Adobe Premiere Pro", category: "Timeline", windows: "Ctrl + K", mac: "Cmd + K", description: "Cut all targeted tracks precisely beneath the playhead." },
  { id: "pr-3", action: "Ripple Trim Previous Edit to Playhead", software: "Adobe Premiere Pro", category: "Timeline", windows: "Q", mac: "Q", description: "Top-trim the current clip and close the gap in one keystroke." },
  { id: "pr-4", action: "Ripple Trim Next Edit to Playhead", software: "Adobe Premiere Pro", category: "Timeline", windows: "W", mac: "W", description: "Tail-trim the current clip and close the gap cleanly." },
  { id: "pr-5", action: "Razor Tool", software: "Adobe Premiere Pro", category: "Tools", windows: "C", mac: "C", description: "Switch active cursor to the Razor cutting tool." },
  { id: "pr-6", action: "Selection Tool", software: "Adobe Premiere Pro", category: "Tools", windows: "V", mac: "V", description: "Return to the default selection cursor." },
  { id: "pr-7", action: "Audio Gain Adjustment", software: "Adobe Premiere Pro", category: "Audio", windows: "G", mac: "G", description: "Open gain dialog to normalize peaks or nudge clip dB." },
  { id: "pr-8", action: "Toggle Lumetri / Color Workspace", software: "Adobe Premiere Pro", category: "Color", windows: "Alt + Shift + 6", mac: "Option + Shift + 6", description: "Jump directly to color grading panels and Lumetri Scopes." },
  { id: "pr-9", action: "Export Media Dialog", software: "Adobe Premiere Pro", category: "Export", windows: "Ctrl + M", mac: "Cmd + M", description: "Open export mode to configure codec, bitrate, and destination." },
  { id: "pr-10", action: "Zoom Timeline to Fit", software: "Adobe Premiere Pro", category: "Timeline", windows: "\\", mac: "\\", description: "Show the entire sequence width inside the timeline panel." },

  // CapCut Desktop
  { id: "cc-1", action: "Split Clip", software: "CapCut Desktop", category: "Timeline", windows: "Ctrl + B", mac: "Cmd + B", description: "Slice the selected clip cleanly at the playhead." },
  { id: "cc-2", action: "Play / Pause Preview", software: "CapCut Desktop", category: "Playback", windows: "Space", mac: "Space", description: "Start or halt playback inside the preview monitor." },
  { id: "cc-3", action: "Delete Left Side of Clip", software: "CapCut Desktop", category: "Timeline", windows: "Q", mac: "Q", description: "Trim everything before the playhead on the active clip." },
  { id: "cc-4", action: "Delete Right Side of Clip", software: "CapCut Desktop", category: "Timeline", windows: "W", mac: "W", description: "Trim everything after the playhead on the active clip." },
  { id: "cc-5", action: "Turn Main Track Magnet On/Off", software: "CapCut Desktop", category: "Timeline", windows: "P", mac: "P", description: "Toggle automatic gap closing on the primary storyline." },
  { id: "cc-6", action: "Export Project", software: "CapCut Desktop", category: "Export", windows: "Ctrl + E", mac: "Cmd + E", description: "Open final resolution, frame rate, and codec export dialog." },
  { id: "cc-7", action: "Link / Unlink Clips", software: "CapCut Desktop", category: "Audio", windows: "Ctrl + Alt + G", mac: "Cmd + Option + G", description: "Group or separate paired video and audio layers." },

  // Filmora
  { id: "fm-1", action: "Split Clip at Playhead", software: "Filmora", category: "Timeline", windows: "Ctrl + B", mac: "Cmd + B", description: "Quickly cut selected track item at current marker." },
  { id: "fm-2", action: "Ripple Delete", software: "Filmora", category: "Timeline", windows: "Shift + Delete", mac: "Shift + Delete", description: "Delete clip and pull trailing media left to fill the gap." },
  { id: "fm-3", action: "Detach Audio", software: "Filmora", category: "Audio", windows: "Ctrl + Alt + D", mac: "Cmd + Option + D", description: "Extract embedded audio onto its own dedicated track." },
  { id: "fm-4", action: "Add Marker", software: "Filmora", category: "Timeline", windows: "M", mac: "M", description: "Place a reference marker for beats or narration cues." },
  { id: "fm-5", action: "Open Export Window", software: "Filmora", category: "Export", windows: "Ctrl + E", mac: "Cmd + E", description: "Render final video to local drive or platform preset." },

  // Shotcut
  { id: "sc-1", action: "Split at Playhead", software: "Shotcut", category: "Timeline", windows: "S", mac: "S", description: "Divide the selected timeline clip at the playhead frame." },
  { id: "sc-2", action: "Ripple Delete (Lift vs Remove)", software: "Shotcut", category: "Timeline", windows: "X", mac: "X", description: "Cut selected clip and collapse the gap immediately." },
  { id: "sc-3", action: "Step Back / Forward One Frame", software: "Shotcut", category: "Playback", windows: "Left / Right", mac: "Left / Right", description: "Nudge playback frame-by-frame for exact cut points." },
  { id: "sc-4", action: "Open Export Panel", software: "Shotcut", category: "Export", windows: "Ctrl + E", mac: "Cmd + E", description: "Access FFmpeg presets, bitrate controls, and render queue." },

  // Kdenlive
  { id: "kd-1", action: "Cut Clip at Playhead", software: "Kdenlive", category: "Timeline", windows: "Shift + R", mac: "Shift + R", description: "Split selected clip directly under the timeline cursor." },
  { id: "kd-2", action: "Razor Tool", software: "Kdenlive", category: "Tools", windows: "X", mac: "X", description: "Activate blade tool to click-cut clips anywhere on track." },
  { id: "kd-3", action: "Selection Tool", software: "Kdenlive", category: "Tools", windows: "S", mac: "S", description: "Return to normal drag-and-trim selection cursor." },
  { id: "kd-4", action: "Render Project", software: "Kdenlive", category: "Export", windows: "Ctrl + Return", mac: "Cmd + Return", description: "Open render dialog to export final MP4, WebM, or ProRes." },
  { id: "kd-5", action: "Play / Pause Shuttle", software: "Kdenlive", category: "Playback", windows: "J / K / L", mac: "J / K / L", description: "Control playback direction and multi-speed scrubbing." },
];
