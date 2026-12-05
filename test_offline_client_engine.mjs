/**
 * Comprehensive Standalone Offline-PC Verification Suite
 * Verifies visual asset bundling, scene matching, script splitting, and API fallback integrity.
 */

import fs from 'fs';
import path from 'path';
import { resolveClientSceneVisual, parseScriptToScenesClient } from './frontend/src/utils/clientVideoEngine.js';

let passed = 0;
let total = 0;

function assert(cond, msg) {
  total++;
  if (cond) {
    passed++;
    console.log(`[PASS] ${msg}`);
  } else {
    console.error(`[FAIL] ${msg}`);
    process.exitCode = 1;
  }
}

console.log('=== VERIFYING OFFLINE-PC STANDALONE ARCHITECTURE ===\n');

// 1. Verify all 14 visual assets, 2 bg audio files, and 2 fonts exist in frontend/public/media
const topicsToVerify = [
  { title: 'कोर्ट मॅरेज व पोलीस संरक्षण नियम', expectedFragment: 'court_marriage' },
  { title: 'BNSS कलम ३५ पोलीस अटक अधिकार', expectedFragment: 'police_bnss' },
  { title: 'सायबर फ्रॉड १९३० हेल्पलाईन', expectedFragment: 'cyber_crime' },
  { title: 'चेक बाऊन्स कलम १३८ नोटीस', expectedFragment: 'cheque_bounce' },
  { title: 'शेतजमीन वहिवाट रस्ता मामलेदार कोर्ट', expectedFragment: 'farm_road' },
  { title: 'स्त्रीधन दागिने महिला अधिकार', expectedFragment: 'stridhan' },
  { title: 'मुलींचा वडिलोपार्जित संपत्तीत समान वारसा हक्क', expectedFragment: 'daughter_inheritance' },
  { title: 'गुंठेवारी व ७/१२ फेरफार तुकडेबंदी नियम', expectedFragment: 'land_records' },
  { title: 'सर्वसामान्य कायदेशीर सल्ला व हक्क', expectedFragment: 'general_court' }
];

for (const tc of topicsToVerify) {
  const rel = resolveClientSceneVisual({ text: tc.title }, tc.title, 0);
  const diskPath = path.join('frontend/public', rel.replace(/^\.\//, ''));
  assert(rel.includes(tc.expectedFragment), `Visual match for "${tc.title}" -> ${rel}`);
  assert(fs.existsSync(diskPath) && fs.statSync(diskPath).size > 10000, `Asset exists on disk & non-empty: ${diskPath}`);
}

for (const mediaRel of [
  'media/bg_audio/legal_ambient_bg.mp3',
  'media/bg_audio/dramatic_suspense_bg.mp3',
  'media/fonts/Mukta-Bold.ttf',
  'media/fonts/Mukta-Regular.ttf'
]) {
  const diskPath = path.join('frontend/public', mediaRel);
  assert(fs.existsSync(diskPath) && fs.statSync(diskPath).size > 50000, `Bundled media asset valid: ${diskPath}`);
}

// 2. Verify Marathi script splitter
const sampleScript = `थांबा! फक्त ७/१२ पाहून जमीन घेऊ नका!\n\nअनेकदा दलाल जुना ७/१२ दाखवून फसवणूक करतात.\n\nमहाराष्ट्र जमीन महसूल संहिता कलम १५० नुसार फेरफार तपासा.\n\nहा व्हिडिओ सेव्ह करा आणि शेअर करा!`;
const scenes = parseScriptToScenesClient(sampleScript, '७/१२ जमीन खरेदी नियम', 20);
assert(scenes.length === 4, `Split 4 coherent scenes from script (got ${scenes.length})`);
assert(scenes.every((s) => s.duration >= 3.2 && s.text.length > 5 && s.visualUrl.startsWith('./media/visuals/')), 'All scenes have valid duration, text, and bundled visualUrl');

// 3. Verify Tab4PhotoStudio.jsx has zero dead /api/video-engine/preview URLs and points to valid bundled assets
const tab4 = fs.readFileSync('frontend/src/components/Tab4PhotoStudio.jsx', 'utf8');
assert(!tab4.includes('/api/video-engine/preview/'), 'Tab4PhotoStudio has ZERO dead backend preview URLs');
const urlMatches = [...tab4.matchAll(/previewUrl:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
assert(urlMatches.length === 6, `Tab4PhotoStudio has 6 static visual URLs (found ${urlMatches.length})`);
for (const u of urlMatches) {
  const diskPath = path.join('frontend/public', u.replace(/^\.\//, ''));
  assert(fs.existsSync(diskPath), `Tab4PhotoStudio document visual exists in public/: ${diskPath}`);
}

// 4. Verify Tab3VideoStudio.jsx has no stale reelTitle bug or unguarded backend dependency
const tab3 = fs.readFileSync('frontend/src/components/Tab3VideoStudio.jsx', 'utf8');
assert(!/\breelTitle\b/.test(tab3), 'Tab3VideoStudio has zero undefined reelTitle references');
assert(tab3.includes('runBrowserVideoRender'), 'Tab3VideoStudio integrates standalone browser video renderer');
assert(tab3.includes('speakMarathiScript'), 'Tab3VideoStudio integrates offline Web Speech narration');

// 5. Verify Tab5Settings.jsx has no hardcoded dead trycloudflare URL
const tab5 = fs.readFileSync('frontend/src/components/Tab5Settings.jsx', 'utf8');
assert(!tab5.includes('occasion-situated-adapted-eating.trycloudflare.com'), 'Tab5Settings has no dead hardcoded trycloudflare URL');

console.log(`\n========================================`);
console.log(`TOTAL CHECKS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log(`========================================\n`);
if (passed !== total) process.exit(1);
