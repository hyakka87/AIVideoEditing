export interface LyricLine {
  text: string;
  startFrame: number;
  endFrame: number;
  x: number; // X座標（ピクセル）
  y: number; // Y座標（ピクセル）
}

// シンプルなランダム生成関数（seedベース）
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

interface Position {
  x: number;
  y: number;
}

// 2つの矩形が重なっているかチェック
function isOverlapping(
  pos1: Position,
  pos2: Position,
  width1: number,
  height1: number,
  width2: number,
  height2: number,
  padding: number = 30
): boolean {
  return !(
    pos1.x + width1 + padding < pos2.x ||
    pos2.x + width2 + padding < pos1.x ||
    pos1.y + height1 + padding < pos2.y ||
    pos2.y + height2 + padding < pos1.y
  );
}

// 時間的に重なっている歌詞のインデックスを取得
function getOverlappingLyricsIndices(
  currentIndex: number,
  lyrics: Array<{ startFrame: number; endFrame: number }>
): number[] {
  const current = lyrics[currentIndex];
  const overlapping: number[] = [];

  for (let i = 0; i < lyrics.length; i++) {
    if (i === currentIndex) continue;

    const other = lyrics[i];
    // 時間的に重なっているかチェック
    if (
      !(current.endFrame < other.startFrame || other.endFrame < current.startFrame)
    ) {
      overlapping.push(i);
    }
  }

  return overlapping;
}

// 重ならないランダムな位置を生成する関数
function generateNonOverlappingPosition(
  index: number,
  textLength: number,
  usedPositions: Array<{ pos: Position; width: number; height: number }>,
  cellSize: number = 50,
  maxAttempts: number = 50
): Position {
  const lineHeight = textLength * cellSize;
  const lineWidth = cellSize;

  const marginX = 100;
  const marginY = 100;
  const maxX = 1920 - lineWidth - marginX;
  const maxY = 1080 - lineHeight - marginY;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const seed = index * 100 + attempt;
    const x = marginX + seededRandom(seed * 2) * (maxX - marginX);
    const y = marginY + seededRandom(seed * 2 + 1) * (maxY - marginY);
    const newPos = { x: Math.floor(x), y: Math.floor(y) };

    // チェック：既存の位置と重ならないか
    let hasOverlap = false;
    for (const used of usedPositions) {
      if (isOverlapping(newPos, used.pos, lineWidth, lineHeight, used.width, used.height)) {
        hasOverlap = true;
        break;
      }
    }

    if (!hasOverlap) {
      return newPos;
    }
  }

  // 50回試してもダメなら、とりあえず最後の位置を返す
  return {
    x: Math.floor(marginX + seededRandom(index * 200) * (maxX - marginX)),
    y: Math.floor(marginY + seededRandom(index * 200 + 1) * (maxY - marginY)),
  };
}

