export interface GlitchLyricLine {
  text: string;
  startFrame: number;
  endFrame: number;
  x: number;
  y: number;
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
  width: number = 700,
  height: number = 100,
  padding: number = 50
): boolean {
  return !(
    pos1.x + width + padding < pos2.x ||
    pos2.x + width + padding < pos1.x ||
    pos1.y + height + padding < pos2.y ||
    pos2.y + height + padding < pos1.y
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
  usedPositions: Position[],
  maxAttempts: number = 50
): Position {
  const marginX = 100;
  const marginY = 80;
  const maxX = 1920 - 700 - marginX; // Max text width of 700px
  const maxY = 1080 - 100 - marginY; // Max text height of 100px

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const seed = index * 100 + attempt;
    const x = marginX + seededRandom(seed * 2) * (maxX - marginX);
    const y = marginY + seededRandom(seed * 2 + 1) * (maxY - marginY);
    const newPos = { x: Math.floor(x), y: Math.floor(y) };

    // チェック：既存の位置と重ならないか
    let hasOverlap = false;
    for (const usedPos of usedPositions) {
      if (isOverlapping(newPos, usedPos)) {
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

// グリッチエフェクト用の歌詞データ - より短く、攻撃的な表示
const glitchLyrics = [
  // 第1節
  { text: "投げ捨てといた失敗を", startFrame: 0, endFrame: 90 },
  { text: "誰も拾ってくれないって", startFrame: 30, endFrame: 120 },
  { text: "地団太踏んで悔しがるさま", startFrame: 60, endFrame: 150 },
  { text: "愚かが過ぎていっそ愛しい", startFrame: 90, endFrame: 180 },

  // 第2節
  { text: "赤子のように感情を", startFrame: 180, endFrame: 270 },
  { text: "まき散らしてるのにって", startFrame: 210, endFrame: 300 },
  { text: "誰も機嫌を取ってくれない", startFrame: 240, endFrame: 330 },
  { text: "悔しさに歪んだその顔が", startFrame: 270, endFrame: 360 },
  { text: "面白くってし･か･た･ない！", startFrame: 300, endFrame: 420 },

  // 第3節
  { text: "優しいふりをしてあげようか", startFrame: 420, endFrame: 510 },
  { text: "なだめるふりとこまるふり", startFrame: 450, endFrame: 540 },
  { text: "こんな些細な気遣いで", startFrame: 480, endFrame: 570 },
  { text: "じぶんを肯定できるの", startFrame: 510, endFrame: 600 },
  { text: "安上がりだね", startFrame: 540, endFrame: 630 },

  // 第4節
  { text: "微笑みながら突き放したら", startFrame: 630, endFrame: 720 },
  { text: "きみは簡単に騙されるだろう", startFrame: 660, endFrame: 750 },
  { text: "言葉の意味を理解したとき", startFrame: 690, endFrame: 780 },
  { text: "眼に浮かぶ絶望がみたい", startFrame: 720, endFrame: 840 },

  // 第5節
  { text: "謝れないプライドは", startFrame: 840, endFrame: 930 },
  { text: "元々薄くてペラッペラ", startFrame: 870, endFrame: 960 },
  { text: "向こうの景色が透けてるせいで", startFrame: 900, endFrame: 990 },
  { text: "あれこそ自分と思いこんでる", startFrame: 930, endFrame: 1020 },

  // 第6節
  { text: "自慢と虚栄と猜疑心", startFrame: 1020, endFrame: 1110 },
  { text: "似て非なるにも程がある", startFrame: 1050, endFrame: 1140 },
  { text: "自分で自分を引き裂いててさ", startFrame: 1080, endFrame: 1170 },
  { text: "それって楽しい？", startFrame: 1110, endFrame: 1200 },
  { text: "キモチイイ？", startFrame: 1140, endFrame: 1260 },

  // 第7節
  { text: "助けるふりをしてあげようか", startFrame: 1260, endFrame: 1350 },
  { text: "手を差し伸べて抱きしめて", startFrame: 1290, endFrame: 1380 },
  { text: "肩越しに言う「大丈夫」", startFrame: 1320, endFrame: 1410 },
  { text: "歪んだ口元が見えなくていい", startFrame: 1350, endFrame: 1440 },

  // 第8節
  { text: "高笑いして捨ててあげるね", startFrame: 1440, endFrame: 1530 },
  { text: "きみの感謝と崇拝と一緒に", startFrame: 1470, endFrame: 1560 },
  { text: "言葉に意味なんかありはしない", startFrame: 1500, endFrame: 1590 },
  { text: "舌先三寸これ便利だろう？", startFrame: 1530, endFrame: 1650 },

  // 第9節
  { text: "どうして自分がこんな目に", startFrame: 1650, endFrame: 1740 },
  { text: "それは君が何もしなかったからさ", startFrame: 1680, endFrame: 1770 },
  { text: "どうして私が酷い目に", startFrame: 1710, endFrame: 1800 },
  { text: "それは君がお返ししなかったからさ", startFrame: 1740, endFrame: 1830 },

  // 第10節
  { text: "何もしないってのも大罪なのさ", startFrame: 1830, endFrame: 1920 },
  { text: "もらいっぱなしは奪うって意味さ", startFrame: 1860, endFrame: 1950 },
  { text: "チョーダイ、チョーダイ鳥の雛だって", startFrame: 1890, endFrame: 1980 },
  { text: "いずれ独り立ちするんだよ", startFrame: 1920, endFrame: 2010 },

  // 第11節
  { text: "共生できない共有出来ない", startFrame: 2010, endFrame: 2100 },
  { text: "共鳴できない共闘できない", startFrame: 2040, endFrame: 2130 },
  { text: "いっそ共犯だったらまだマシ", startFrame: 2070, endFrame: 2160 },
  { text: "共存不能な不適合者", startFrame: 2100, endFrame: 2220 },

  // 第12節
  { text: "縋り付かれても見捨ててあげるね", startFrame: 2220, endFrame: 2310 },
  { text: "きみが赤っ恥に気付いたときに", startFrame: 2250, endFrame: 2340 },
  { text: "言葉尻が大好きだろう君", startFrame: 2280, endFrame: 2370 },
  { text: "全部まとめて返してあげるよ", startFrame: 2310, endFrame: 2400 },

  // 第13節（クライマックス） - より長く表示
  { text: "あぁ、これで君のお望み通り！", startFrame: 2400, endFrame: 2520 },
  { text: "誰の目からも不幸で薄幸", startFrame: 2430, endFrame: 2550 },
  { text: "喉から手が出るほど欲しかった", startFrame: 2460, endFrame: 2580 },
  { text: "皆から集まる注目をどうぞ", startFrame: 2490, endFrame: 2610 },

  // エンディング - ゆっくりフェードアウト
  { text: "あぁ、なんてお気の毒様！", startFrame: 2610, endFrame: 2760 },
];

// 各歌詞にランダムな位置を割り当て（重ならないように）
export const sampleGlitchLyrics: GlitchLyricLine[] = (() => {
  const result: GlitchLyricLine[] = [];
  const allPositions: Position[] = [];

  for (let i = 0; i < glitchLyrics.length; i++) {
    const lyric = glitchLyrics[i];

    // 時間的に重なっている歌詞のインデックスを取得
    const overlappingIndices = getOverlappingLyricsIndices(i, glitchLyrics);

    // 重なっている歌詞の位置のみを考慮
    const usedPositions = overlappingIndices
      .filter(idx => idx < i) // 既に配置済みのもののみ
      .map(idx => allPositions[idx]);

    // 重ならない位置を生成
    const pos = generateNonOverlappingPosition(i, usedPositions);

    allPositions.push(pos);
    result.push({
      ...lyric,
      x: pos.x,
      y: pos.y,
    });
  }

  return result;
})();
