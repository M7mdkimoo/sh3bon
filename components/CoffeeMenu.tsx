
import React, { useRef, useState } from 'react';
import { useOnScreen } from '../hooks/useOnScreen';
import WhatsAppIcon from './icons/WhatsAppIcon';

const blends = [
  {
    id: 'sh3bon',
    name: 'شع بن (الأصالة)',
    composition: 'حبشي + برازيلي ريو + هندي بلانتيشن + هندي روبستا',
    description: 'السر في التوازن؛ بن حبشي للرائحة، هندي للقوام، وروبيستا للوش المثالي. خلطة يومية صُممت لتعطيك المذاق الأصيل الذي تعودت عليه.',
    prices: [
      { weight: '125جم', plain: 85, spiced: 100 },
      { weight: '250جم', plain: 165, spiced: 190 },
      { weight: '500جم', plain: 320, spiced: 370 },
    ],
    accent: '#D4AF37', // Unified Gold
    textColor: 'black',
    image: '/images/blends/blend1.png'
  },
  {
    id: 'mazag',
    name: 'مشروع مزاج (التركيز)',
    composition: 'كولومبي + برازيلي + هندوراس',
    description: 'لعشاق النكهات الواضحة والتركيز العالي. كولومبي فاخر مع لمسات الجواتيمالي لتعطيك مذاقاً ناعماً وحموضة متزنة.',
    prices: [
      { weight: '125جم', plain: 95, spiced: 110 },
      { weight: '250جم', plain: 180, spiced: 210 },
      { weight: '500جم', plain: 350, spiced: 400 },
    ],
    accent: '#D4AF37', // Unified Gold
    textColor: 'black',
    image: '/images/blends/blend2.png'
  },
  {
    id: 'wahsh',
    name: 'ليفل الوحش (السيطرة)',
    composition: 'جواتيمالي + برازيلي سانتوس + هندي بلانتيشن + هندي ميسور',
    description: 'القمة في عالم القهوة. بنسب سرية لضمان أعلى جودة وسر الصنعة. طعم حاد، ريحة جبارة، وتأثير لا يضاهى في الصحصحة.',
    prices: [
      { weight: '125جم', plain: 115, spiced: 130 },
      { weight: '250جم', plain: 210, spiced: 240 },
      { weight: '500جم', plain: 400, spiced: 475 },
    ],
    accent: '#D4AF37', // Unified Gold
    textColor: 'black',
    image: '/images/blends/blend3.png'
  },
  {
    id: 'hidden',
    name: 'اللهو الخفي (التميز)',
    composition: 'يمني مطري + كولومبي سوبريمو + إندونيسي سومطرة',
    description: 'الخلطة الأكثر غموضاً وتميزاً. توليفة ساحرة لعشاق الانفراد، نكهة غنية بطابع الكاكاو ونغمات الفواكه المجففة مع قوام مخملي. خلطة تأخذك لعالم آخر من المزاج والسلطنة.',
    prices: [
      { weight: '125جم', plain: 135, spiced: 160 },
      { weight: '250جم', plain: 260, spiced: 300 },
      { weight: '500جم', plain: 500, spiced: 580 },
    ],
    accent: '#D4AF37', // Unified Gold
    textColor: 'black',
    image: '/images/blends/blend4.png'
  }
];

