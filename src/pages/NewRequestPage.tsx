import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryType } from '../types';
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  CloudUpload,
  Info,
  Droplet,
  Settings,
  ShieldCheck,
  Trees,
  MapPin,
  Plus,
  Minus,
  FileImage,
  X
} from 'lucide-react';

export const NewRequestPage: React.FC = () => {
  const { addRequest, setActiveScreen } = useApp();

  const [step, setStep] = useState<number>(1);
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<CategoryType>('Kommunal');
  
  // Custom mock location within Tashkent (Yunusobod area)
  const [markerPos, setMarkerPos] = useState({ x: 50, y: 50 }); // percentages
  const [lat, setLat] = useState<number>(41.3540);
  const [lng, setLng] = useState<number>(69.2845);
  const [address, setAddress] = useState<string>('Yunusobod tumani, 4-mahalla, 14-uy oldi');
  
  // Uploaded files stream state
  const [files, setFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState<boolean>(false);
  const [ticketId, setTicketId] = useState<string>('');

  // Sample Tashkent neighborhoods for dynamic mapping click simulation
  const addressList = [
    'Amir Temur ko\'chasi, 82a-uy, Yunusobod',
    'Shiroq ko\'chasi, 22-uy, 4-mahalla',
    'Chinoz berk ko\'chasi, bolalar maydonchasi ro\'parasi',
    'Bog\'ishamol o\'tish yo\'lagi, 35-xonal',
    'Halqa yo\'li aylanma chorrahasi chekkasi, Uchtepa',
    'Farg\'ona yo\'li shox ko\'chasi, 19a, Lutfiy'
  ];

  // Handle map click location positioning
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 105;
    const y = ((e.clientY - rect.top) / rect.height) * 105;

    // Constrain percentages
    const clampedX = Math.max(10, Math.min(90, x));
    const clampedY = Math.max(10, Math.min(90, y));

    setMarkerPos({ x: clampedX, y: clampedY });

    // Deduce simulated lat/lng coordinates based on location offset
    const simulatedLat = 41.3500 + (clampedY * 0.0001);
    const simulatedLng = 69.2800 + (clampedX * 0.0001);
    setLat(simulatedLat);
    setLng(simulatedLng);

    // Dynamic rotation of mock address from list
    const randomAddress = addressList[Math.floor((clampedX + clampedY) % addressList.length)] || address;
    setAddress(randomAddress);
  };

  // Simulated file picker triggers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles: string[] = [];
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        if (file) {
          newFiles.push(file.name);
        }
      }
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles: string[] = [];
      for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const file = e.dataTransfer.files[i];
        if (file) droppedFiles.push(file.name);
      }
      setFiles(prev => [...prev, ...droppedFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Nav actions
  const nextStep = () => {
    if (step === 1 && !title.trim()) {
      alert('Iltimos, avvalo murojaat sarlavhasini kiriting.');
      return;
    }
    if (step < 3) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = Math.floor(10000 + Math.random() * 90000).toString();
    setTicketId(generatedId);
    
    // Add request context update
    addRequest(title, description, category, lat, lng, address, files);
    
    // Fire success sequence
    setIsSuccessModalOpen(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in fade-in duration-200">
      
      {/* Breadcrumb path */}
      <nav className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-label-md text-slate-450 font-medium text-xs">
        <button onClick={() => setActiveScreen('bosh_sahifa')} className="hover:text-blue-600 dark:hover:text-blue-400">
          Bosh sahifa
        </button>
        <ChevronRight className="w-4 h-4 shrink-0" />
        <button onClick={() => setActiveScreen('fuqaro_paneli')} className="hover:text-blue-600 dark:hover:text-blue-400">
          Murojaatlar
        </button>
        <ChevronRight className="w-4 h-4 shrink-0" />
        <span className="text-blue-600 dark:text-blue-400 font-bold">Yangi murojaat</span>
      </nav>

      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-headline-lg text-3xl font-black text-slate-900 dark:text-white leading-none">
          Yangi murojaat qoldirish
        </h2>
        <p className="font-body-md text-slate-550 dark:text-slate-400">
          Muammoingizni qisqacha bayon qiling va mahalla mutasaddilari uni tezda bartaraf etishda amaliy yordam berishadi.
        </p>
      </div>

      {/* Steps Progress Indicator */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-[3px] bg-slate-200 dark:bg-slate-800 -z-10 -translate-y-1/2"></div>
        
        {/* Dynamic green progress fill */}
        <div
          className="absolute top-1/2 left-0 h-[3px] bg-blue-600 dark:bg-blue-500 -z-10 -translate-y-1/2 transition-all duration-500"
          style={{ width: `${((step - 1) / 2) * 100}%` }}
        ></div>

        {/* Step 1 dot */}
        <div className="flex flex-col items-center gap-2">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-sans text-sm transition-all shadow ${
            step >= 1 ? 'bg-blue-600 text-white shadow-blue-500/20' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
          }`}>
            {step > 1 ? '✓' : '1'}
          </div>
          <span className={`font-label-sm text-xs font-semibold ${step >= 1 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>
            Tavsif
          </span>
        </div>

        {/* Step 2 dot */}
        <div className="flex flex-col items-center gap-2">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-sans text-sm transition-all shadow ${
            step >= 2 ? 'bg-blue-600 text-white shadow-blue-500/20' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
          }`}>
            {step > 2 ? '✓' : '2'}
          </div>
          <span className={`font-label-sm text-xs font-semibold ${step >= 2 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>
            Kategoriya
          </span>
        </div>

        {/* Step 3 dot */}
        <div className="flex flex-col items-center gap-2">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-sans text-sm transition-all shadow ${
            step >= 3 ? 'bg-blue-600 text-white shadow-blue-500/20' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
          }`}>
            3
          </div>
          <span className={`font-label-sm text-xs font-semibold ${step >= 3 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>
            Manzil
          </span>
        </div>
      </div>

      {/* Main Form container */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* STEP 1: Description */}
        {step === 1 && (
          <div className="bg-white/50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="block font-label-md text-slate-900 dark:text-slate-100 font-bold">
                Murojaat sarlavhasi / Mavzusi
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-blue-600/15 focus:border-blue-600 transition-all text-sm p-3 outline-none font-medium dark:text-slate-100"
                placeholder="Qisqacha mazmuni (masalan: Mahalladagi ko'cha chirog'i ishlamayapti)"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-label-md text-slate-900 dark:text-slate-100 font-bold">
                Batafsil tavsif
              </label>
              <textarea
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-blue-600/15 focus:border-blue-600 transition-all text-sm p-3 outline-none font-medium dark:text-slate-100"
                placeholder="Muammo kachondan beri his qilinyapti, uning asoratlari kanday, xaritadagi ko'rinish qanday etc..."
              ></textarea>
            </div>

            {/* Photo Attachment block */}
            <div className="space-y-2">
              <label className="block font-label-md text-slate-900 dark:text-slate-100 font-bold">
                Rasmlar qo'shish (ixtiyoriy)
              </label>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 bg-slate-100/30 dark:bg-slate-955/20 hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group"
              >
                <input
                  type="file"
                  multiple
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                <CloudUpload className="w-12 h-12 text-slate-400 group-hover:text-blue-600 group-hover:scale-105 transition-all" />
                <div className="text-center">
                  <p className="font-label-md text-label-md font-semibold text-slate-850 dark:text-slate-200">
                    Rasmlarni shu yerga yuklang yoki bosing
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium mt-1">
                    PNG, JPG formatlar, maksimal 5MB
                  </p>
                </div>
              </div>

              {/* Uploaded files thumbnails list */}
              {files.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
                  {files.map((fileName, index) => (
                    <div
                      key={index}
                      className="bg-slate-100/75 dark:bg-slate-800/50 border border-slate-200/40 dark:border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs font-mono text-slate-650 dark:text-slate-350"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <FileImage className="w-4 h-4 text-blue-500 shrink-0" />
                        <span className="truncate">{fileName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(index)}
                        className="p-1 rounded-full text-slate-400 hover:text-red-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: Category Selector */}
        {step === 2 && (
          <div className="bg-white/50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-50">
              Muammo qaysi sohaga tegishli ekanligini belgilang
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'Kommunal', title: 'Kommunal xizmatlar', desc: 'Gaz, suv o\'chishi, drenaj, elektr energiyasi va toza suv quvurlari', icon: Droplet },
                { id: 'Yo\'l infratuzilmasi', title: 'Yo\'l infratuzilmasi', desc: 'Svetofor, yo\'lak chiroqlari, asfalt qoplamasi va ta\'mirlash belgilari', icon: Settings },
                { id: 'Xavfsizlik', title: 'Xavfsizlik yo\'lagi', desc: 'Daraxt sinish xavfi, noqonuniy qurilishlar, xavfli burchaklar', icon: ShieldCheck },
                { id: 'Obodonlashtirish', title: 'Obodonlashtirish', desc: 'Zibil xonalar, chiqindilar tarqalishi, yangi ko\'chatlar o\'tqazilishi', icon: Trees }
              ].map(item => {
                const Icon = item.icon;
                const isSelected = category === item.id;
                return (
                  <label
                    key={item.id}
                    className={`relative p-5 border rounded-2xl flex items-center gap-4 cursor-pointer hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600/5 dark:bg-blue-500/10'
                        : 'border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-950/20'
                    }`}
                  >
                    <input
                      type="radio"
                      name="categorySelect"
                      value={item.id}
                      checked={isSelected}
                      onChange={() => setCategory(item.id as CategoryType)}
                      className="sr-only"
                    />
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-50 text-sm">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Interactive Location Selector */}
        {step === 3 && (
          <div className="bg-white/50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-6">
            <div className="space-y-1">
              <h3 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-50">
                Xaritadan aniq joylashuvni belgilang
              </h3>
              <p className="text-xs text-slate-400">Bizning muloqot xonadonimizda muammo asoratini bosish orqali pin o'rnating</p>
            </div>

            {/* Map Simulator */}
            <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 group shadow-inner">
              <div
                className="absolute inset-0 bg-slate-100 dark:bg-slate-950/20"
                onClick={handleMapClick}
              >
                <img
                  alt="Minimal vector-style city planning model of Tashkent"
                  className="w-full h-full object-cover select-none select-none grayscale opacity-60 dark:opacity-40"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeqO92yNaKCTUAvlNQuAyfmvvuvgUX7mMwBr407a0z46NOAyT56j0kZhW4iGELU6_ExWk1TDPabaZZcuSWM8kZsaiKxy8cDsC3wfdcq5fR0Kn3wfj0mGxqrKqSBYpaQWLDH9G1tNC1uN57niwOZCexMC37gBFmlFDaBzLIBpHFwQnekOW1cwCloAAJBtM8OOz1VIaDmnSpy-Cz_u19u1fJZLuME-5JGWpIk0VIEFtW4CSDThrHeyRE62RY9DmZza0PHdCb74HZoAY"
                />

                {/* Simulated Geolocation pointer pin */}
                <div
                  className="absolute animate-bounce"
                  style={{
                    left: `${markerPos.x}%`,
                    top: `${markerPos.y}%`,
                    transform: 'translate(-50%, -100%)'
                  }}
                  onClick={(e) => e.stopPropagation()} // stop loops
                >
                  <div className="flex flex-col items-center">
                    <MapPin className="w-10 h-10 text-blue-600 filter drop-shadow-lg" fill="currentColor" fillOpacity={0.25} />
                    <div className="bg-slate-900/90 text-white px-2.5 py-1 rounded-full text-[10px] font-sans font-bold shadow-lg border border-white/20 whitespace-nowrap mt-1">
                      Belgilangan Nuqta
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Zoom Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-1.5 select-none z-10">
                <button
                  type="button"
                  className="w-9 h-9 bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  <Plus className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                </button>
                <button
                  type="button"
                  className="w-9 h-9 bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  <Minus className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                </button>
              </div>
            </div>

            {/* Selection coordinates card banner */}
            <div className="bg-blue-50 dark:bg-slate-950 p-4 rounded-xl border border-blue-100 dark:border-slate-800 space-y-3">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase block">
                    Belgilangan Koordinatalar va Manzil
                  </span>
                  <p className="font-medium text-slate-700 dark:text-slate-300 text-sm mt-1">
                    {address}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono text-slate-400 dark:text-slate-500 pt-2 border-t dark:border-slate-900">
                <span>Latituda: {lat.toFixed(5)}</span>
                <span>Longituda: {lng.toFixed(5)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Stepper buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200/40 dark:border-slate-800/40">
          <button
            type="button"
            onClick={prevStep}
            className={`px-6 py-3 rounded-xl font-label-md text-label-md font-semibold text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all flex items-center gap-2 ${
              step === 1 ? 'invisible' : ''
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Orqaga</span>
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold rounded-xl text-label-md shadow shadow-blue-500/10 flex items-center gap-2"
            >
              <span>Keyingisi</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="submit"
              className="px-10 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-label-md shadow shadow-emerald-500/10 flex items-center gap-2"
            >
              <span>Yuborish</span>
              <CheckCircle className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>

      {/* SUCCESS MODAL POPUP */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl scale-100 opacity-100 transition-all">
            <div className="w-20 h-20 rounded-full bg-emerald-100/80 dark:bg-emerald-950/60 flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-emerald-600 dark:text-emerald-450" />
            </div>
            <h3 className="font-headline-lg text-2xl font-bold text-slate-900 dark:text-slate-50 leading-none">
              Murojaat qabul qilindi!
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 leading-relaxed">
              Sizning murojaatingiz munozarasiz <span className="font-mono font-bold text-slate-800 dark:text-slate-200">#{ticketId}</span> raqami bilan muvaffaqiyatli ro'yxatga olindi. Vaziyat va javob o'zgarganda sizga ushbu dashboard orqali xabarnoma yuboriladi.
            </p>
            <button
              onClick={() => {
                setIsSuccessModalOpen(false);
                setActiveScreen('fuqaro_paneli'); // redir to dashboard
              }}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl mt-6 transition-all shadow-md shadow-blue-500/10"
            >
              Mening murojaatlarimga o'tish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
