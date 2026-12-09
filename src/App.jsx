import React from 'react';

const logoGlyphs = [
  {
    character: 'F',
    x: 1.78,
    scaleY: 1.113,
    font: "'Oswald', sans-serif",
    fontWeight: 700,
    topOffset: 33.5,
  },
  {
    character: 'A',
    x: 13.21,
    scaleY: 1.079,
    font: "'Oswald', sans-serif",
    fontWeight: 700,
    topOffset: 33.5,
  },
  {
    character: 'R',
    x: 28.82,
    scaleY: 1.042,
    font: "'Oswald', sans-serif",
    fontWeight: 700,
    topOffset: 33.5,
  },
  {
    character: 'M',
    x: 45.88,
    scaleY: 1.014,
    font: "'Oswald', sans-serif",
    fontWeight: 700,
    topOffset: 33.5,
  },
  {
    character: 'ひ',
    x: 66.86,
    scaleY: 1.029,
    font: "'Noto Sans JP', sans-serif",
    fontWeight: 900,
    topOffset: 32.5,
    textLength: 19,
  },
  {
    character: 'ま',
    x: 84.26,
    scaleY: 1.048,
    font: "'Noto Sans JP', sans-serif",
    fontWeight: 900,
    topOffset: 32.5,
    textLength: 19,
  },
  {
    character: 'わ',
    x: 103.33,
    scaleY: 1.086,
    font: "'Noto Sans JP', sans-serif",
    fontWeight: 900,
    topOffset: 32.5,
    textLength: 19,
  },
  {
    character: 'り',
    x: 122.35,
    scaleY: 1.14,
    font: "'Noto Sans JP', sans-serif",
    fontWeight: 900,
    topOffset: 32.5,
    textLength: 19,
  },
];

export default function App() {
  const [isPreparingPrint, setIsPreparingPrint] = React.useState(false);

  const handlePrint = async () => {
    setIsPreparingPrint(true);

    try {
      await document.fonts.ready;
      const images = Array.from(
        document.querySelectorAll('#poster-canvas img'),
      );
      await Promise.all(images.map((image) => image.decode()));
      window.print();
    } catch (error) {
      console.error('PDF印刷の準備に失敗しました。', error);
      window.alert('画像またはフォントを読み込めませんでした。再読み込みしてから、もう一度お試しください。');
    } finally {
      setIsPreparingPrint(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 py-8 flex flex-col items-center justify-center print:p-0 print:bg-white">
      
      {/* 操作バー（PDF印刷時は自動で消えます） */}
      <div className="mb-4 flex items-center gap-4 print:hidden">
        <span className="text-neutral-300 text-sm">
          ※赤い枠は仕上がり目安線です（PDF保存時は自動で消えます）
        </span>
        <button
          onClick={handlePrint}
          disabled={isPreparingPrint}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-neutral-950 font-bold rounded-lg shadow-lg cursor-pointer transition"
        >
          {isPreparingPrint ? '印刷を準備中...' : 'PDFとして保存 / 印刷'}
        </button>
      </div>

      {/* ポスター本体（A4縦：210mm × 297mm） */}
      <div
        id="poster-canvas"
        className="relative w-[210mm] h-[297mm] overflow-hidden bg-neutral-950 shadow-2xl select-none print:shadow-none"
      >
        {/* 1. 背景写真レイヤー */}
        <img
          src="/images/farm-himawari-background.png"
          alt="FARMひまわり ポスター背景"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* 2. 文字を読みやすくするための上下グラデーション */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/30 via-transparent to-black/50" />

        {/* 3. 右上ロゴ：「FARMひまわり」 */}
        <header
          className="absolute top-[2mm] print:top-[4mm] right-[6mm] z-10"
        >
          <svg
            role="img"
            aria-label="FARMひまわり"
            width="143"
            height="52"
            viewBox="0 0 143 52"
            className="block overflow-visible"
            style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.85))' }}
          >
            <g fill="#EB0022" fontSize="21pt">
              {logoGlyphs.map(
                ({
                  character,
                  x,
                  scaleY,
                  font,
                  fontWeight,
                  topOffset,
                  textLength,
                }) => (
                  <g
                    key={character}
                    transform={`translate(${x} 2.45) scale(1 ${scaleY}) translate(0 ${topOffset})`}
                  >
                    <text
                      fontFamily={font}
                      fontWeight={fontWeight}
                      textLength={textLength}
                      lengthAdjust={textLength ? 'spacingAndGlyphs' : undefined}
                    >
                      {character}
                    </text>
                  </g>
                ),
              )}
            </g>
          </svg>
        </header>

        {/* 4. 下部メインキャッチコピー：「農業って、かっこいい」 */}
        <main
          className="absolute bottom-[54mm] inset-x-0 z-10 flex justify-center px-[10mm]"
          style={{
            fontFamily: "'Noto Sans JP', 'Hiragino Kaku Gothic ProN', sans-serif",
          }}
        >
          <h1
            className="text-white text-[48pt] font-medium tracking-[0.03em] leading-none whitespace-nowrap"
            style={{
              filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.9))',
              transform: 'scaleY(1.35)',
            }}
          >
            {Array.from('農業って、かっこいい').map((character, index) => (
              <span
                key={index}
                className="inline-block"
                style={{ transform: 'skewX(-10deg)' }}
              >
                {character}
              </span>
            ))}
          </h1>
        </main>

        {/* 5. 右下QRコードエリア */}
        <aside className="absolute bottom-[11mm] right-[11mm] z-10">
          <div className="w-[23mm] h-[23mm] bg-black/85 p-[1.8mm] border border-white/20 shadow-lg flex items-center justify-center">
            <div className="w-full h-full bg-white p-[1mm] flex items-center justify-center">
              <img
                src="/images/QR_farm_himawari_extracted.png"
                alt="QRコード"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}