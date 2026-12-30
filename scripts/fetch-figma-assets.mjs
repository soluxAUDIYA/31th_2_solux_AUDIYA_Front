// 피그마 이미지(로고·아이콘·일러스트)를 public/assets/figma/ 로 내려받습니다.
// 실행: node scripts/fetch-figma-assets.mjs
// 피그마 임시 주소는 발급 후 7일(2027-01-06경)까지만 유효합니다.
// 내려받은 파일은 git에 커밋해 두면 팀원은 이 스크립트를 실행할 필요가 없습니다.
// 이미 있는 파일은 건너뜁니다. 새로 받으려면 --force 를 붙이세요.
import { access, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'assets', 'figma');
const force = process.argv.includes('--force');

const A = 'https://www.figma.com/api/mcp/asset';
const S01 = `${A}/88cb17bf-fc0e-46d2-98f3-c757c95ee401`; // 01
const S02 = `${A}/1ecb7af1-8572-4c98-bccb-29501044b40c`; // 02
const S06 = `${A}/cf70c03c-1a12-4244-9dd6-ff4ce846e199`; // 06-1 (체크 켜짐)
const S06b = `${A}/64b5a3a4-8f9b-4685-95c8-9e33bb4c673c`; // 06-1 (체크 꺼짐)
const S04 = `${A}/9f510729-e9be-4415-a6d9-498548f2aad2`; // 04 비어 있음
const S04b = `${A}/27fe69ee-c365-41a9-a0db-2ab3a64eef03`; // 04 입력됨
const S04v = `${A}/ee02dea3-61c7-48dd-a3d5-bfd694f25801`; // 04-1 보호자 인증
const S05 = `${A}/9af5af03-8222-4a2f-8414-e6452df6afec`; // 05
const S18 = `${A}/e235044d-cc94-479c-a782-a0ce0689e927`; // 18
const S19 = `${A}/553aca85-dd82-4737-bf02-ff1f2af2c9d7`; // 19-A

const files = {
  'logo-text.png': `${S01}/f2184c8b673ef55a.png`,
  'logo-pin-dark.svg': `${S01}/a3f04a8a06db4b66.svg`,
  'logo-pin-yellow.svg': `${S02}/09b1022725b4f8e7.svg`,
  'step-active.svg': `${S02}/0c149533fcb6d06e.svg`,
  'icon-location.svg': `${S02}/4b1e0519eb6b3241.svg`,
  'icon-message.svg': `${S02}/098285a2c2ce1919.svg`,
  'icon-mic.svg': `${S02}/c73071d9fef3d146.svg`,
  'icon-warning.svg': `${S02}/e6f7908c34ba4a2d.svg`,
  'icon-eye.svg': `${S06}/42920a01e5ad323d.svg`,
  'icon-lock.svg': `${S06}/d6857d582a5935cf.svg`,
  'icon-user.svg': `${S06}/f997367a3cba6901.svg`,
  'check-on.svg': `${S06}/c5e552fa8a406f83.svg`,
  'check-mark.svg': `${S06}/3a987ecc55e84fd1.svg`,
  'check-off.svg': `${S06b}/16ed94b056babe3c.svg`,
  'icon-plus.svg': `${S04}/ff305847f986ed8b.svg`,
  'icon-pencil.svg': `${S04}/e935eaa1078ffcd4.svg`,
  'icon-bell.svg': `${S04}/cbdf7419e8dca2bf.svg`,
  'icon-shield.svg': `${S04}/54bc3c5741b55d26.svg`,
  'icon-info.svg': `${S04}/654771451c1caccc.svg`,
  'icon-check-small.svg': `${S04}/46346301bc840b56.svg`,
  'icon-chevron.svg': `${S04b}/5e566729f0d50ec6.svg`,
  'icon-pencil-active.svg': `${S04b}/df0feb50c7f582aa.svg`,
  'icon-back.svg': `${S04v}/73ae79b12bd9053f.svg`,
  'owl-cheer.png': `${S05}/14c5ec7d64c66a4f.png`,
  'moon.svg': `${S05}/3da1f7360d2a71a2.svg`,
  'cloud-1.svg': `${S05}/e9caf20fe871f047.svg`,
  'cloud-2.svg': `${S05}/2070eb9f012cfb36.svg`,
  'cloud-3.svg': `${S05}/7374df7b3ad86351.svg`,
  'cloud-4.svg': `${S05}/7dca321badeacd1d.svg`,
  'owl-face.png': `${S18}/13bab1ed6fb2be62.png`,
  'pin-circle.svg': `${S18}/5a36b6ee08616029.svg`,
  'pin-marker.svg': `${S18}/483e9c5f44591029.svg`,
  'address-pin.svg': `${S19}/1982abaa1333a0be.svg`,
  'address-pin-dot.svg': `${S19}/e89b921230748da0.svg`,
  'map-sos.png': `${A}/739a819a-1cfd-42e7-b8b5-ce40cec53bcf.png`,
  'map-safe.png': `${A}/19fb1150-b3e9-4aa6-86bd-23bd5767d792.png`,
};

const exists = (p) => access(p).then(() => true, () => false);

await mkdir(outDir, { recursive: true });
let failed = 0;
let skipped = 0;
for (const [name, url] of Object.entries(files)) {
  const target = join(outDir, name);
  if (!force && (await exists(target))) {
    skipped++;
    continue;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    console.log(`✔ ${name}`);
  } catch (e) {
    failed++;
    console.error(`✘ ${name} — ${e.message}`);
  }
}
if (skipped) console.log(`(이미 있는 파일 ${skipped}개는 건너뜀)`);
console.log(failed ? `\n${failed}개 실패. 주소가 만료됐다면 피그마에서 다시 받아야 합니다.` : '\n모두 완료');
