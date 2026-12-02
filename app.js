import './styles.css';
import { CORE_INTRO, CORE_SECTIONS, FORTY_QUESTIONS, EXAM_ONE } from './data-core.js';
import { ADV_INTRO, ADV_SECTIONS, TWENTY_WORDS, EXAM_TWO, SUMMARY_CARDS, HY_TO_ES_DECK } from './data-advanced.js';

// =========================================================
// State Management (Pure Vanilla JS)
// =========================================================
const state = {
  activeTab: 'teoria', // 'teoria' | 'palabras' | 'profundizacion' | 'preguntas' | 'examenes' | 'trainer'
  showAllTranslations: false,
  mobileMenuOpen: false,
  searchQuery: '',
  activeExam: 'exam-1', // 'exam-1' | 'exam-2'
  examAnswers: {
    'exam-1': {},
    'exam-2': {}
  },
  examGraded: {
    'exam-1': false,
    'exam-2': false
  },
  // Armenian -> Spanish trainer state
  trainerCategory: 'all',
  trainerDirection: 'hy-es', // 'hy-es' | 'es-hy'
  trainerIndex: 0,
  trainerRevealed: false,
  trainerKnown: new Set(),
  trainerDeckOrder: HY_TO_ES_DECK.map((_, i) => i)
};

// =========================================================
// Utilities
// =========================================================
function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMorphemeClass(tag) {
  const t = String(tag || '').toUpperCase();
  if (t === 'LEX') return 'morph-lex';
  if (t === 'MDP') return 'morph-mdp';
  if (t === 'MDS') return 'morph-mds';
  if (t === 'MF' || t === 'MFG' || t === 'MFN') return 'morph-mf';
  return 'morph-base';
}

// Clickable Spanish phrase -> opens Armenian translation on click
function renderEsClick(esText, hyText, inline = false) {
  if (!hyText) return `<span>${esc(esText)}</span>`;
  if (inline) {
    return `<span class="es-click-wrap"><span class="es-trigger" role="button" tabindex="0" aria-expanded="false" data-es-toggle title="Haz clic para ver la traducción al armenio">${esc(esText)}</span><span class="hy-inline-reveal">${esc(hyText)}</span></span>`;
  }
  return `<span class="es-click-wrap block"><span class="es-trigger" role="button" tabindex="0" aria-expanded="false" data-es-toggle title="Haz clic para ver la traducción al armenio">${esc(esText)}</span><span class="hy-reveal">${esc(hyText)}</span></span>`;
}

