import React from 'react';

const logoArchDisplacementMap = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><defs><linearGradient id="curve" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#808080"/><stop offset="12.5%" stop-color="#80B880"/><stop offset="25%" stop-color="#80DF80"/><stop offset="37.5%" stop-color="#80F780"/><stop offset="50%" stop-color="#80FF80"/><stop offset="62.5%" stop-color="#80F780"/><stop offset="75%" stop-color="#80DF80"/><stop offset="87.5%" stop-color="#80B880"/><stop offset="100%" stop-color="#808080"/></linearGradient><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="white" stop-opacity="0"/><stop offset="45%" stop-color="white" stop-opacity="0"/><stop offset="70%" stop-color="white" stop-opacity="0.5"/><stop offset="100%" stop-color="white" stop-opacity="1"/></linearGradient><mask id="fadeMask"><rect width="100%" height="100%" fill="url(#fade)"/></mask></defs><rect width="100%" height="100%" fill="#808080"/><rect width="100%" height="100%" fill="url(#curve)" mask="url(#fadeMask)"/></svg>',
)}`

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

        <svg aria-hidden="true" className="absolute h-0 w-0">
          <defs>
            <filter
              id="farm-himawari-bottom-arch"
              x="-0.1"
              y="-0.15"
              width="1.2"
              height="1.3"
              filterUnits="objectBoundingBox"
              primitiveUnits="objectBoundingBox"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={logoArchDisplacementMap}
                x="0"
                y="0"
                width="1"
                height="1"
                preserveAspectRatio="none"
                result="archMap"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="archMap"
                scale="0.06"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {/* 3. 右上ロゴ：「FARMひまわり」 */}
        <header
          className="absolute top-[2mm] print:top-[4mm] right-[6mm] z-10"
        >
          <div
            className="flex items-start text-[#C6001D]"
            style={{
              filter:
                'url(#farm-himawari-bottom-arch) drop-shadow(0 2px 6px rgba(0,0,0,0.85))',
            }}
          >
            {Array.from('FARMひまわり').map((character, index) => {
              const isJapanese = index >= 4;
              const fontSize = isJapanese ? 18 : 21;
              const marginRight = isJapanese
                ? index === 4
                  ? '-0.28667em'
                  : index === 7
                    ? '-0.15333em'
                    : '-0.22em'
                : undefined;

              return (
                <span
                  key={index}
                  className={`inline-block leading-none ${
                    !isJapanese
                      ? 'text-[21pt] font-bold tracking-[0.01em]'
                      : 'text-[18pt] font-black tracking-[0.015em]'
                  }`}
                  style={{
                    fontFamily:
                      isJapanese
                        ? "'Noto Sans JP', sans-serif"
                        : "'Oswald', sans-serif",
                    transform: `scaleX(${isJapanese ? 0.78 : 1}) scaleY(${(21 / fontSize).toFixed(3)})`,
                    transformOrigin: isJapanese ? 'left top' : 'center top',
                    marginLeft: index === 4 ? '1px' : undefined,
                    marginRight,
                  }}
                >
                  {character}
                </span>
              );
            })}
          </div>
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