const specialties = [
  {
    id: 'espresso-light',
    name: 'اسبرسو لايت',
    description: 'توليفة اسبرسو خفيفة وناعمة، حموضة خفيفة وحلاوة طبيعية، مثالية للبدء في يومك بكل نشاط ولطف.',
    weight: 'عبوة 250 جرام',
    price: 190,
    image: '/images/espresso_bag.png'
  },
  {
    id: 'espresso-medium',
    name: 'اسبرسو ميديم',
    description: 'توازن مثالي بين القوام الثقيل والنعومة، نكهة كلاسيكية غنية بوش رائع لمحبي الطعم المتزن.',
    weight: 'عبوة 250 جرام',
    price: 225,
    image: '/images/espresso_bag.png'
  },
  {
    id: 'espresso-large',
    name: 'اسبرسو لارج',
    description: 'اسبرسو قوي ذو قوام ممتلئ ونكهة غنية بالشوكولاتة الداكنة، لجرعة تركيز مضاعفة وممتازة.',
    weight: 'عبوة 250 جرام',
    price: 275,
    image: '/images/espresso_bag.png'
  },
  {
    id: 'espresso-strong',
    name: 'اسبرسو سترونج',
    description: 'الأقوى في عائلة الإسبرسو. طعم جبار وقوام فائق الكثافة لعشاق المزاج العالي والطاقة القصوى.',
    weight: 'عبوة 250 جرام',
    price: 375,
    image: '/images/espresso_bag.png'
  },
  {
    id: 'green-slimming',
    name: 'قهوة خضراء للتخسيس',
    description: 'حبات بن خضراء طازجة غير محمصة ومطحونة بعناية، غنية بمضادات الأكسدة وحمض الكلوروجينيك لدعم التخسيس والصحة العامة.',
    weight: 'عبوة 250 جرام',
    price: 240,
    image: '/images/green_coffee_bag.png'
  },
  {
    id: 'arabic-coffee',
    name: 'قهوة عربي',
    description: 'خلطة قهوة عربية أصيلة مع الهيل والزعفران على الأصول، تأخذك في رحلة إلى كرم الضيافة والذوق الرفيع.',
    weight: 'عبوة 250 جرام',
    price: 330,
    image: '/images/arabic_coffee_bag.png'
  }
];