// =========================================================
// Content Block Renderers
// =========================================================
function renderBlock(block) {
  switch (block.type) {
    case 'bi':
      return `
        <div class="text-[17px] leading-8 text-stone-800 my-3.5">
          ${renderEsClick(block.es, block.hy, false)}
        </div>
      `;

    case 'subheading':
      return `
        <h3 class="text-xl font-bold text-stone-900 mt-8 mb-3.5 pt-5 border-t border-orange-100">
          ${renderEsClick(block.titleEs, block.titleHy, true)}
        </h3>
      `;

    case 'note':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/75 px-5 py-4 text-[16px] text-stone-800">
          ${block.titleEs ? `<div class="font-bold text-[#9A3412] mb-2">${renderEsClick(block.titleEs, block.titleHy, true)}</div>` : ''}
          ${block.es ? `<div class="leading-relaxed text-stone-800">${renderEsClick(block.es, block.hy, false)}</div>` : ''}
          ${block.items ? `
            <ul class="mt-2.5 space-y-2">
              ${block.items.map((item) => `
                <li class="flex flex-wrap items-baseline gap-x-2 text-[16px]">
                  <span class="font-medium text-stone-900">${renderEsClick(item.es, item.hy, true)}</span>
                </li>
              `).join('')}
            </ul>
          ` : ''}
        </div>
      `;

    case 'examples':
      return `
        <ul class="my-4 space-y-2.5">
          ${block.items.map((item) => `
            <li class="rounded-xl border border-orange-200/75 bg-[#FFFBF7] px-4 py-3 text-[16.5px] leading-relaxed">
              ${item.tag ? `<span class="font-mono-code text-xs font-bold text-[#C2410C] mr-2">${esc(item.tag)} ·</span>` : ''}
              ${renderEsClick(item.es, item.hy, false)}
            </li>
          `).join('')}
        </ul>
      `;

    case 'table': {
      const hyColSet = new Set(block.hyCols || []);
      const hyColIndices = block.hyCols || [];
      const visibleIndices = block.headers
        .map((_, idx) => idx)
        .filter((idx) => !hyColSet.has(idx));

      return `
        <div class="my-5 overflow-x-auto rounded-xl border border-orange-200 bg-white">
          <table class="w-full text-left border-collapse text-[16px]">
            <thead>
              <tr class="border-b border-orange-200 bg-orange-50/90 text-xs font-bold uppercase tracking-wide text-[#9A3412]">
                ${visibleIndices.map((ci) => `<th class="px-4 py-3.5 whitespace-nowrap">${esc(block.headers[ci])}</th>`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-orange-100">
              ${block.rows.map((row) => {
                const rowHyText = hyColIndices
                  .map((ci) => row[ci])
                  .filter((val) => val !== null && val !== undefined && String(val).trim() !== '')
                  .join(' · ');
                const hasRowHy = rowHyText.length > 0;

                return `
                  <tr class="hover:bg-orange-50/50 transition-colors" ${hasRowHy ? 'data-hy-main-row' : ''}>
                    ${visibleIndices.map((ci, visPos) => {
                      const cell = row[ci];
                      if (cell && typeof cell === 'object' && 'es' in cell) {
                        return `<td class="px-4 py-3.5 align-top text-stone-800">${renderEsClick(cell.es, cell.hy, false)}</td>`;
                      }
                      if (hasRowHy) {
                        return `
                          <td class="px-4 py-3.5 align-top ${visPos === 0 ? 'font-semibold text-stone-900' : 'text-stone-800'}">
                            <span class="es-trigger" role="button" tabindex="0" aria-expanded="false" data-table-row-toggle title="Haz clic para ver la traducción al armenio">${esc(cell)}</span>
                          </td>
                        `;
                      }
                      return `<td class="px-4 py-3.5 align-top text-stone-800 ${visPos === 0 ? 'font-semibold text-stone-900' : ''}">${esc(cell)}</td>`;
                    }).join('')}
                  </tr>
                  ${hasRowHy ? `
                    <tr class="hy-table-subrow bg-amber-50/60" data-hy-subrow>
                      <td colspan="${visibleIndices.length}" class="px-4 py-2.5">
                        <span class="hy-reveal !block !mt-0">${esc(rowHyText)}</span>
                      </td>
                    </tr>
                  ` : ''}
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    case 'qa':
      return `
        <div data-answer-box class="my-5 rounded-xl border border-orange-200 bg-white p-5">
          ${block.label ? `<div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-2">${esc(block.label)}</div>` : ''}
          <div class="text-[17px] font-semibold text-stone-900 mb-3.5">
            ${renderEsClick(block.questionEs, block.questionHy, false)}
          </div>
          <button type="button" data-answer-toggle class="inline-flex items-center gap-1.5 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
            Ver respuesta
          </button>
          <div class="answer-panel mt-4 pt-3.5 border-t border-orange-100">
            <div class="text-[16px] font-medium text-stone-900">
              ${renderEsClick(block.answerEs, block.answerHy, false)}
            </div>
          </div>
        </div>
      `;

    case 'qaTable':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-white overflow-hidden">
          ${block.introEs ? `
            <div class="px-5 py-3.5 border-b border-orange-100 bg-orange-50/75 font-bold text-[16px] text-[#9A3412]">
              ${renderEsClick(block.introEs, block.introHy, true)}
            </div>
          ` : ''}
          <div class="divide-y divide-orange-100">
            ${block.items.map((item) => `
              <div data-answer-box class="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3.5">
                <div class="flex-1 min-w-0">
                  <div class="text-[16.5px] font-medium text-stone-900">
                    ${renderEsClick(item.qEs, item.qHy, false)}
                  </div>
                  <div class="answer-panel mt-3 rounded-lg bg-emerald-50/80 border border-emerald-300 px-4 py-3 text-[16px]">
                    <div class="font-medium text-emerald-950">${renderEsClick(item.aEs, item.aHy, false)}</div>
                  </div>
                </div>
                <button type="button" data-answer-toggle class="self-start rounded-lg border border-orange-300 bg-orange-50 px-3.5 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                  Ver respuesta
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    case 'morphemes':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/40 p-5">
          ${block.titleEs ? `
            <div class="text-[16.5px] font-bold text-stone-900 mb-3.5">
              ${renderEsClick(block.titleEs, block.titleHy, true)}
            </div>
          ` : ''}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            ${block.items.map((item) => `
              <div class="rounded-xl border border-orange-200/90 bg-white p-4">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${item.parts.map((p, idx) => `
                    ${idx > 0 ? '<span class="text-orange-400 font-mono-code text-sm font-bold">+</span>' : ''}
                    <span class="inline-flex flex-col items-center rounded-md px-3 py-1.5 ${getMorphemeClass(p.tag)}">
                      <span class="font-bold text-[15px] leading-tight">${esc(p.text)}</span>
                      <span class="font-mono-code text-[11px] font-bold opacity-85">${esc(p.tag)}</span>
                      ${p.sub ? `<span class="text-[11px] opacity-80">${esc(p.sub)}</span>` : ''}
                    </span>
                  `).join('')}
                </div>
                ${item.resultEs ? `
                  <div class="mt-3 pt-2.5 border-t border-orange-100 text-[15.5px] font-medium text-stone-800">
                    ${renderEsClick(item.resultEs, item.resultHy, true)}
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
          ${block.footnoteEs ? `
            <div class="mt-3.5 text-sm text-stone-700">
              ${renderEsClick(block.footnoteEs, block.footnoteHy, false)}
            </div>
          ` : ''}
        </div>
      `;

    case 'compareCards':
      return `
        <div class="my-5">
          ${block.titleEs ? `
            <div class="text-[16.5px] font-bold text-stone-900 mb-3">
              ${renderEsClick(block.titleEs, block.titleHy, true)}
            </div>
          ` : ''}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${block.items.map((card) => `
              <div class="rounded-xl border border-orange-200 bg-white p-5 flex flex-col justify-between">
                <div>
                  <div class="flex items-baseline justify-between gap-2 mb-2">
                    <h4 class="font-bold text-stone-900 text-[16px]">${esc(card.title)}</h4>
                    <span class="font-mono-code text-xs font-bold text-[#C2410C]">${esc(card.formula)}</span>
                  </div>
                  <div class="text-[15.5px] text-stone-700 leading-relaxed">
                    ${renderEsClick(card.detailEs, card.detailHy, false)}
                  </div>
                </div>
                <div class="mt-3.5 pt-2.5 border-t border-orange-100 font-mono-code text-sm font-bold text-stone-900">
                  ${esc(card.result)}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    case 'dialogue':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-white p-5 space-y-3">
          ${block.lines.map((line) => `
            <div class="text-[16px] ${line.stage ? 'italic text-stone-600 pt-1' : 'text-stone-900'}">
              ${line.speaker ? `<span class="font-bold text-[#C2410C] mr-1.5">${esc(line.speaker)}:</span>` : ''}
              ${renderEsClick(line.es, line.hy, true)}
            </div>
          `).join('')}
          ${block.noteEs ? `
            <div class="pt-3 mt-2 border-t border-orange-100 text-sm text-stone-700">
              ${renderEsClick(block.noteEs, block.noteHy, false)}
            </div>
          ` : ''}
        </div>
      `;

    case 'syllables':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-white p-5">
          <div class="text-lg font-bold text-stone-900 mb-3.5">
            ${renderEsClick(block.verseEs, block.verseHy, true)}
          </div>
          <div class="flex flex-wrap gap-2">
            ${block.units.map((u) => `
              <div class="flex flex-col items-center rounded-lg border px-3.5 py-2 min-w-[56px] ${u.highlight ? 'border-orange-400 bg-orange-100 text-[#9A3412]' : 'border-orange-200 bg-orange-50/50 text-stone-800'}">
                <span class="font-bold text-[15px]">${esc(u.text)}</span>
                <span class="font-mono-code text-xs mt-0.5 opacity-80">${esc(u.num)}</span>
              </div>
            `).join('')}
          </div>
          <div class="mt-3.5 font-mono-code text-sm text-stone-600">${esc(block.caption)}</div>
        </div>
      `;

    case 'poem':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-white p-5">
          <div class="text-[16.5px] font-bold text-stone-900 mb-3.5">
            ${renderEsClick(block.titleEs, block.titleHy, true)}
          </div>
          <div class="space-y-2.5">
            ${block.verses.map((v) => `
              <div class="flex items-baseline justify-between gap-4 border-b border-orange-100 pb-2.5 last:border-b-0 last:pb-0">
                <div class="flex items-baseline gap-3 text-[16.5px]">
                  <span class="font-mono-code text-xs font-bold text-orange-500 w-5 shrink-0">${esc(v.n)}</span>
                  <div>${renderEsClick(v.es, v.hy, false)}</div>
                </div>
                <span class="font-mono-code text-xs font-bold text-[#C2410C] shrink-0">${esc(v.metric)}</span>
              </div>
            `).join('')}
          </div>
          <div class="mt-3.5 pt-2.5 border-t border-orange-100 text-sm font-medium text-stone-600">${esc(block.footnote)}</div>
        </div>
      `;

    default:
      return '';
  }
}

function renderSectionCard(sec) {
  return `
    <article id="${esc(sec.id)}" class="scroll-mt-24 rounded-2xl border border-orange-200/90 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
      <div class="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-orange-100">
        <div>
          ${sec.partTitleEs ? `<div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1.5">${renderEsClick(sec.partTitleEs, sec.partTitleHy, true)}</div>` : ''}
          <h2 class="text-2xl sm:text-[28px] font-bold tracking-tight text-stone-950">
            <span class="font-mono-code text-[#EA580C] text-xl mr-2">${esc(sec.num)}.</span>
            ${renderEsClick(sec.titleEs, sec.titleHy, false)}
          </h2>
        </div>
      </div>
      <div class="mt-4">
        ${sec.blocks.map(renderBlock).join('')}
      </div>
    </article>
  `;
}

// =========================================================
// Specialized Interactive Sections
// =========================================================
function renderTwentyWordsSection() {
  return `
    <section id="practice-20-words" class="scroll-mt-24 rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-orange-100">
        <div>
          <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1">Práctica morfológica · 20 palabras</div>
          <h2 class="text-2xl sm:text-[28px] font-bold text-stone-950">
            ${renderEsClick('3. Práctica de análisis morfológico de palabras', 'Բառերի ձևաբանական վերլուծության փորձնական առաջադրանքներ', false)}
          </h2>
          <div class="text-[15.5px] text-stone-600 mt-2">
            ${renderEsClick('Haz clic en cualquier palabra en español para ver su traducción al armenio, o pulsa «Ver respuesta» para ver el análisis completo.', 'Սեղմիր իսպաներեն բառի վրա՝ հայերեն թարգմանությունը տեսնելու համար, կամ սեղմիր «Ver respuesta»՝ ամբողջական վերլուծության համար։', false)}
          </div>
        </div>
        <button type="button" data-toggle-all-answers="words-20-container" class="self-start sm:self-auto rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#9A3412] hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
          Ver todas
        </button>
      </div>

      <div id="words-20-container" class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        ${TWENTY_WORDS.map((item) => `
          <div data-answer-box class="rounded-xl border border-orange-200/80 bg-[#FFFBF7] p-4 flex flex-col justify-between gap-3">
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="font-mono-code text-sm font-bold text-[#EA580C] mr-1.5">${item.n}.</span>
                <span class="text-lg font-bold text-stone-900">
                  ${renderEsClick(item.word, item.hy, true)}
                </span>
              </div>
              <button type="button" data-answer-toggle class="rounded-lg border border-orange-300 bg-orange-50 px-3.5 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                Ver respuesta
              </button>
            </div>
            <div class="answer-panel pt-3.5 border-t border-orange-200/70 space-y-2.5">
              <div class="flex flex-wrap items-center gap-1.5">
                ${item.parts.map((p, idx) => `
                  ${idx > 0 ? '<span class="text-orange-400 font-mono-code text-sm font-bold">+</span>' : ''}
                  <span class="inline-flex flex-col items-center rounded-md px-2.5 py-1 ${getMorphemeClass(p.tag)}">
                    <span class="font-bold text-sm">${esc(p.text)}</span>
                    <span class="font-mono-code text-[11px] font-bold">${esc(p.tag)}</span>
                  </span>
                `).join('')}
              </div>
              <div class="text-sm font-bold text-stone-900">Clasificación: <span class="text-[#C2410C]">${esc(item.type)}</span></div>
              <div class="text-[15px] text-stone-700 leading-relaxed">${renderEsClick(item.noteEs, item.noteHy, false)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderFortyQuestionsView() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = q
    ? FORTY_QUESTIONS.filter((item) =>
        item.qEs.toLowerCase().includes(q) ||
        item.qHy.toLowerCase().includes(q) ||
        item.aEs.toLowerCase().includes(q)
      )
    : FORTY_QUESTIONS;

  return `
    <div class="space-y-6">
      <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-orange-100">
          <div>
            <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1">PARTE V · 40 preguntas de repaso</div>
            <h1 class="text-3xl sm:text-4xl font-bold text-stone-950">
              ${renderEsClick('Preguntas de examen con respuestas', 'Քննության 40 հարց՝ պատասխաններով', false)}
            </h1>
            <div class="text-[15.5px] text-stone-600 mt-2">
              ${renderEsClick('Haz clic en cualquier pregunta en español para traducirla al armenio y pulsa «Ver respuesta» para comprobar.', 'Սեղմիր ցանկացած հարցի վրա՝ հայերեն թարգմանության համար, և սեղմիր «Ver respuesta»՝ ստուգելու համար։', false)}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2.5">
            <button type="button" data-toggle-all-answers="forty-questions-list" class="rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#9A3412] hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Ver todas
            </button>
          </div>
        </div>

        <div class="mt-4">
          <input
            type="search"
            id="questions-search"
            value="${esc(state.searchQuery)}"
            placeholder="Buscar en las 40 preguntas (ej.: perífrasis, metáfora, MDP)..."
            class="w-full rounded-xl border border-orange-200 bg-orange-50/40 px-4 py-3 text-[16px] text-stone-900 placeholder:text-stone-400 focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>

        <div id="forty-questions-list" class="mt-5 divide-y divide-orange-100">
          ${filtered.length === 0 ? `
            <div class="py-10 text-center text-[16px] text-stone-500">No se encontraron resultados para «${esc(state.searchQuery)}».</div>
          ` : filtered.map((item) => `
            <div data-answer-box class="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div class="flex-1 min-w-0">
                <div class="flex items-baseline gap-2.5 text-[17px] font-semibold text-stone-900">
                  <span class="font-mono-code text-sm font-bold text-[#EA580C] w-7 shrink-0">${item.n}.</span>
                  <div class="flex-1">${renderEsClick(item.qEs, item.qHy, false)}</div>
                </div>
                <div class="answer-panel mt-3 sm:ml-9 rounded-xl border border-emerald-300 bg-emerald-50/80 px-4 py-3 text-[16px]">
                  <div class="font-medium text-emerald-950">${renderEsClick(item.aEs, item.aHy, false)}</div>
                </div>
              </div>
              <button type="button" data-answer-toggle class="self-start sm:mt-0.5 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                Ver respuesta
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      ${renderSummarySection()}
    </div>
  `;
}

function renderSummarySection() {
  return `
    <section id="summary-13" class="scroll-mt-24 rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-orange-100">
        <div>
          <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1">Repaso rápido · 20 conceptos clave</div>
          <h2 class="text-2xl sm:text-[28px] font-bold text-stone-950">
            ${renderEsClick(SUMMARY_CARDS.titleEs, SUMMARY_CARDS.titleHy, false)}
          </h2>
        </div>
        <button type="button" data-toggle-all-answers="summary-20-list" class="self-start sm:self-auto rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#9A3412] hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
          Ver todas
        </button>
      </div>

      <div id="summary-20-list" class="mt-4 divide-y divide-orange-100">
        ${SUMMARY_CARDS.items.map((item, idx) => `
          <div data-answer-box class="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3.5">
            <div class="flex-1 min-w-0">
              <div class="text-[16.5px] font-semibold text-stone-900">
                <span class="font-mono-code text-sm font-bold text-[#EA580C] mr-2">${idx + 1}.</span>
                ${renderEsClick(item.qEs, item.qHy, false)}
              </div>
              <div class="answer-panel mt-3 rounded-xl border border-emerald-300 bg-emerald-50/80 px-4 py-3 text-[16px]">
                <div class="font-medium text-emerald-950">${renderEsClick(item.aEs, item.aHy, false)}</div>
              </div>
            </div>
            <button type="button" data-answer-toggle class="self-start rounded-lg border border-orange-300 bg-orange-50 px-3.5 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Ver respuesta
            </button>
          </div>
        `).join('')}
      </div>

      <div class="mt-5 rounded-xl border border-orange-200 bg-orange-50/75 p-4 text-[16px] text-stone-800 leading-relaxed">
        ${renderEsClick(SUMMARY_CARDS.closingTipEs, SUMMARY_CARDS.closingTipHy, false)}
      </div>
    </section>
  `;
}

// =========================================================
// Mock Exams View (Exam 1: 20q / 10 pts · Exam 2: 30q)
// =========================================================
function renderExamsView() {
  const exam = state.activeExam === 'exam-1' ? EXAM_ONE : EXAM_TWO;
  const answers = state.examAnswers[exam.id];
  const isGraded = state.examGraded[exam.id];
  const answeredCount = Object.keys(answers).length;
  const total = exam.questions.length;

  let correctCount = 0;
  if (isGraded) {
    exam.questions.forEach((q) => {
      if (answers[q.n] === q.correct) correctCount++;
    });
  }
  const scoreDisplay = exam.pointsPerQuestion
    ? `${(correctCount * exam.pointsPerQuestion).toFixed(1)} / ${exam.maxPoints} puntos`
    : `${correctCount} / ${total} (${Math.round((correctCount / total) * 100)}%)`;

  return `
    <div class="space-y-6">
      <!-- Segmented Exam Switcher -->
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-200 bg-white p-4 shadow-[0_2px_10px_rgba(234,88,12,0.05)]">
        <div class="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-orange-100/80 p-1.5">
          <button type="button" data-switch-exam="exam-1" class="px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${state.activeExam === 'exam-1' ? 'bg-[#C2410C] text-white shadow-sm' : 'text-[#9A3412] hover:bg-orange-200/70'}">
            Simulacro 1 · 20 preguntas (10 pts)
          </button>
          <button type="button" data-switch-exam="exam-2" class="px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${state.activeExam === 'exam-2' ? 'bg-[#C2410C] text-white shadow-sm' : 'text-[#9A3412] hover:bg-orange-200/70'}">
            Simulacro 2 · 30 preguntas
          </button>
        </div>
        <div class="font-mono-code text-sm font-bold text-[#9A3412]">
          Respondidas: ${answeredCount}/${total}
        </div>
      </div>

      <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
        <div class="pb-5 border-b border-orange-100">
          <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1">1.º ESO · Simulacro interactivo</div>
          <h1 class="text-3xl sm:text-4xl font-bold text-stone-950">
            ${renderEsClick(exam.titleEs, exam.titleHy, false)}
          </h1>
          <div class="text-[16px] text-stone-600 mt-2.5">
            ${renderEsClick(exam.scoringNoteEs, exam.scoringNoteHy, false)}
          </div>
        </div>

        ${isGraded ? `
          <div class="mt-5 rounded-xl border ${correctCount / total >= 0.7 ? 'border-emerald-300 bg-emerald-50/80' : 'border-orange-300 bg-orange-50/80'} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="text-xs font-bold uppercase tracking-wide ${correctCount / total >= 0.7 ? 'text-emerald-800' : 'text-[#9A3412]'}">
                ${renderEsClick('Resultado del examen', 'Քննության արդյունքը', true)}
              </div>
              <div class="font-mono-code text-3xl font-bold text-stone-950 mt-1">${esc(scoreDisplay)}</div>
              <div class="text-[16px] text-stone-700 mt-1">Respuestas correctas: ${correctCount} de ${total}</div>
            </div>
            <button type="button" data-reset-exam="${exam.id}" class="rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#9A3412] hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Reiniciar
            </button>
          </div>
        ` : ''}

        <div class="mt-6 space-y-5">
          ${exam.questions.map((q) => {
            const chosen = answers[q.n];
            const isCorrect = isGraded && chosen === q.correct;
            const isWrong = isGraded && chosen !== undefined && chosen !== q.correct;
            const isUnanswered = isGraded && chosen === undefined;

            return `
              <div data-answer-box class="rounded-xl border ${isCorrect ? 'border-emerald-300 bg-emerald-50/30' : (isWrong || isUnanswered) ? 'border-rose-300 bg-rose-50/25' : 'border-orange-200/90 bg-white'} p-5">
                <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div class="flex items-baseline gap-2.5 text-[17px] font-semibold text-stone-900">
                    <span class="font-mono-code text-sm font-bold text-[#EA580C] shrink-0">${q.n}.</span>
                    <div>${renderEsClick(q.qEs, q.qHy, false)}</div>
                  </div>
                  <div class="flex items-center gap-2.5 shrink-0">
                    ${isGraded ? `
                      <span class="font-mono-code text-xs font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}">
                        ${isCorrect ? '✓ Correcto' : isUnanswered ? '○ Sin responder' : '✕ Incorrecto'}
                      </span>
                    ` : ''}
                    <button type="button" data-answer-toggle class="rounded-lg border border-orange-300 bg-orange-50 px-3.5 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                      ${isGraded ? 'Ocultar respuesta' : 'Ver respuesta'}
                    </button>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  ${q.options.map((opt, idx) => {
                    const selected = chosen === idx;
                    let optClass = 'border-orange-200/80 bg-[#FFFBF7] text-stone-800 hover:border-[#EA580C] hover:bg-orange-50';
                    if (isGraded) {
                      if (idx === q.correct) {
                        optClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (selected && idx !== q.correct) {
                        optClass = 'border-rose-400 bg-rose-50 text-rose-900 line-through';
                      } else {
                        optClass = 'border-stone-200 bg-white text-stone-500';
                      }
                    } else if (selected) {
                      optClass = 'border-[#C2410C] bg-orange-100 text-[#7C2D12] font-bold';
                    }

                    return `
                      <button
                        type="button"
                        data-exam-option="${exam.id}:${q.n}:${idx}"
                        class="text-left rounded-xl border px-4 py-3 text-[15.5px] transition-colors cursor-pointer flex items-center justify-between gap-2 ${optClass}"
                      >
                        <span>${esc(opt)}</span>
                        ${isGraded && idx === q.correct ? '<span class="font-mono-code text-sm font-bold text-emerald-700 shrink-0">✓</span>' : ''}
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="answer-panel ${isGraded ? 'is-open' : ''} mt-4 pt-3.5 border-t border-orange-100 text-[15.5px]">
                  <div class="text-emerald-900 font-bold">
                    Respuesta correcta: ${esc(q.options[q.correct])}
                  </div>
                  <div class="text-stone-800 mt-1.5">${renderEsClick(q.explainEs, q.explainHy, false)}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="mt-7 pt-5 border-t border-orange-200 flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" data-grade-exam="${exam.id}" class="rounded-xl bg-[#C2410C] px-6 py-3 text-sm font-bold text-white hover:bg-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              ${esc(exam.buttonLabel)}
            </button>
            <button type="button" data-reset-exam="${exam.id}" class="rounded-xl border border-orange-300 bg-white px-5 py-3 text-sm font-semibold text-[#9A3412] hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Reiniciar
            </button>
          </div>
          <div class="font-mono-code text-sm font-bold text-stone-700">
            Progreso: ${answeredCount} / ${total}
          </div>
        </div>

        ${exam.closingNoteEs ? `
          <div class="mt-6 rounded-xl border border-orange-200 bg-orange-50/75 p-4 text-[16px] text-stone-800 leading-relaxed">
            ${renderEsClick(exam.closingNoteEs, exam.closingNoteHy, false)}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// =========================================================
// Armenian -> Spanish Interactive Trainer (Հայերեն → Español)
// =========================================================
function getFilteredTrainerCards() {
  const ordered = state.trainerDeckOrder.map((idx) => ({ ...HY_TO_ES_DECK[idx], origIdx: idx }));
  if (state.trainerCategory === 'all') return ordered;
  return ordered.filter((c) => c.cat === state.trainerCategory);
}

function renderTrainerView() {
  const categories = ['all', 'Comunicación', 'Morfología', 'Gramática', 'Semántica y Literatura'];
  const cards = getFilteredTrainerCards();
  const safeIndex = cards.length > 0 ? Math.min(state.trainerIndex, cards.length - 1) : 0;
  const current = cards[safeIndex];
  const isHyToEs = state.trainerDirection === 'hy-es';
  const knownInFilter = cards.filter((c) => state.trainerKnown.has(c.origIdx)).length;

  return `
    <div class="space-y-6">
      <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-orange-100">
          <div>
            <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1">Entrenador · Հայերեն ⇄ Español</div>
            <h1 class="text-3xl sm:text-4xl font-bold text-stone-950">
              ${renderEsClick('De armenio a español', 'Հայերենից իսպաներեն', false)}
            </h1>
            <div class="text-[15.5px] text-stone-600 mt-2">
              ${renderEsClick('Practica los términos, reglas y ejemplos del examen de 1.º ESO. Pulsa «Ver respuesta» para comprobar.', 'Վարժիր 1.º ESO քննության տերմինները, կանոններն ու օրինակները։ Սեղմիր «Ver respuesta»՝ ստուգելու համար։', false)}
            </div>
          </div>
          <div class="inline-flex items-center gap-1 rounded-xl bg-orange-100/80 p-1.5 self-start">
            <button type="button" data-trainer-dir="hy-es" class="px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${isHyToEs ? 'bg-[#C2410C] text-white shadow-sm' : 'text-[#9A3412] hover:bg-orange-200/70'}">
              Հայերեն → Español
            </button>
            <button type="button" data-trainer-dir="es-hy" class="px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${!isHyToEs ? 'bg-[#C2410C] text-white shadow-sm' : 'text-[#9A3412] hover:bg-orange-200/70'}">
              Español → Հայերեն
            </button>
          </div>
        </div>

        <!-- Category Filters -->
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            ${categories.map((cat) => `
              <button type="button" data-trainer-cat="${esc(cat)}" class="px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${state.trainerCategory === cat ? 'bg-[#C2410C] text-white' : 'bg-orange-50 text-[#9A3412] border border-orange-200 hover:bg-orange-100'}">
                ${cat === 'all' ? 'Todas' : esc(cat)}
              </button>
            `).join('')}
          </div>
          <div class="flex items-center gap-4 text-sm text-stone-600 font-mono-code">
            <span>Aprendidas: ${knownInFilter}/${cards.length}</span>
            <button type="button" data-trainer-shuffle class="text-[#C2410C] hover:underline font-sans font-bold cursor-pointer">
              Mezclar
            </button>
          </div>
        </div>

        <!-- Active Flashcard Stage -->
        ${current ? `
          <div class="mt-6 rounded-2xl border border-orange-200 bg-orange-50/55 p-6 sm:p-10 text-center">
            <div class="text-sm font-semibold text-[#9A3412] mb-3 font-mono-code">
              Tarjeta ${safeIndex + 1} de ${cards.length} · ${esc(current.cat)}
            </div>

            <div class="text-2xl sm:text-3xl font-bold text-stone-950 max-w-2xl mx-auto leading-snug">
              ${esc(isHyToEs ? current.hy : current.es)}
            </div>

            ${state.trainerRevealed ? `
              <div class="mt-6 pt-6 border-t border-orange-200 max-w-2xl mx-auto space-y-2">
                <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C]">
                  ${isHyToEs ? 'Español' : 'Հայերեն'}
                </div>
                <div class="text-2xl sm:text-3xl font-bold text-[#9A3412]">
                  ${esc(isHyToEs ? current.es : current.hy)}
                </div>
                ${current.hint ? `<div class="text-[16px] text-stone-600 pt-1">Ejemplo: <span class="font-semibold text-stone-900">${esc(current.hint)}</span></div>` : ''}
              </div>
            ` : `
              <div class="mt-7">
                <button type="button" data-trainer-reveal class="rounded-xl bg-[#C2410C] px-7 py-3 text-base font-bold text-white hover:bg-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                  Ver respuesta
                </button>
              </div>
            `}

            <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button type="button" data-trainer-nav="-1" class="rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                ← Anterior
              </button>
              <button type="button" data-trainer-known="${current.origIdx}" class="rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${state.trainerKnown.has(current.origIdx) ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-orange-300 bg-white text-stone-800 hover:bg-orange-50'}">
                ${state.trainerKnown.has(current.origIdx) ? '✓ Aprendida' : 'Marcar como aprendida'}
              </button>
              <button type="button" data-trainer-nav="1" class="rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                Siguiente →
              </button>
            </div>
          </div>
        ` : ''}
      </div>

      <!-- Full Clickable Bilingual Glossary List -->
      <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
        <div class="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-orange-100">
          <h2 class="text-2xl font-bold text-stone-950">Vocabulario completo (${cards.length})</h2>
          <span class="text-sm text-stone-600">Pulsa «Ver respuesta» o haz clic en el texto en español</span>
        </div>
        <div class="mt-3 divide-y divide-orange-100">
          ${cards.map((c, i) => `
            <div data-answer-box class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex-1 min-w-0">
                <div class="text-xs font-bold text-[#EA580C] font-mono-code mb-1">${i + 1} · ${esc(c.cat)}</div>
                <div class="text-[17px] font-semibold text-stone-900">
                  ${isHyToEs ? esc(c.hy) : renderEsClick(c.es, c.hy, true)}
                </div>
                <div class="answer-panel mt-2.5 rounded-lg border border-orange-200 bg-orange-50/75 px-4 py-2.5 text-[16px]">
                  <span class="font-bold text-[#9A3412]">${esc(isHyToEs ? c.es : c.hy)}</span>
                  ${c.hint ? `<span class="text-stone-600 text-sm ml-2">(${esc(c.hint)})</span>` : ''}
                </div>
              </div>
              <button type="button" data-answer-toggle class="self-start sm:self-center rounded-lg border border-orange-300 bg-orange-50 px-3.5 py-2 text-sm font-semibold text-[#9A3412] hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
                Ver respuesta
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// Main Layout & Sidebar Views
// =========================================================
function getSidebarItems() {
  if (state.activeTab === 'teoria') {
    return CORE_SECTIONS.filter((s) => s.tabGroup === 'teoria').map((s) => ({
      id: s.id,
      label: `${s.num}. ${s.titleEs}`
    }));
  }
  if (state.activeTab === 'palabras') {
    return [
      ...CORE_SECTIONS.filter((s) => s.tabGroup === 'palabras').map((s) => ({
        id: s.id,
        label: `${s.num}. ${s.titleEs}`
      })),
      { id: 'practice-20-words', label: '20 palabras para analizar' }
    ];
  }
  if (state.activeTab === 'profundizacion') {
    const items = ADV_SECTIONS.map((s) => ({
      id: s.id,
      label: `${s.num}. ${s.titleEs}`
    }));
    items.splice(2, 0, {
      id: 'practice-20-words',
      label: '3. Práctica: 20 palabras'
    });
    items.push({
      id: 'summary-13',
      label: '13. Resumen para memorizar'
    });
    return items;
  }
  return [];
}

function renderMainContent() {
  if (state.activeTab === 'teoria') {
    const sections = CORE_SECTIONS.filter((s) => s.tabGroup === 'teoria');
    return `
      <div class="space-y-6">
        <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
          <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1.5">1.º ESO · Curso completo</div>
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
            ${renderEsClick(CORE_INTRO.titleEs, CORE_INTRO.titleHy, false)}
          </h1>
          <div class="mt-4 space-y-3 text-[17px] leading-relaxed text-stone-700">
            ${CORE_INTRO.paragraphs.map((p) => renderEsClick(p.es, p.hy, false)).join('')}
          </div>
        </div>
        ${sections.map(renderSectionCard).join('')}
      </div>
    `;
  }

  if (state.activeTab === 'palabras') {
    const sections = CORE_SECTIONS.filter((s) => s.tabGroup === 'palabras');
    return `
      <div class="space-y-6">
        <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
          <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1.5">PARTE II · LEX · MDP · MDS · MF · MFG · MFN</div>
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
            ${renderEsClick('Formación de palabras y análisis morfológico', 'Բառակազմություն և ձևաբանական վերլուծություն', false)}
          </h1>
          <div class="mt-3 text-[16.5px] text-stone-700 leading-relaxed">
            ${renderEsClick('Teoría completa de morfemas, los 4 tipos de formación de palabras, tabla resumen de 18 palabras y 20 ejercicios interactivos con el botón «Ver respuesta».', 'Ձևույթների ամբողջական տեսություն, բառակազմության 4 տեսակները, 18 բառի ամփոփիչ աղյուսակ և 20 ինտերակտիվ վարժություն՝ «Ver respuesta» կոճակով։', false)}
          </div>
        </div>
        ${sections.map(renderSectionCard).join('')}
        ${renderTwentyWordsSection()}
      </div>
    `;
  }

  if (state.activeTab === 'profundizacion') {
    const beforePractice = ADV_SECTIONS.slice(0, 2);
    const afterPractice = ADV_SECTIONS.slice(2);
    return `
      <div class="space-y-6">
        <div class="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(234,88,12,0.06)]">
          <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] mb-1.5">Curso profundizado · 13 secciones</div>
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
            ${renderEsClick(ADV_INTRO.titleEs, ADV_INTRO.titleHy, false)}
          </h1>
          <div class="mt-4 text-[17px] leading-relaxed text-stone-700">
            ${ADV_INTRO.paragraphs.map((p) => renderEsClick(p.es, p.hy, false)).join('')}
          </div>
        </div>
        ${beforePractice.map(renderSectionCard).join('')}
        ${renderTwentyWordsSection()}
        ${afterPractice.map(renderSectionCard).join('')}
        ${renderSummarySection()}
      </div>
    `;
  }

  if (state.activeTab === 'preguntas') {
    return renderFortyQuestionsView();
  }

  if (state.activeTab === 'examenes') {
    return renderExamsView();
  }

  if (state.activeTab === 'trainer') {
    return renderTrainerView();
  }

  return '';
}

function renderApp() {
  const root = document.getElementById('root');
  if (!root) return;

  const sidebarItems = getSidebarItems();
  const hasSidebar = sidebarItems.length > 0;

  const navLinks = [
    { id: 'teoria', label: 'Teoría' },
    { id: 'palabras', label: 'Palabras' },
    { id: 'profundizacion', label: 'Profundización' },
    { id: 'preguntas', label: '40 Preguntas' },
    { id: 'examenes', label: 'Exámenes' }
  ];

  root.innerHTML = `
    <div class="min-h-screen flex flex-col">
      <!-- Strict 3-Zone Vibrant Orange Top Bar -->
      <header class="sticky top-0 z-30 bg-[#EA580C] text-white border-b border-[#C2410C] shadow-sm">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <!-- Zone 1: Single Brand Wordmark -->
          <a href="#" data-nav="teoria" class="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            Lengua 1.º ESO
          </a>

          <!-- Zone 2: 5 Concise Single-Line Nav Links -->
          <nav class="hidden md:flex items-center gap-6 text-[15px] font-semibold">
            ${navLinks.map((link) => `
              <button
                type="button"
                data-nav="${link.id}"
                class="py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${state.activeTab === link.id ? 'border-white text-white' : 'border-transparent text-orange-100 hover:text-white hover:border-orange-200'}"
              >
                ${esc(link.label)}
              </button>
            `).join('')}
          </nav>

          <!-- Zone 3: 1 Primary Action (+ mobile menu trigger on small screens) -->
          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-nav="trainer"
              class="px-4 py-2 text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${state.activeTab === 'trainer' ? 'bg-white text-[#C2410C] shadow-sm' : 'bg-[#1C1917] text-white hover:bg-[#292524]'}"
            >
              Հայ → ES
            </button>
            <button
              type="button"
              data-mobile-menu
              aria-label="Abrir menú"
              class="md:hidden inline-flex items-center justify-center rounded-lg border border-orange-300/80 bg-[#C2410C] px-3 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              ${state.mobileMenuOpen ? '✕' : 'Menú'}
            </button>
          </div>
        </div>

        ${state.mobileMenuOpen ? `
          <div class="md:hidden border-t border-[#C2410C] bg-[#C2410C] px-4 py-3 flex flex-wrap gap-2">
            ${navLinks.map((link) => `
              <button
                type="button"
                data-nav="${link.id}"
                class="px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${state.activeTab === link.id ? 'bg-white text-[#C2410C]' : 'bg-[#EA580C] text-white'}"
              >
                ${esc(link.label)}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </header>

      <!-- Workspace Study Utility Bar -->
      <div class="border-b border-orange-200 bg-[#FFEDD5]/85">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#7C2D12]">
          <div class="font-medium">
            ${renderEsClick('Haz clic en cualquier texto en español para abrir la traducción al armenio', 'Սեղմիր ցանկացած իսպաներեն տեքստի վրա՝ հայերեն թարգմանությունը բացելու համար', true)}
          </div>
          <button
            type="button"
            data-toggle-all-translations
            class="rounded-lg border border-orange-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#9A3412] hover:bg-orange-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ${state.showAllTranslations ? 'Ocultar traducciones (Հայ)' : 'Ver traducciones (Հայ)'}
          </button>
        </div>
      </div>

      <!-- Main Workspace -->
      <main class="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-7">
        <div class="${hasSidebar ? 'grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-7 items-start' : 'max-w-[980px] mx-auto'}">
          ${hasSidebar ? `
            <aside class="lg:sticky lg:top-24 rounded-2xl border border-orange-200 bg-white p-4 shadow-[0_2px_10px_rgba(234,88,12,0.05)]">
              <div class="text-xs font-bold uppercase tracking-wide text-[#C2410C] px-2.5 pb-2.5 border-b border-orange-100">
                Índice de temas
              </div>
              <nav class="mt-2 space-y-1 max-h-[calc(100vh-11rem)] overflow-y-auto">
                ${sidebarItems.map((item) => `
                  <a href="#${esc(item.id)}" class="block rounded-lg px-2.5 py-2 text-[14.5px] font-medium text-stone-800 hover:bg-orange-50 hover:text-[#C2410C] transition-colors leading-snug">
                    ${esc(item.label)}
                  </a>
                `).join('')}
              </nav>
            </aside>
          ` : ''}

          <div class="min-w-0">
            ${renderMainContent()}
          </div>
        </div>
      </main>

      <!-- Quiet Footer -->
      <footer class="border-t border-orange-200 bg-white mt-12">
        <div class="max-w-[1360px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-sm text-stone-600">
          <span>${renderEsClick('Lengua Castellana – 1.º ESO · Preparación para el examen', 'Իսպաներենի քննության նախապատրաստություն – 7-րդ դասարան', true)}</span>
          <span>Teoría · Morfología · 40 Preguntas · 20 Análisis · 2 Simulacros</span>
        </div>
      </footer>
    </div>
  `;

  document.body.classList.toggle('show-all-translations', state.showAllTranslations);
}

// =========================================================
// Event Delegation (Zero Dead Clicks, Pure JS)
// =========================================================
function toggleEsElement(trigger) {
  const wrap = trigger.closest('.es-click-wrap');
  if (!wrap) return;
  const reveal = wrap.querySelector('.hy-reveal, .hy-inline-reveal');
  if (!reveal) return;

  const currentlyVisible = state.showAllTranslations
    ? !reveal.classList.contains('is-closed')
    : reveal.classList.contains('is-open');

  if (currentlyVisible) {
    reveal.classList.remove('is-open');
    if (state.showAllTranslations) reveal.classList.add('is-closed');
    trigger.setAttribute('aria-expanded', 'false');
  } else {
    reveal.classList.remove('is-closed');
    reveal.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  }
}

function toggleTableRowHy(el) {
  const mainRow = el.closest('tr[data-hy-main-row]');
  if (!mainRow) return;
  const subRow = mainRow.nextElementSibling;
  if (!subRow || !subRow.hasAttribute('data-hy-subrow')) return;

  const triggers = mainRow.querySelectorAll('[data-table-row-toggle]');
  const currentlyVisible = state.showAllTranslations
    ? !subRow.classList.contains('is-closed')
    : subRow.classList.contains('is-open');
  const willOpen = !currentlyVisible;

  subRow.classList.toggle('is-open', willOpen);
  subRow.classList.toggle('is-closed', !willOpen && state.showAllTranslations);
  triggers.forEach((t) => t.setAttribute('aria-expanded', willOpen ? 'true' : 'false'));
}

function handleRootClick(e) {
  const target = e.target;
  if (!(target instanceof Element)) return;

  // 1. Navigation tabs
  const navBtn = target.closest('[data-nav]');
  if (navBtn) {
    e.preventDefault();
    const nextTab = navBtn.getAttribute('data-nav');
    if (nextTab) {
      state.activeTab = nextTab;
      state.mobileMenuOpen = false;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  // 2. Mobile menu toggle
  if (target.closest('[data-mobile-menu]')) {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    renderApp();
    return;
  }

  // 3. Global show/hide all Armenian translations
  if (target.closest('[data-toggle-all-translations]')) {
    state.showAllTranslations = !state.showAllTranslations;
    document.body.classList.toggle('show-all-translations', state.showAllTranslations);
    // Reset per-item overrides cleanly
    document.querySelectorAll('.hy-reveal, .hy-inline-reveal, [data-hy-subrow]').forEach((el) => {
      el.classList.remove('is-closed');
      el.classList.toggle('is-open', state.showAllTranslations);
    });
    document.querySelectorAll('[data-es-toggle], [data-table-row-toggle]').forEach((el) => {
      el.setAttribute('aria-expanded', state.showAllTranslations ? 'true' : 'false');
    });
    const btn = target.closest('[data-toggle-all-translations]');
    btn.textContent = state.showAllTranslations
      ? 'Ocultar traducciones (Հայ)'
      : 'Ver traducciones (Հայ)';
    return;
  }

  // 4. Click on Spanish text -> open Armenian translation
  const esTrigger = target.closest('[data-es-toggle]');
  if (esTrigger) {
    toggleEsElement(esTrigger);
    return;
  }

  // 5. Click on Spanish cell in bilingual table row -> open Armenian subrow
  const tableRowTrigger = target.closest('[data-table-row-toggle]');
  if (tableRowTrigger) {
    toggleTableRowHy(tableRowTrigger);
    return;
  }

  // 6. Individual "Ver respuesta" button
  const ansBtn = target.closest('[data-answer-toggle]');
  if (ansBtn) {
    const container = ansBtn.closest('[data-answer-box]');
    if (container) {
      const panel = container.querySelector('.answer-panel');
      if (panel) {
        const isOpen = panel.classList.toggle('is-open');
        ansBtn.textContent = isOpen ? 'Ocultar respuesta' : 'Ver respuesta';
      }
    }
    return;
  }

  // 7. Toggle all answers in a list ("Ver todas" / "Ocultar todas")
  const allAnsBtn = target.closest('[data-toggle-all-answers]');
  if (allAnsBtn) {
    const targetId = allAnsBtn.getAttribute('data-toggle-all-answers');
    const container = document.getElementById(targetId);
    if (container) {
      const panels = container.querySelectorAll('.answer-panel');
      const anyClosed = Array.from(panels).some((p) => !p.classList.contains('is-open'));
      panels.forEach((p) => p.classList.toggle('is-open', anyClosed));
      container.querySelectorAll('[data-answer-toggle]').forEach((b) => {
        b.textContent = anyClosed ? 'Ocultar respuesta' : 'Ver respuesta';
      });
      allAnsBtn.textContent = anyClosed ? 'Ocultar todas' : 'Ver todas';
    }
    return;
  }

  // 8. Exam switching
  const switchExamBtn = target.closest('[data-switch-exam]');
  if (switchExamBtn) {
    state.activeExam = switchExamBtn.getAttribute('data-switch-exam');
    renderApp();
    return;
  }

  // 9. Exam option selection
  const optBtn = target.closest('[data-exam-option]');
  if (optBtn) {
    const [examId, qNumStr, optIdxStr] = optBtn.getAttribute('data-exam-option').split(':');
    if (!state.examGraded[examId]) {
      state.examAnswers[examId][Number(qNumStr)] = Number(optIdxStr);
      renderApp();
    }
    return;
  }

  // 10. Grade exam
  const gradeBtn = target.closest('[data-grade-exam]');
  if (gradeBtn) {
    const examId = gradeBtn.getAttribute('data-grade-exam');
    state.examGraded[examId] = true;
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // 11. Reset exam
  const resetBtn = target.closest('[data-reset-exam]');
  if (resetBtn) {
    const examId = resetBtn.getAttribute('data-reset-exam');
    state.examAnswers[examId] = {};
    state.examGraded[examId] = false;
    renderApp();
    return;
  }

  // 12. Armenian -> Spanish Trainer controls
  const dirBtn = target.closest('[data-trainer-dir]');
  if (dirBtn) {
    state.trainerDirection = dirBtn.getAttribute('data-trainer-dir');
    state.trainerRevealed = false;
    renderApp();
    return;
  }

  const catBtn = target.closest('[data-trainer-cat]');
  if (catBtn) {
    state.trainerCategory = catBtn.getAttribute('data-trainer-cat');
    state.trainerIndex = 0;
    state.trainerRevealed = false;
    renderApp();
    return;
  }

  if (target.closest('[data-trainer-reveal]')) {
    state.trainerRevealed = true;
    renderApp();
    return;
  }

  const navTrainer = target.closest('[data-trainer-nav]');
  if (navTrainer) {
    const delta = Number(navTrainer.getAttribute('data-trainer-nav'));
    const cards = getFilteredTrainerCards();
    if (cards.length > 0) {
      state.trainerIndex = (state.trainerIndex + delta + cards.length) % cards.length;
      state.trainerRevealed = false;
      renderApp();
    }
    return;
  }

  const knownBtn = target.closest('[data-trainer-known]');
  if (knownBtn) {
    const idx = Number(knownBtn.getAttribute('data-trainer-known'));
    if (state.trainerKnown.has(idx)) {
      state.trainerKnown.delete(idx);
    } else {
      state.trainerKnown.add(idx);
    }
    renderApp();
    return;
  }

  if (target.closest('[data-trainer-shuffle]')) {
    const arr = [...state.trainerDeckOrder];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    state.trainerDeckOrder = arr;
    state.trainerIndex = 0;
    state.trainerRevealed = false;
    renderApp();
    return;
  }
}

function handleRootKeydown(e) {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  if (!(e.target instanceof Element)) return;
  const esTrigger = e.target.closest('[data-es-toggle]');
  if (esTrigger) {
    e.preventDefault();
    toggleEsElement(esTrigger);
    return;
  }
  const tableRowTrigger = e.target.closest('[data-table-row-toggle]');
  if (tableRowTrigger) {
    e.preventDefault();
    toggleTableRowHy(tableRowTrigger);
  }
}

function handleRootInput(e) {
  if (e.target && e.target.id === 'questions-search') {
    state.searchQuery = e.target.value;
    const cursorPos = e.target.selectionStart;
    renderApp();
    const inputEl = document.getElementById('questions-search');
    if (inputEl) {
      inputEl.focus();
      inputEl.setSelectionRange(cursorPos, cursorPos);
    }
  }
}

// =========================================================
// Bootstrap
// =========================================================
function init() {
  const root = document.getElementById('root');
  if (!root) return;
  root.addEventListener('click', handleRootClick);
  root.addEventListener('keydown', handleRootKeydown);
  root.addEventListener('input', handleRootInput);
  renderApp();
}

init();
