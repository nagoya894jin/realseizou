import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ContactFloatingButton from '../../components/ContactFloatingButton';
import ContactFormModal from '../../components/ContactFormModal';

export default function CompanyPage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="company" />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img
            src="https://static.readdy.ai/image/d96d53599c4f6f8247d9f55f261a17d8/4c68226c8a8c6682b110bb6486cf86d8.png"
            alt="株式会社富士金属"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0d1f3c]/75"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">COMPANY</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">会社案内</h1>
            <p className="text-base md:text-xl text-white/90">創業1940年、80年以上の歴史と信頼</p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center mb-12 md:mb-24">
            <div className="w-full md:flex-shrink-0 md:w-auto flex justify-center">
              <img
                src="https://static.readdy.ai/image/d96d53599c4f6f8247d9f55f261a17d8/93d2f9fc02f8b3ea781de4569cae5fdd.png"
                alt="本社外観"
                className="w-full max-w-sm md:w-auto md:h-[300px] object-contain rounded-3xl"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-5 md:mb-8">
                80年の<br />
                信頼と実績
              </h2>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-4 md:mb-8">
                株式会社富士金属は、1940年の創業以来、砂型鋳物からダイカスト鋳造へと技術を磨き歩んでまいりました。現在は自動車用部品を中心に、長年培った確かな技術で高品質な鋳造製品を提供しています。
              </p>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                2016年にはトウチュウグループの一員となり、さらなる技術革新と品質向上に取り組んでいます。ISO9001の認証を取得し、品質と環境の両面で高い水準を維持しています。
              </p>
              <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-[#1A4B8C] text-white font-medium rounded-full hover:bg-[#153a6f] transition-all hover:gap-4 cursor-pointer whitespace-nowrap">
                ホームに戻る
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>

          {/* Company Info Grid */}
          <div className="bg-gray-50 rounded-3xl p-6 md:p-12">
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-6 md:mb-8">会社概要</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-4 md:gap-y-6">
              {[
                { label: '社名', value: '株式会社富士金属', span: false },
                { label: '英文社名', value: 'FUJIKINZOKU CO., LTD.', span: false },
                { label: '設立', value: '1952年（創業1940年）', span: false },
                { label: '資本金', value: '2,500万円', span: false },
                { label: '代表取締役', value: '池山 弘樹', span: false },
                { label: '従業員数', value: '91名（2025年3月時点）', span: false },
                { label: '事業内容', value: 'アルミニウムダイカスト鋳造', span: false },
                { label: '所在地', value: '〒490-1144 愛知県海部郡大治町大字西條字松下107番地', span: true },
                { label: '主要取引先', value: '株式会社トウチュウ、アイシン機工株式会社、愛知電機株式会社、名菱テクニカ株式会社', span: true },
                { label: '認証', value: 'ISO9001', span: true },
              ].map((item, i) => (
                <div key={i} className={`flex border-b border-gray-200 pb-3 md:pb-4 ${item.span ? 'md:col-span-2' : ''}`}>
                  <div className="w-28 md:w-40 font-bold text-gray-900 text-sm md:text-base flex-shrink-0">{item.label}</div>
                  <div className="flex-1 text-gray-600 text-sm md:text-base">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-12 md:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">沿革</h2>
            <p className="text-gray-600 text-sm md:text-lg">創業から現在まで、常に進化を続けています。</p>
          </div>

          {/* Mobile timeline - simple list */}
          <div className="block md:hidden space-y-4">
            {[
              { year: '1940', title: '創業', desc: '名古屋市中村区にて創業' },
              { year: '1952', title: '株式会社に改組', desc: '株式会社富士金属として設立' },
              { year: '1963', title: '移転', desc: '現地(大治町)へ移転' },
              { year: '1973', title: '増設', desc: '第二工場を増設' },
              { year: '2003', title: 'ISO9001認証取得', desc: '品質マネジメントシステム構築' },
              { year: '2011', title: '愛知環境賞 金賞受賞', desc: '環境への取り組みが高く評価' },
              { year: '2016', title: 'トウチュウグループ入り', desc: 'グループの一員として新たなスタート' },
              { year: '2024', title: '無酸化炉導入', desc: '省エネ型溶解炉でCO2排出量50%削減' },
            ].map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-16 text-[#1A4B8C] font-black text-lg">{item.year}</div>
                <div className="flex-1 bg-white rounded-xl p-4 border-l-4 border-[#1A4B8C]">
                  <h3 className="text-base font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop timeline - alternating */}
          <div className="hidden md:block relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1A4B8C] via-[#2d5fa3] to-[#4CAF50] -translate-x-1/2"></div>
            <div className="space-y-12">
              {[
                { year: '1940', title: '創業', desc: '名古屋市中村区にて創業', side: 'left' },
                { year: '1952', title: '株式会社に改組', desc: '株式会社富士金属として設立', side: 'right' },
                { year: '1963', title: '移転', desc: '現地(大治町)へ移転', side: 'left' },
                { year: '1973', title: '増設', desc: '第二工場を増設', side: 'right' },
                { year: '2003', title: 'ISO9001認証取得', desc: '品質マネジメントシステム構築', side: 'left' },
                { year: '2011', title: '愛知環境賞 金賞受賞', desc: '環境への取り組みが高く評価', side: 'right' },
                { year: '2016', title: 'トウチュウグループ入り', desc: 'グループの一員として新たなスタート', side: 'left' },
                { year: '2024', title: '無酸化炉導入', desc: '省エネ型溶解炉でCO2排出量50%削減', side: 'right' },
              ].map((item, index) => (
                <div key={index} className={`relative flex items-center ${item.side === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-5/12 ${item.side === 'right' ? 'pl-12' : 'pr-12'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-[#1A4B8C]">
                      <div className="text-[#1A4B8C] font-black text-4xl mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-[#1A4B8C] rounded-full border-4 border-white shadow-md z-10"></div>
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 md:mb-6">認証・受賞歴</h2>
            <p className="text-gray-600 text-sm md:text-lg">品質と環境への取り組みが評価されています。</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#FF6B6B] to-[#ee5a6f] rounded-3xl p-8 md:p-12 text-center text-white hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-6">
                <div className="text-center">
                  <div className="text-white font-black text-xl md:text-2xl">ISO</div>
                  <div className="text-white font-black text-3xl md:text-4xl">9001</div>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">品質マネジメント</h3>
              <p className="text-white/80 text-sm md:text-base">国際規格に基づく品質管理体制</p>
            </div>
            <div className="bg-gradient-to-br from-[#4CAF50] to-[#66bb6a] rounded-3xl p-8 md:p-12 text-center text-white hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 md:mb-6">
                <i className="ri-award-fill text-5xl md:text-7xl text-white"></i>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">愛知環境賞 金賞</h3>
              <p className="text-white/80 text-sm md:text-base">2011年受賞 - 環境への取り組みが高く評価</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tochu Group Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-[#1A4B8C] to-[#2d5fa3]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="text-white">
              <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4 md:mb-6">GROUP COMPANY</div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-black mb-5 md:mb-6 leading-tight">
                わたしたちは<br />
                ㈱トウチュウグループの<br />
                一員です。
              </h2>
              <p className="text-base md:text-xl text-white/90 leading-relaxed mb-6 md:mb-8">
                2016年にトウチュウグループの一員となり、さらなる技術革新と品質向上に取り組んでいます。グループのネットワークを活かし、お客様により良いサービスを提供しています。
              </p>
              <a
                href="https://www.tochu.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-white text-[#1A4B8C] font-bold rounded-full hover:bg-gray-100 transition-all hover:gap-4 cursor-pointer whitespace-nowrap"
              >
                トウチュウグループサイトへ
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-2xl">
              <img
                src="https://static.readdy.ai/image/d96d53599c4f6f8247d9f55f261a17d8/0c7ed772d4d0c60b79086cd1e5f5bf3b.jpeg"
                alt="株式会社トウチュウグループ"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ContactFloatingButton onClick={() => setIsContactModalOpen(true)} />
      <ContactFormModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