const CoffeeMenu: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref, 0.05);
  const [activeTab, setActiveTab] = useState<'blends' | 'specialties'>('blends');

  const getWhatsAppLink = (productName: string, price?: number, weight?: string) => {
    let message = '';
    if (price && weight) {
      message = `أهلاً بن شع بن، محتاج أطلب أوردر لمنتج: ${productName}\nالوزن: ${weight}\nالسعر: ${price} جنيه\n\nالكمية:\nالعنوان:`;
    } else {
      message = `أهلاً بن شع بن، محتاج أستفيد بخصم الافتتاح وأطلب أوردر لخلطة: ${productName}\n\nالوزن المطلوب:\nالنوع (سادة/محوج):\nالكمية:\nالعنوان:`;
    }
    const text = encodeURIComponent(message);
    return `https://wa.me/message/BD7SGEG2EIPRF1?text=${text}`;
  };

  return (
    <section id="menu" ref={ref} className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-[#D4AF37] font-bold text-lg mb-2">قائمة المذاق الرفيع</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">اختر مزاجك الخاص ☕</h3>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('blends')}
            className={`px-8 py-3 rounded-full font-black text-lg transition-all duration-300 transform active:scale-95 ${
              activeTab === 'blends'
                ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20 scale-105'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            خلطات البن الفاخرة ☕
          </button>
          <button
            onClick={() => setActiveTab('specialties')}
            className={`px-8 py-3 rounded-full font-black text-lg transition-all duration-300 transform active:scale-95 ${
              activeTab === 'specialties'
                ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20 scale-105'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            الإسبرسو والأنواع الخاصة ⚡
          </button>
        </div>

        {activeTab === 'blends' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {blends.map((blend, idx) => (
              <div
                key={blend.id}
                className={`luxury-card rounded-3xl overflow-hidden flex flex-col transition-all duration-1000 ${onScreen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="h-80 relative overflow-hidden bg-black/40 p-4 flex items-center justify-center">
                  <img
                    src={blend.image}
                    alt={blend.name}
                    className="w-full h-full object-contain transition-all duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                  <div
                    className="absolute top-6 right-6 px-4 py-1 rounded-full text-xs font-black shadow-2xl z-10"
                    style={{ backgroundColor: blend.accent, color: blend.textColor }}
                  >
                    {blend.id === 'wahsh' ? 'الأكثر طلباً' : blend.id === 'mazag' ? 'المفضل' : blend.id === 'hidden' ? 'إصدار خاص' : 'الأكثر مبيعاً'}
                  </div>
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  <h4 className="text-2xl font-black mb-1 text-white">{blend.name}</h4>
                  <p className="text-sm text-gray-500 mb-4 italic font-bold">{blend.composition}</p>
                  <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                    {blend.description}
                  </p>

                  {/* Pricing Grid */}
                  <div className="bg-white/5 rounded-xl p-4 mb-6">
                    <div className="grid grid-cols-3 gap-2 mb-2 border-b border-white/10 pb-2 text-xs font-bold text-gray-500">
                      <div>الوزن</div>
                      <div>سادة <span className="text-[#D4AF37] text-[10px] block font-normal">(خصم 10%)</span></div>
                      <div>محوج <span className="text-[#D4AF37] text-[10px] block font-normal">(خصم 10%)</span></div>
                    </div>
                    {blend.prices.map((p) => (
                      <div key={p.weight} className="grid grid-cols-3 gap-2 items-center py-2 border-b border-white/5 last:border-0">
                        <div className="font-bold text-gray-300 text-sm">{p.weight}</div>
                        <div className="font-bold text-white">{p.plain}ج</div>
                        <div className="font-black text-[#D4AF37] text-lg glow-gold">{p.spiced}ج</div>
                      </div>
                    ))}
                  </div>

                  {/* Spiced Guarantee */}
                  <div className="mb-6 bg-[#D4AF37]/5 border border-[#D4AF37]/20 p-3 rounded-lg">
                    <p className="text-gray-300 text-xs leading-relaxed">
                      <span className="text-[#D4AF37] font-bold">💡 ضمان التحويجة:</span> بنستخدم <span className="text-white font-bold">حبهان، جوزة الطيب، زر ورد، وقرنفل</span>. التحويجة عندنا مش مجرد إضافات؛ إحنا بنطحن ونعبي طازج وقت الطلب عشان تضمن الريحة والطعم الفريش.
                    </p>
                  </div>

                  <a
                    href={getWhatsAppLink(blend.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto w-full py-4 rounded-xl flex items-center justify-center gap-2 font-black transition-all hover:scale-[1.02] shadow-xl hover:shadow-[#D4AF37]/20 bg-[#D4AF37] text-black"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    اطلب الآن
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
            {specialties.map((item, idx) => (
              <div
                key={item.id}
                className={`luxury-card rounded-3xl overflow-hidden flex flex-col transition-all duration-1000 ${onScreen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="h-80 relative overflow-hidden bg-black/40 p-4 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain transition-all duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
                    <img
                      src="/images/logo-golden-3d.png"
                      alt="Logo"
                      className="w-20 h-20 object-contain"
                      style={{
                        filter: 'invert(58%) sepia(85%) saturate(368%) hue-rotate(355deg) brightness(88%) contrast(91%) drop-shadow(0 4px 6px rgba(0,0,0,0.9))',
                      }}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  <h4 className="text-2xl font-black mb-1 text-white">{item.name}</h4>
                  <p className="text-sm text-[#D4AF37] mb-4 font-bold">{item.weight}</p>
                  <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                    {item.description}
                  </p>

                  {/* Price Display */}
                  <div className="mt-auto bg-white/5 rounded-xl p-4 mb-6 flex justify-between items-center">
                    <span className="font-bold text-gray-400 text-sm">السعر</span>
                    <span className="font-black text-[#D4AF37] text-2xl glow-gold">{item.price}ج</span>
                  </div>

                  <a
                    href={getWhatsAppLink(item.name, item.price, item.weight)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-black transition-all hover:scale-[1.02] shadow-xl hover:shadow-[#D4AF37]/20 bg-[#D4AF37] text-black"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    اطلب الآن
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="text-center group">
            <img src="https://images.unsplash.com/photo-1541173109020-9c5d8a48e169?q=80&w=1999&auto=format&fit=crop" alt="Arabic Coffee" className="w-32 h-32 object-cover rounded-full border-2 border-[#D4AF37]/50 mb-4 shadow-2xl grayscale group-hover:grayscale-0 transition-all" />
            <p className="text-[#D4AF37] font-bold">أصالة المذاق العربي</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center max-w-xl shadow-2xl">
            <p className="text-gray-300">
              <span className="text-[#D4AF37] font-bold">ملحوظة:</span> الأسعار المذكورة هي أسعار العروض الحالية. الشحن مجاني لأي طلب يتخطى وزنه الـ 1000 جرام.
            </p>
          </div>
          <div className="text-center group">
            <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop" alt="Coffee Beans Roasting" className="w-32 h-32 object-cover rounded-full border-2 border-[#D4AF37]/50 mb-4 shadow-2xl grayscale group-hover:grayscale-0 transition-all" />
            <p className="text-[#D4AF37] font-bold">تحميص احترافي طازج</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoffeeMenu;
