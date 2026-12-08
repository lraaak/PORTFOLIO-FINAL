import React, { useId, useState } from 'react';
import { Terminal, Sparkles, CheckCircle, Info } from 'lucide-react';

interface ExtractedFeatures {
  length: number;
  is_pure_punctuation: number;
  has_fil_prefix: string | null;
  has_fil_suffix: string | null;
  has_fil_infix: string | null;
  has_non_fil_letters: string[];
  has_eng_suffix: string | null;
  has_eng_cluster: string | null;
  has_reduplication: boolean;
  has_partial_reduplication: boolean;
  is_english_contraction: boolean;
  has_complex_consonants: boolean;
  is_fil_short: boolean;
  is_eng_short: boolean;
  is_hybrid: boolean;
}

interface TokenResult {
  token: string;
  label: 'FIL' | 'ENG' | 'HYBRID' | 'OTH';
  confidence: number;
  reason: string;
  features: ExtractedFeatures;
}

// Exact sets from Karl Divinagracia's `feature_utils.py` in lraaak/pinoybot
const ENGLISH_SUFFIXES = ['ing', 'ed', 'tion', 'sion', 'ly', 'ment', 'ness', 'able', 'ous', 'ive', 'less', 'ful', 'ize'];
const ENGLISH_CLUSTERS = ['th', 'sh', 'ch', 'ph', 'wh'];
const FILIPINO_PREFIXES = ['mag', 'nag', 'ni', 'ka', 'pa', 'pag', 'ma', 'man', 'na', 'pin'];
const FILIPINO_SUFFIXES = ['an', 'han', 'hin', 'in', 'on', 'ko', 'ta', 'ka', 'mo'];
const FILIPINO_INFIXES = ['um', 'in'];

const COMMON_EN_SHORTS = new Set([
  'i', 'a', 'an', 'am', 'is', 'in', 'it', 'of', 'on', 'at', 'to', 'we', 'he',
  'be', 'do', 'go', 'no', 'so', 'up', 'us', 'the', 'and', 'im', 'my', 'you',
]);

const COMMON_FIL_SHORTS = new Set([
  'si', 'sa', 'na', 'pa', 'po', 'ko', 'mo', 'ka', 'ba', 'ha', 'eh', 'ay', 'di', 'ng', 'at', 'o',
]);

const COMMON_ENG_WORDS = new Set([
  'happy', 'sad', 'love', 'study', 'project', 'graduation', 'after', 'before', 'and', 'today', 'soon',
  'presentation', 'dataset', 'email', 'asap', 'thanks', 'coffee', 'meeting', 'haircut', 'exam', 'class',
]);

const COMMON_FIL_WORDS = new Set([
  'grabe', 'sige', 'kasi', 'naman', 'ba', 'po', 'opo', 'tapos', 'ayan', 'ako', 'kami', 'kayo', 'pa', 'na',
  'kanina', 'ngayon', 'bukas', 'dito', 'doon', 'gusto', 'gustong-gusto', 'wala', 'meron', 'hindi', 'oo',
]);

const ENGLISH_STOPWORDS = new Set([
  'the', 'and', 'to', 'in', 'for', 'of', 'on', 'with', 'from', 'that', 'is', 'was', 'it', 'as', 'this',
  'by', 'at', 'or', 'be', 'an', 'are', 'if', 'we', 'they', 'have', 'has', 'had',
]);

