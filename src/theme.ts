import { loadFont as loadBengali } from '@remotion/google-fonts/HindSiliguri';
import { loadFont as loadEnglish } from '@remotion/google-fonts/Montserrat';

export const { fontFamily: BENGALI_FONT } = loadBengali('normal', {
  weights: ['500', '600', '700'],
  subsets: ['bengali', 'latin'],
});

export const { fontFamily: ENGLISH_FONT } = loadEnglish('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

export const COLORS = {
  skyBlue: '#30B0FF',
  azureBlue: '#40B0FF',
  warmGold: '#FFC060',
  brightGold: '#FFD628',
  deepNavy: '#0F172A',
  black: '#000000',
  white: '#FFFFFF',
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 900; // 30.00 seconds

export interface SceneDef {
  id: number;
  startFrame: number;
  endFrame: number;
}

export const SCENES: SceneDef[] = [
  { id: 1, startFrame: 0, endFrame: 74 },      // 0.00s - 2.47s
  { id: 2, startFrame: 74, endFrame: 195 },    // 2.47s - 6.50s
  { id: 3, startFrame: 195, endFrame: 266 },   // 6.50s - 8.85s
  { id: 4, startFrame: 266, endFrame: 326 },   // 8.85s - 10.85s
  { id: 5, startFrame: 326, endFrame: 452 },   // 10.85s - 15.05s
  { id: 6, startFrame: 452, endFrame: 572 },   // 15.05s - 19.07s
  { id: 7, startFrame: 572, endFrame: 728 },   // 19.07s - 24.25s
  { id: 8, startFrame: 728, endFrame: 900 },   // 24.25s - 30.00s
];

export interface CaptionSegment {
  startFrame: number;
  endFrame: number;
  parts: Array<{ text: string; gold?: boolean }>;
}

export const CAPTIONS: CaptionSegment[] = [
  {
    startFrame: 2,
    endFrame: 70,
    parts: [
      { text: 'মালয়েশিয়ায় উচ্চশিক্ষার ' },
      { text: 'স্বপ্ন', gold: true },
      { text: ' দেখছেন?' },
    ],
  },
  {
    startFrame: 80,
    endFrame: 190,
    parts: [
      { text: 'আপনার সামর্থ্য ও পছন্দ অনুযায়ী বেছে নিন ' },
      { text: 'মালয়েশিয়ার বিশ্ববিদ্যালয়', gold: true },
      { text: '।' },
    ],
  },
  {
    startFrame: 202,
    endFrame: 265,
    parts: [
      { text: 'রয়েছে ' },
      { text: 'স্কলারশিপ', gold: true },
      { text: ' ও ' },
      { text: 'কম খরচে পড়াশোনা', gold: true },
      { text: ' এবং' },
    ],
  },
  {
    startFrame: 266,
    endFrame: 320,
    parts: [
      { text: 'ক্রেডিট ট্রান্সফারের', gold: true },
      { text: ' সুযোগ।' },
    ],
  },
  {
    startFrame: 332,
    endFrame: 446,
    parts: [
      { text: 'ভিসা প্রসেসিং থেকে ' },
      { text: 'Job Support', gold: true },
      { text: '—প্রয়োজনীয় গাইডলাইনে পাশে ' },
      { text: 'EDUNEER', gold: true },
      { text: '।' },
    ],
  },
  {
    startFrame: 458,
    endFrame: 568,
    parts: [
      { text: 'প্রযোজ্য নিয়মে ' },
      { text: 'পরিবারসহ মালয়েশিয়ায়', gold: true },
      { text: ' থাকার সম্ভাবনাও জানতে পারবেন।' },
    ],
  },
  {
    startFrame: 578,
    endFrame: 722,
    parts: [
      { text: 'আপনার স্বপ্ন, বাজেট ও যোগ্যতা অনুযায়ী ' },
      { text: 'সঠিক সিদ্ধান্ত', gold: true },
      { text: ' নিতে পাশে ' },
      { text: 'EDUNEER Malaysia', gold: true },
      { text: '।' },
    ],
  },
  {
    startFrame: 734,
    endFrame: 817,
    parts: [
      { text: 'মালয়েশিয়ায় উচ্চশিক্ষার পরিকল্পনা শুরু করুন ' },
      { text: 'আজই', gold: true },
      { text: '।' },
    ],
  },
  {
    startFrame: 819,
    endFrame: 882,
    parts: [
      { text: 'যোগাযোগ করুন ' },
      { text: 'EDUNEER Malaysia', gold: true },
      { text: '-তে।' },
    ],
  },
];
