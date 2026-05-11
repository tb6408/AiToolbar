// src/toolbar.config.js
import triggerIconSvg    from '../public/icons/ai-toolbar-main-icon.svg?raw';
import spellCheckSvg     from '../public/icons/spell-check.svg?raw';
import grammarImproveSvg from '../public/icons/grammar-improve.svg?raw';
import summarizeSvg      from '../public/icons/summarize.svg?raw';
import reviewTextSvg     from '../public/icons/review-text.svg?raw';
import missSomethingSvg       from '../public/icons/miss-something.svg?raw';
import findInstructionsSvg   from '../public/icons/find-instructions.svg?raw';

function cleanSvg(str, index) {
  return str
    .replace(/<\?xml[^?]*\?>/g, '')
    .replace(/<!DOCTYPE[^>]*>/g, '')
    .replace(/width="[^"]*"/, 'width="100%"')
    .replace(/height="[^"]*"/, 'height="100%"')
    .replace(/id="([^"]*)"/g,    `id="$1-${index}"`)
    .replace(/url\(#([^)]*)\)/g, `url(#$1-${index})`)
    .replace(/href="#([^"]*)"/g, `href="#$1-${index}"`)
    .trim();
}

export const triggerIcon = cleanSvg(triggerIconSvg, 'trigger');

export const toolbarItems = [
  { action: 'spellcheck',     label: 'Spell Check',     svg: cleanSvg(spellCheckSvg,     0) },
  { action: 'grammarimprove', label: 'Improve Grammar', svg: cleanSvg(grammarImproveSvg, 2) },
  { action: 'summarize',      label: 'Summarize',       svg: cleanSvg(summarizeSvg,      3) },
  { action: 'reviewtext',     label: 'Review Text',     svg: cleanSvg(reviewTextSvg,     4) },
  { action: 'misssomething',      label: 'Miss Something',      svg: cleanSvg(missSomethingSvg,      5) },
  { action: 'findinstructions',   label: 'Find Instructions',   svg: cleanSvg(findInstructionsSvg,   6) },
];

export const webhookUrl = 'https://webhook.site/8d91531e-e4aa-4da1-999b-3ffc52123444';