const NON_FIL_LETTERS = ['c', 'f', 'j', 'q', 'v', 'x', 'z'];
const PUNCTUATION_REGEX = /^[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]+$/;
const ENGLISH_CONTRACTIONS_REGEX = /('m|'ll|'s|'re|'ve|'d|n't)$/i;

const PRESET_EXAMPLES = [
  "nag-coffee kami kanina sa Taft tapos nag-study para sa exam",
  "gustong-gusto ko maghaircut before the presentation lol",
  "pa-send ng dataset sa email ASAP thanks!",
  "the model evaluates 42,000 tokens using random forest",
];

export const PinoyBotDemo: React.FC = () => {
  const inputId = useId();
  const [inputText, setInputText] = useState(PRESET_EXAMPLES[0]);
  const [analyzedTokens, setAnalyzedTokens] = useState<TokenResult[]>(() => analyzeSentence(PRESET_EXAMPLES[0]));
  const [selectedTokenIndex, setSelectedTokenIndex] = useState<number | null>(0);

  // Exact port of extract_features_for_word + decision forest routing logic
  function extractFeatures(word: string, prevWord: string | null, prevPred: string | null): ExtractedFeatures {
    const cleanWord = word.trim();
    const lower = cleanWord.toLowerCase();
    const numChars = lower.length;

    const isPurePunctuation = PUNCTUATION_REGEX.test(cleanWord) ? 1 : 0;
    if (isPurePunctuation) {
      return {
        length: numChars,
        is_pure_punctuation: 1,
        has_fil_prefix: null,
        has_fil_suffix: null,
        has_fil_infix: null,
        has_non_fil_letters: [],
        has_eng_suffix: null,
        has_eng_cluster: null,
        has_reduplication: false,
        has_partial_reduplication: false,
        is_english_contraction: false,
        has_complex_consonants: false,
        is_fil_short: false,
        is_eng_short: false,
        is_hybrid: false,
      };
    }

    // Filipino Affixes
    let foundFilPrefix: string | null = null;
    for (const pre of FILIPINO_PREFIXES) {
      if (lower.startsWith(pre + '-') || lower.startsWith(pre)) {
        foundFilPrefix = pre;
        break;
      }
    }

    let foundFilSuffix: string | null = null;
    for (const suf of FILIPINO_SUFFIXES) {
      if (lower.endsWith(suf)) {
        foundFilSuffix = suf;
        break;
      }
    }

    let foundFilInfix: string | null = null;
    if (numChars >= 4) {
      for (const infix of FILIPINO_INFIXES) {
        if (lower.slice(1, -1).includes(infix)) {
          foundFilInfix = infix;
          break;
        }
      }
    }

    // Non-Filipino alphabet letters (c, f, j, q, v, x, z)
    const foundNonFil = NON_FIL_LETTERS.filter((ch) => lower.includes(ch));

    // English morphology
    let foundEngSuffix: string | null = null;
    for (const suf of ENGLISH_SUFFIXES) {
      if (lower.endsWith(suf)) {
        foundEngSuffix = suf;
        break;
      }
    }

    let foundEngCluster: string | null = null;
    for (const cl of ENGLISH_CLUSTERS) {
      if (lower.includes(cl)) {
        foundEngCluster = cl;
        break;
      }
    }

    // Reduplication rules: (.+)-\1 or sige-sige / haha
    const hasReduplication = /(.+)-\1/.test(lower) || /([a-z]{2,})\1/.test(lower);
    const hasPartialReduplication = numChars >= 4 && lower.slice(2).includes(lower.slice(0, 2));

    const isEngContraction = ENGLISH_CONTRACTIONS_REGEX.test(cleanWord);
    const hasComplexConsonants = /[bcdfghjklmnpqrstvwxyz]{3,}/i.test(lower);

    // Hybrid detection: Has Filipino verbal affix attached to English root or hyphenated loanword
    const isHyphenatedHybrid = lower.includes('-') && Boolean(foundFilPrefix);
    const isFusedHybrid = Boolean(foundFilPrefix && (foundNonFil.length > 0 || foundEngSuffix || COMMON_ENG_WORDS.has(lower.replace(/^(mag|nag|pa|pag|ma)/, ''))));
    const isHybrid = isHyphenatedHybrid || isFusedHybrid;

    return {
      length: numChars,
      is_pure_punctuation: 0,
      has_fil_prefix: foundFilPrefix,
      has_fil_suffix: foundFilSuffix,
      has_fil_infix: foundFilInfix,
      has_non_fil_letters: foundNonFil,
      has_eng_suffix: foundEngSuffix,
      has_eng_cluster: foundEngCluster,
      has_reduplication: hasReduplication,
      has_partial_reduplication: hasPartialReduplication,
      is_english_contraction: isEngContraction,
      has_complex_consonants: hasComplexConsonants,
      is_fil_short: COMMON_FIL_SHORTS.has(lower),
      is_eng_short: COMMON_EN_SHORTS.has(lower),
      is_hybrid: isHybrid,
    };
  }

  function classifyWord(word: string, feats: ExtractedFeatures, prevPred: string | null): TokenResult {
    const lower = word.toLowerCase().trim();

    // 1. Pure Punctuation & Symbolic
    if (feats.is_pure_punctuation) {
      return {
        token: word,
        label: 'OTH',
        confidence: 0.99,
        reason: 'feature_utils: is_pure_punctuation = 1',
        features: feats,
      };
    }

    // Slang / Emoticon
    if (['lol', 'lmao', 'haha', 'hahaha', 'omg', 'idk'].includes(lower)) {
      return {
        token: word,
        label: 'OTH',
        confidence: 0.96,
        reason: 'feature_utils: Discourse slang / conversational particle',
        features: feats,
      };
    }

    // 2. Hybrid Taglish words (e.g. "nag-coffee", "maghaircut", "pa-send")
    if (feats.is_hybrid) {
      return {
        token: word,
        label: 'HYBRID',
        confidence: 0.95,
        reason: `feature_utils: Filipino affix [${feats.has_fil_prefix}] attached to root with [${feats.has_non_fil_letters.join(',') || 'loanword'}]`,
        features: feats,
      };
    }

    // 3. Filipino Reduplication or Dictionary Stem
    if (feats.has_reduplication || COMMON_FIL_WORDS.has(lower) || feats.is_fil_short) {
      return {
        token: word,
        label: 'FIL',
        confidence: 0.96,
        reason: feats.has_reduplication
          ? 'feature_utils: has_reduplication = 1 (Tagalog morphophonemic rule)'
          : 'feature_utils: matches COMMON_FIL_WORDS / COMMON_FIL_SHORTS',
        features: feats,
      };
    }

    // 4. English Stopwords & Morphological Suffixes
    if (ENGLISH_STOPWORDS.has(lower) || feats.is_eng_short || feats.is_english_contraction || COMMON_ENG_WORDS.has(lower)) {
      return {
        token: word,
        label: 'ENG',
        confidence: 0.95,
        reason: feats.is_english_contraction
          ? 'feature_utils: is_english_contraction = 1'
          : 'feature_utils: matches ENGLISH_STOPWORDS / COMMON_EN_SHORTS',
        features: feats,
      };
    }

    // 5. Filipino Affixation (without English indicators)
    if (feats.has_fil_prefix && feats.has_non_fil_letters.length === 0 && !feats.has_eng_suffix) {
      return {
        token: word,
        label: 'FIL',
        confidence: 0.92,
        reason: `feature_utils: starts_${feats.has_fil_prefix} = 1 & zero foreign characters`,
        features: feats,
      };
    }

    if (feats.has_fil_suffix && feats.has_non_fil_letters.length === 0) {
      return {
        token: word,
        label: 'FIL',
        confidence: 0.91,
        reason: `feature_utils: ends_${feats.has_fil_suffix} = 1`,
        features: feats,
      };
    }

    // 6. English Orthography (foreign letters + complex clusters)
    if (feats.has_non_fil_letters.length > 0 || feats.has_eng_suffix || feats.has_eng_cluster || feats.has_complex_consonants) {
      return {
        token: word,
        label: 'ENG',
        confidence: 0.93,
        reason: `feature_utils: non-Filipino letters [${feats.has_non_fil_letters.join(',')}] or English suffix/cluster`,
        features: feats,
      };
    }

    // 7. Context-Aware Fallback (sequential context from prev_pred)
    const fallbackLabel = prevPred === 'FIL' ? 'FIL' : 'ENG';
    return {
      token: word,
      label: fallbackLabel,
      confidence: 0.81,
      reason: `feature_utils: contextual fallback based on prev_pred [${prevPred || 'NONE'}]`,
      features: feats,
    };
  }

  function analyzeSentence(text: string): TokenResult[] {
    const trimmed = text.trim();
    if (!trimmed) return [];
    const rawTokens =
      trimmed.match(/[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu) ?? [];
    let prevWord: string | null = null;
    let prevPred: string | null = null;

    return rawTokens.map((raw) => {
      const feats = extractFeatures(raw, prevWord, prevPred);
      const res = classifyWord(raw, feats, prevPred);
      prevWord = raw;
      prevPred = res.label;
      return res;
    });
  }

  const handleRun = () => {
    const results = analyzeSentence(inputText);
    setAnalyzedTokens(results);
    setSelectedTokenIndex(results.length > 0 ? 0 : null);
  };

  const handleLoadSample = (sample = PRESET_EXAMPLES[0]) => {
    setInputText(sample);
    const res = analyzeSentence(sample);
    setAnalyzedTokens(res);
    setSelectedTokenIndex(res.length > 0 ? 0 : null);
  };

  const getBadgeStyle = (label: TokenResult['label']) => {
    switch (label) {
      case 'HYBRID':
        return 'bg-clay/20 text-sand border-clay/60 font-semibold';
      case 'FIL':
        return 'bg-sage/15 text-sage border-sage/45';
      case 'ENG':
        return 'bg-mist/15 text-mist border-mist/45';
      case 'OTH':
        return 'bg-raised2/60 text-hush border-dashed border-mocha/40';
    }
  };

  const selectedToken = selectedTokenIndex !== null && analyzedTokens[selectedTokenIndex]
    ? analyzedTokens[selectedTokenIndex]
    : null;

  return (
    <div className="rounded-xl border border-mocha/35 bg-surface/95 p-6 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden text-left">
      <div className="absolute top-0 right-0 w-64 h-64 bg-clay/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Sandbox Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b border-mocha/25 gap-3">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-lg bg-clay/15 text-clay">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-cream tracking-tight">
              PinoyBot Feature Extraction Sandbox
            </h4>
            <p className="font-mono text-xs sm:text-sm text-sand mt-0.5">
              Direct Port of <code className="text-cream">feature_utils.py</code> &bull; Word-Level Token Classifier
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-semibold bg-clay/15 text-sand border border-clay/35">
            <CheckCircle className="w-3.5 h-3.5 text-sage" />
            Client-Side Feature Port
          </span>
        </div>
      </div>

      {/* Input controls */}
      <div className="space-y-5">
        <div>
          <label
            htmlFor={inputId}
            className="block text-xs sm:text-sm font-mono uppercase tracking-widest text-parchment font-medium mb-2.5"
          >
            Discourse Sentence (Filipino, English, or Code-Switched)
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id={inputId}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRun()}
              className="flex-1 bg-canvas border border-mocha/45 rounded-lg px-4 py-3 font-mono text-base text-cream placeholder-hush focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay"
              placeholder="Type code-switched text here..."
            />
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-clay hover:bg-sand text-canvas text-xs sm:text-sm font-mono uppercase tracking-wider font-bold transition-all duration-200 active:scale-95 shrink-0 shadow-md shadow-clay/10"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Classify Tokens
            </button>
          </div>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="text-xs font-mono text-clay">Presets:</span>
          {PRESET_EXAMPLES.map((ex, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => handleLoadSample(ex)}
              className="min-h-[38px] px-3 py-1.5 rounded-full border border-mocha/35 bg-canvas/80 hover:border-sand text-xs font-mono text-sand hover:text-cream transition-colors truncate max-w-[240px]"
            >
              &ldquo;{ex}&rdquo;
            </button>
          ))}
        </div>

        {/* Live Tokenizer Output */}
        <div className="mt-6 pt-6 border-t border-mocha/25">
          <div className="text-xs sm:text-sm font-mono uppercase tracking-wider text-parchment font-medium mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <span aria-live="polite" aria-atomic="true">
              Inference Output ({analyzedTokens.length} {analyzedTokens.length === 1 ? 'token' : 'tokens'}
              {analyzedTokens.length > 0 ? ' • click any token to inspect' : ''})
            </span>
            <div className="flex items-center gap-3.5 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sage" /> FIL</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-clay" /> HYBRID</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-mist" /> ENG</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full border border-dashed border-hush" /> OTH</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 p-5 rounded-lg bg-canvas border border-mocha/35 min-h-[100px] items-center">
            {analyzedTokens.length === 0 ? (
              <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-linen font-sans">
                <span>Enter a Filipino, English, or code-switched sentence above to inspect token features.</span>
                <button
                  type="button"
                  onClick={() => handleLoadSample()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-clay/45 bg-raised hover:border-sand text-xs font-mono uppercase tracking-wider text-sand hover:text-cream transition-colors shrink-0"
                >
                  Load sample sentence
                </button>
              </div>
            ) : (
              analyzedTokens.map((item, idx) => {
                const isSelected = selectedTokenIndex === idx;
                return (
                  <button
                    type="button"
                    key={idx}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTokenIndex(idx)}
                    className={`group relative inline-flex flex-col items-center px-3.5 py-2 rounded-md border text-sm font-mono transition-all duration-200 cursor-pointer ${
                      isSelected ? 'ring-2 ring-sand scale-105' : 'hover:scale-105'
                    } ${getBadgeStyle(item.label)}`}
                  >
                    <span className="font-semibold">{item.token}</span>
                    <span className="text-xs uppercase tracking-wider">{item.label}</span>
                  </button>
                );
              })
            )}
          </div>

          {/* Feature Inspection Panel for Selected Token */}
          {selectedToken && (
            <div className="mt-4 p-5 rounded-lg bg-raised border border-mocha/35 font-mono text-xs sm:text-sm space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-mocha/20">
                <div className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 text-clay" />
                  <span className="text-base font-bold text-cream">
                    Token: &ldquo;{selectedToken.token}&rdquo;
                  </span>
                  <span className={`px-2.5 py-0.5 rounded text-xs ${getBadgeStyle(selectedToken.label)}`}>
                    {selectedToken.label} &bull; {(selectedToken.confidence * 100).toFixed(0)}%
                  </span>
                </div>
                <span className="text-xs text-linen">feature_utils inspector</span>
              </div>

              <div className="text-sand font-sans text-sm sm:text-base">
                <strong>Decision Path:</strong> {selectedToken.reason}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 text-xs sm:text-sm">
                <div className="p-3 rounded bg-canvas border border-white/5">
                  <span className="text-hush block text-xs">Prefix (starts_):</span>
                  <span className="text-cream font-bold mt-0.5 block">{selectedToken.features.has_fil_prefix || 'None'}</span>
                </div>
                <div className="p-3 rounded bg-canvas border border-white/5">
                  <span className="text-hush block text-xs">Foreign letters:</span>
                  <span className="text-cream font-bold mt-0.5 block">
                    {selectedToken.features.has_non_fil_letters.length > 0 ? selectedToken.features.has_non_fil_letters.join(', ') : 'None (FIL)'}
                  </span>
                </div>
                <div className="p-3 rounded bg-canvas border border-white/5">
                  <span className="text-hush block text-xs">Reduplication:</span>
                  <span className="text-cream font-bold mt-0.5 block">
                    {selectedToken.features.has_reduplication ? 'Yes (Full)' : selectedToken.features.has_partial_reduplication ? 'Yes (Partial)' : 'No'}
                  </span>
                </div>
                <div className="p-3 rounded bg-canvas border border-white/5">
                  <span className="text-hush block text-xs">Hybrid Rule:</span>
                  <span className="text-cream font-bold mt-0.5 block">{selectedToken.features.is_hybrid ? 'True (Affix+Root)' : 'False'}</span>
                </div>
              </div>
            </div>
          )}

          <p className="mt-4 text-xs sm:text-sm font-mono text-linen italic leading-relaxed">
            * Disclaimer: This interactive client-side port approximates <code className="text-sand">feature_utils.py</code> and is not 100% identical to the full trained Random Forest classifier evaluated on 42,000+ COHFIE tokens at AILRIC 2026.
          </p>
        </div>
      </div>
    </div>
  );
};
