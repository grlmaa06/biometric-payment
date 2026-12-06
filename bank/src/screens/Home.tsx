type HomeProps = {
  userName: string
  balance: number
  facePayEnabled: boolean
  onOpenFacePay: () => void
  onLogout: () => void
}

export default function Home({
  userName,
  balance,
  facePayEnabled,
  onOpenFacePay,
  onLogout,
}: HomeProps) {
  return (
    <div
      className="relative h-full overflow-y-auto pb-[120px] text-white"
      style={{
        background:
          'radial-gradient(circle at 75% 5%, rgba(241,137,176,.35), transparent 30%), linear-gradient(165deg,#3a1f29 0%,#150c10 35%,#050505 70%)',
      }}
    >
      {/* decorative light */}
      <div className="pointer-events-none absolute right-[-110px] top-[80px] h-[2px] w-[430px] rotate-[45deg] bg-pink-200/50 shadow-[0_0_18px_#f9a8d4]" />

      <div className="relative z-10 px-5 pt-[76px]">

        {/* PROFILE */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/40 text-[24px]">
              ♙
            </div>

            <div>
              <div className="text-[13px] text-white/65">
                Оройн мэнд!
              </div>

              <div className="text-[22px] font-semibold">
                {userName.toUpperCase()}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-white/30 bg-white/5 text-[22px]">
              ◉
            </button>

            <button
              onClick={onLogout}
              className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-white/30 bg-white/5 text-[18px]"
              title="Гарах"
            >
              ↪
            </button>
          </div>
        </div>

        {/* ACCOUNT */}

        <div className="mt-5 text-[14px] text-white/75">
          <div>
            ○&nbsp; MN13 000400 0822023315&nbsp;&nbsp;
            <span className="text-white/45">хуучин</span>
          </div>

          <div className="mt-1">
            ●&nbsp; MN520004004003834267
          </div>

          <div className="mt-2 text-[29px] font-semibold text-white">
            {balance.toLocaleString()} MNT
          </div>
        </div>

        {/* BUTTONS */}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button className="rounded-[24px] bg-[#ef83ad] py-4 text-[15px] font-semibold text-[#27171d]">
            Дансны хуулга
          </button>

          <button className="rounded-[24px] border border-white/30 bg-white/5 py-4 text-[15px] font-semibold">
            Данс хайх
          </button>
        </div>

        {/* MAIN CARD */}

        <div className="mt-7 rounded-[30px] bg-[#242424] px-4 pb-5 pt-6">

          <div className="grid grid-cols-4 text-center">
            <div>
              <div className="mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full bg-black/20 text-[#ef83ad]">
                ▣
              </div>
              <div className="mt-3 text-[13px]">
                Данс
              </div>
            </div>

            <div>
              <div className="mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full bg-black/20 text-[#ef83ad]">
                ♧
              </div>
              <div className="mt-3 text-[13px]">
                Зээл
              </div>
            </div>

            <div>
              <div className="mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full bg-black/20 text-[#ef83ad]">
                ▤
              </div>
              <div className="mt-3 text-[13px]">
                Карт
              </div>
            </div>

            <div>
              <div className="mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full bg-black/20 text-[#ef83ad]">
                ♧
              </div>
              <div className="mt-3 text-[13px]">
                Хэрэглээ
              </div>
            </div>
          </div>

          {/* FACE PAY */}

          <button
            onClick={onOpenFacePay}
            className="mt-6 flex w-full items-center gap-4 rounded-[22px] bg-white px-4 py-4 text-left text-black"
          >
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[18px] bg-[#ef83ad] text-[27px]">
              ◉
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[17px] font-bold">
                  Face Pay
                </span>

                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                    facePayEnabled
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {facePayEnabled
                    ? '● Идэвхтэй'
                    : 'Тохируулаагүй'}
                </span>
              </div>

              <div className="mt-1 text-[12px] text-gray-500">
                POS терминал руу хараад PIN кодоор төлнө
              </div>
            </div>

            <div className="text-[26px] text-gray-400">
              ›
            </div>
          </button>

          {/* FRAUD WARNING */}

          <div className="mt-6 rounded-[22px] bg-[#f3f3f3] p-4 text-black">
            <div className="text-center text-[20px] font-black">
              TDB
            </div>

            <div className="mt-2 text-center text-[16px] font-extrabold">
              АНХААР!!! ЦАХИМ ЗАЛИЛАН
            </div>

            <div className="mt-3 rounded-xl bg-white p-3 text-[10px] leading-4 text-gray-700">
              • Хуурамч линк дээр бүү дар.<br />
              • Нэр, нууц үг, PIN кодоо бусдад бүү өг.<br />
              • Сэжигтэй дуудлага, мессежээс болгоомжил.<br />
              • Банк хэзээ ч нууц мэдээллийг утсаар асуухгүй.
            </div>
          </div>

        </div>

        {/* TRANSACTIONS */}

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] text-white/65">
              Сүүлийн гүйлгээ
            </h3>

            <button className="text-[15px] font-semibold text-[#ef83ad]">
              Хуулга ›
            </button>
          </div>

          <div className="mt-4 space-y-5">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/10">
                  ↗
                </div>

                <div>
                  <div className="text-[13px] text-white/50">
                    2026-11-30 02:05:24
                  </div>

                  <div className="mt-1 text-[14px]">
                    Face Pay purchase
                  </div>
                </div>
              </div>

              <div className="text-[15px]">
                -4,700 ₮
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/10">
                  ↗
                </div>

                <div>
                  <div className="text-[13px] text-white/50">
                    2026-10-31 02:41:09
                  </div>

                  <div className="mt-1 text-[14px]">
                    Charge - Capitalise fee
                  </div>
                </div>
              </div>

              <div className="text-[15px]">
                -140 ₮
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}