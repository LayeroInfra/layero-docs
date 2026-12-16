// Компоненты design-system в документации (core T-20261215-2, п. 4б).
//
// design-system (LayeroInfra/design-system) — единственный источник правды для
// ui/*-примитивов и cn(). Файлы ниже ГЕНЕРИРУЮТСЯ здесь: правьте их в
// design-system, затем `npm run sync:ds`. Так же устроено в панели
// (frontend/control-plane/scripts/sync-design-system.mjs). Конфигурация
// Tailwind и токены (src/css/custom.css) — свои у документации: в её CI
// выкачан только этот репозиторий.
//
// Владелец 16.12: «селектор должен быть в design-system» — форма
// /feedback/ собрана из этих примитивов, а не из своих полей.
//
// Источник: DS_PATH=/abs/path — локальный чекаут; иначе неглубокий клон
// DS_REPO @ DS_REF во временный каталог.
import { execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, existsSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Только то, что нужно форме, — с зависимостями (button → spinner).
const FILES = [
  "src/components/ui/select.tsx",
  "src/components/ui/input.tsx",
  "src/components/ui/textarea.tsx",
  "src/components/ui/button.tsx",
  "src/components/ui/label.tsx",
  "src/components/ui/spinner.tsx",
  "src/lib/utils.ts",
];
const REPO = process.env.DS_REPO || "https://github.com/LayeroInfra/design-system.git";
const REF = process.env.DS_REF || "main";
let root = process.env.DS_PATH;
let tmp;
if (!root) {
  tmp = mkdtempSync(join(tmpdir(), "layero-ds-"));
  console.log(`Cloning ${REPO}@${REF}…`);
  execSync(`git clone --depth 1 --branch ${REF} ${REPO} ${tmp}`, { stdio: "inherit" });
  root = tmp;
}
try {
  for (const f of FILES) {
    const src = join(root, f);
    if (!existsSync(src)) throw new Error(`design-system: нет ${src}`);
    mkdirSync(join(f, ".."), { recursive: true });
    cpSync(src, f);
    console.log(`synced ${f}`);
  }
} finally {
  if (tmp) rmSync(tmp, { recursive: true, force: true });
}