// サンプル歌詞データ - 各行が異なるタイミングで表示・消滅
// 一行最大20字詰め、ランダムな位置に表示
const lyrics = [
  // 第1節
  { text: "投げ捨てといた失敗を", startFrame: 0, endFrame: 120 },
  { text: "誰も拾ってくれないって", startFrame: 30, endFrame: 150 },
  { text: "地団太踏んで悔しがるさま", startFrame: 60, endFrame: 180 },
  { text: "愚かが過ぎていっそ愛しい", startFrame: 90, endFrame: 210 },

  // 第2節
  { text: "赤子のように感情を", startFrame: 210, endFrame: 330 },
  { text: "まき散らしてるのにって", startFrame: 240, endFrame: 360 },
  { text: "誰も機嫌を取ってくれない", startFrame: 270, endFrame: 390 },
  { text: "悔しさに歪んだその顔が", startFrame: 300, endFrame: 420 },
  { text: "面白くってし･か･た･ない！", startFrame: 330, endFrame: 450 },

  // 第3節
  { text: "優しいふりをしてあげようか", startFrame: 450, endFrame: 570 },
  { text: "なだめるふりとこまるふり", startFrame: 480, endFrame: 600 },
  { text: "こんな些細な気遣いで", startFrame: 510, endFrame: 630 },
  { text: "じぶんを肯定できるの", startFrame: 540, endFrame: 660 },
  { text: "安上がりだね", startFrame: 570, endFrame: 690 },

  // 第4節
  { text: "微笑みながら突き放したら", startFrame: 690, endFrame: 810 },
  { text: "きみは簡単に騙されるだろう", startFrame: 720, endFrame: 840 },
  { text: "言葉の意味を理解したとき", startFrame: 750, endFrame: 870 },
  { text: "眼に浮かぶ絶望がみたい", startFrame: 780, endFrame: 900 },

  // 第5節
  { text: "謝れないプライドは", startFrame: 900, endFrame: 1020 },
  { text: "元々薄くてペラッペラ", startFrame: 930, endFrame: 1050 },
  { text: "向こうの景色が透けてるせいで", startFrame: 960, endFrame: 1080 },
  { text: "あれこそ自分と思いこんでる", startFrame: 990, endFrame: 1110 },

  // 第6節
  { text: "自慢と虚栄と猜疑心", startFrame: 1110, endFrame: 1230 },
  { text: "似て非なるにも程がある", startFrame: 1140, endFrame: 1260 },
  { text: "自分で自分を引き裂いててさ", startFrame: 1170, endFrame: 1290 },
  { text: "それって楽しい？", startFrame: 1200, endFrame: 1320 },
  { text: "キモチイイ？", startFrame: 1230, endFrame: 1350 },

  // 第7節
  { text: "助けるふりをしてあげようか", startFrame: 1350, endFrame: 1470 },
  { text: "手を差し伸べて抱きしめて", startFrame: 1380, endFrame: 1500 },
  { text: "肩越しに言う「大丈夫」", startFrame: 1410, endFrame: 1530 },
  { text: "歪んだ口元が見えなくていい", startFrame: 1440, endFrame: 1560 },

  // 第8節
  { text: "高笑いして捨ててあげるね", startFrame: 1560, endFrame: 1680 },
  { text: "きみの感謝と崇拝と一緒に", startFrame: 1590, endFrame: 1710 },
  { text: "言葉に意味なんかありはしない", startFrame: 1620, endFrame: 1740 },
  { text: "舌先三寸これ便利だろう？", startFrame: 1650, endFrame: 1770 },

  // 第9節
  { text: "どうして自分がこんな目に", startFrame: 1770, endFrame: 1890 },
  { text: "それは君が何もしなかったからさ", startFrame: 1800, endFrame: 1920 },
  { text: "どうして私が酷い目に", startFrame: 1830, endFrame: 1950 },
  { text: "それは君がお返ししなかったからさ", startFrame: 1860, endFrame: 1980 },

  // 第10節
  { text: "何もしないってのも大罪なのさ", startFrame: 1980, endFrame: 2100 },
  { text: "もらいっぱなしは奪うって意味さ", startFrame: 2010, endFrame: 2130 },
  { text: "チョーダイ、チョーダイ鳥の雛だって", startFrame: 2040, endFrame: 2160 },
  { text: "いずれ独り立ちするんだよ", startFrame: 2070, endFrame: 2190 },

  // 第11節
  { text: "共生できない共有出来ない", startFrame: 2190, endFrame: 2310 },
  { text: "共鳴できない共闘できない", startFrame: 2220, endFrame: 2340 },
  { text: "いっそ共犯だったらまだマシ", startFrame: 2250, endFrame: 2370 },
  { text: "共存不能な不適合者", startFrame: 2280, endFrame: 2400 },

  // 第12節
  { text: "縋り付かれても見捨ててあげるね", startFrame: 2400, endFrame: 2520 },
  { text: "きみが赤っ恥に気付いたときに", startFrame: 2430, endFrame: 2550 },
  { text: "言葉尻が大好きだろう君", startFrame: 2460, endFrame: 2580 },
  { text: "全部まとめて返してあげるよ", startFrame: 2490, endFrame: 2610 },

  // 第13節（クライマックス）
  { text: "あぁ、これで君のお望み通り！", startFrame: 2610, endFrame: 2730 },
  { text: "誰の目からも不幸で薄幸", startFrame: 2640, endFrame: 2760 },
  { text: "喉から手が出るほど欲しかった", startFrame: 2670, endFrame: 2790 },
  { text: "皆から集まる注目をどうぞ", startFrame: 2700, endFrame: 2820 },

  // エンディング
  { text: "あぁ、なんてお気の毒様！", startFrame: 2820, endFrame: 3000 },
];

// 各歌詞にランダムな位置を割り当て（重ならないように）
export const sampleLyrics: LyricLine[] = (() => {
  const result: LyricLine[] = [];
  const cellSize = 50;
  const allPositions: Array<{ pos: Position; width: number; height: number }> = [];

  for (let i = 0; i < lyrics.length; i++) {
    const lyric = lyrics[i];
    const lineHeight = lyric.text.length * cellSize;
    const lineWidth = cellSize;

    // 時間的に重なっている歌詞のインデックスを取得
    const overlappingIndices = getOverlappingLyricsIndices(i, lyrics);

    // 重なっている歌詞の位置のみを考慮
    const usedPositions = overlappingIndices
      .filter(idx => idx < i) // 既に配置済みのもののみ
      .map(idx => allPositions[idx]);

    // 重ならない位置を生成
    const pos = generateNonOverlappingPosition(i, lyric.text.length, usedPositions, cellSize);

    allPositions.push({ pos, width: lineWidth, height: lineHeight });
    result.push({
      ...lyric,
      x: pos.x,
      y: pos.y,
    });
  }

  return result;
})();
