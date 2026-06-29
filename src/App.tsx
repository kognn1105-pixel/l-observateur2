import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Paperclip, ChevronDown, ChevronUp, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Character, GenericDoc, FOLDER_COLORS, worldsData, familiesData, charactersData, intlCharactersData } from './data';

function SafePortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;
  return createPortal(children, document.body);
}

function GenericDocProfile({ doc, sectionTitle }: { doc: GenericDoc, sectionTitle: string }) {
  return (
    <div className="relative w-full py-2 px-0 md:px-4 flex flex-col h-auto">
      <h2 className="font-gowun text-xl sm:text-2xl md:text-3xl font-bold mb-4 pb-2 md:pb-4 border-b border-stone-300">{sectionTitle}: {doc.title}</h2>
      
      <div className="bg-stone-50 border border-stone-200 p-4 md:p-8 shadow-sm mb-4 w-full h-auto">
        <p className="w-full bg-transparent font-gowun text-sm sm:text-base md:text-lg text-stone-800 leading-loose whitespace-pre-wrap break-words">
          {doc.content || "내용이 없습니다."}
        </p>
      </div>
      
      {doc.secret && (
        <div className="mt-4 pt-2">
            <SecretFolder secret={doc.secret} />
        </div>
      )}
    </div>
  );
}

function SecretFolder({ secret }: { secret: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full mt-6 mb-4 relative z-10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-stone-900 text-stone-200 border-2 border-stone-900 p-3 flex items-center justify-between z-10 transition-colors hover:bg-stone-800 rounded-sm outline-none shadow-sm"
      >
        <div className="flex items-center gap-2 font-typewriter text-sm md:text-base tracking-widest font-bold">
          [CLASSIFIED SECRET] 비밀 열람 (스포일러 주의)
        </div>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-[#1c1c1c] border-x-2 border-b-2 border-stone-900 shadow-inner relative"
          >
            <div className="w-full h-1.5 bg-red-800/80"></div>

            <div className="pt-4 pb-6 px-6 md:pt-5 md:pb-8 md:px-8 relative">
              <div className="absolute inset-0 opacity-[0.02] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#fff_2px,#fff_4px)] pointer-events-none"></div>
              
              <div className="font-typewriter text-red-500/10 border-4 border-red-500/10 p-2 md:p-4 text-4xl md:text-6xl absolute bottom-6 right-6 transform -rotate-6 select-none pointer-events-none font-bold mix-blend-screen flex flex-col items-center">
                <span>CLASSIFIED</span>
              </div>
              
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-700/80 pb-2 mb-4 gap-2">
                <span className="font-typewriter text-red-500 text-xs md:text-sm tracking-[0.3em] font-bold uppercase">Decrypted Payload</span>
                <span className="font-mono text-stone-500 text-[10px] md:text-xs">CLEARANCE: OMEGA // EYES ONLY</span>
              </div>

              <p className="relative z-10 whitespace-pre-wrap font-sans font-bold text-[15px] md:text-[18px] text-[#e8e4db] tracking-[0.03em] leading-[2.1]">
                {secret}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const MobileTabs = ({ 
  items, 
  activeId, 
  onSelect 
}: { 
  items: { id: string, name?: string, title?: string, folderColor: string }[], 
  activeId: string, 
  onSelect: (id: string) => void 
}) => {
  return (
    <div className="flex md:hidden flex-row w-full pt-1 px-1 relative z-30 -mb-[1px] overflow-x-auto no-scrollbar items-end">
      {items.map((item) => {
        const isActive = activeId === item.id;
        const colorData = FOLDER_COLORS[(parseInt(item.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
        const label = (item.name || item.title || '').split(' ')[0].substring(0, 4);
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`
              shrink-0 px-3 md:px-4 rounded-t-[12px] border-x border-t border-stone-300 flex items-center justify-center transition-all outline-none mx-[1px]
              ${isActive 
                ? `${colorData.bg} z-30 font-bold text-stone-900 border-b-0 h-10 pb-[1px]` 
                : `${colorData.tab} bg-opacity-80 z-10 hover:z-20 text-stone-600 hover:text-stone-900 hover:bg-opacity-100 h-8 hover:h-9 border-b`}
            `}
          >
            <span className="font-gowun font-bold text-[14px] tracking-wider whitespace-nowrap leading-none pt-1">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

function CharacterProfile({ char }: { char: Character }) {
  const [isImageEnlarged, setIsImageEnlarged] = useState(false);

  return (
    <div className="relative w-full py-2 px-1 md:px-4">
      <div className="flex flex-col gap-10">
        
        {/* Top: Photo & Info Grid */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-stretch">
          
          {/* Left Column */}
          <div className="w-2/3 max-w-[200px] sm:max-w-[240px] md:w-[250px] md:max-w-none shrink-0 md:-ml-4 flex flex-col mt-0 mx-auto md:mx-0">
             {/* Photo */}
             <div className="bg-white p-2 md:p-4 pb-2 md:pb-5 border border-stone-200 shadow-xl transform -rotate-1 relative mb-4">
               <div className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 z-20 opacity-90 scale-75 md:scale-100">
                 <Paperclip size={36} className="text-stone-400 transform -rotate-12" />
               </div>
               <div 
                 className={`w-full aspect-[3/4] bg-stone-100 overflow-hidden border border-stone-200 flex justify-center items-center ${char.photoUrl ? 'cursor-zoom-in' : ''}`}
                 onClick={() => char.photoUrl && setIsImageEnlarged(true)}
               >
                  {char.photoUrl ? (
                     <img src={char.photoUrl} alt="Subject" className="w-full h-full object-cover grayscale-[0.2] contrast-105" />
                  ) : (
                     <p className="font-editorial italic text-[8px] sm:text-[10px] md:text-sm text-stone-400">No Image Attached</p>
                  )}
               </div>
               <p className="text-center mt-2.5 md:mt-4 font-caveat text-[14px] sm:text-[18px] md:text-[30px] font-semibold text-stone-700 leading-tight break-words px-1">{char.photoCaption || char.id}</p>
             </div>
             
             {/* Affiliation / Club - Desktop Only */}
             <div className="hidden md:flex flex-col border-t border-b border-stone-200 pt-2 pb-1 md:pt-3 md:pb-2 mt-auto h-[68px] sm:h-[76px] md:h-[110px]">
                 <span className="tracking-widest text-stone-400 font-sans text-[11px] md:text-sm uppercase font-bold shrink-0 leading-none mb-2 md:mb-4">AFFILIATION</span>
                 <div className="font-handwriting text-[22px] sm:text-[24px] md:text-[30px] leading-[1] md:leading-[1] whitespace-pre-wrap line-clamp-2">{char.affiliation || "-"}</div>
             </div>
          </div>

          {/* Right: Info Box */}
          <div className="flex-1 min-w-0 w-full relative mt-0 flex flex-col">
            {/* Desktop Only Name & Rep */}
            <div className="hidden md:flex flex-col">
              <h2 className="font-gowun text-3xl sm:text-4xl md:text-6xl font-bold text-stone-900 pb-1 mb-1 md:mb-2 tracking-normal leading-none capitalize break-keep">
                {char.name}
              </h2>
              <div className="w-10 md:w-16 h-[2px] bg-[#6b1e1e] mb-2 md:mb-4 shrink-0"></div>
              
              {char.reputation && (
                <div className="mb-2 md:mb-6 font-handwriting text-stone-600 text-[24px] sm:text-[28px] md:text-[40px] leading-tight flex-shrink-0">
                  "{char.reputation}"
                </div>
              )}
            </div>

            {/* Mobile Only Name & Rep */}
            <div className="flex md:hidden flex-col items-center text-center mb-6">
               <h2 className="font-gowun text-3xl sm:text-4xl font-bold text-stone-900 pb-1 mb-1 tracking-normal leading-none capitalize break-keep">
                 {char.name}
               </h2>
               <div className="w-10 sm:w-16 h-[2px] bg-[#6b1e1e] mb-2 sm:mb-4 shrink-0"></div>
               {char.reputation && (
                 <div className="mb-2 font-handwriting text-stone-600 text-[24px] sm:text-[28px] leading-tight flex-shrink-0">
                   "{char.reputation}"
                 </div>
               )}
            </div>

            <div className="flex flex-col gap-0 text-stone-800 flex-1">
              <div className="flex flex-col border-b border-t md:border-t-0 border-stone-200 pt-2 md:pt-3 pb-1 md:pb-2">
                <span className="tracking-widest text-stone-400 font-sans text-[11px] md:text-sm uppercase font-bold leading-none mb-3 md:mb-4">AGE / BIRTHDAY</span>
                <span className="font-handwriting text-[22px] sm:text-[24px] md:text-[30px] leading-none">{char.age || "-"}</span>
              </div>
              <div className="flex md:hidden flex-col border-b border-stone-200 pt-2 md:pt-3 pb-1 md:pb-2">
                <span className="tracking-widest text-stone-400 font-sans text-[11px] md:text-sm uppercase font-bold leading-none mb-3 md:mb-4">AFFILIATION</span>
                <span className="font-handwriting text-[22px] sm:text-[24px] md:text-[30px] leading-[1.2] whitespace-pre-wrap">{char.affiliation || "-"}</span>
              </div>
              <div className="flex flex-col border-b border-stone-200 pt-2 md:pt-3 pb-1 md:pb-2">
                <span className="tracking-widest text-stone-400 font-sans text-[11px] md:text-sm uppercase font-bold leading-none mb-3 md:mb-4">HEIGHT</span>
                <span className="font-handwriting text-[22px] sm:text-[24px] md:text-[30px] leading-none">{char.height || "-"}</span>
              </div>
              <div className="flex flex-col border-b border-stone-200 pt-2 md:pt-3 pb-1 md:pb-2">
                <span className="tracking-widest text-stone-400 font-sans text-[11px] md:text-sm uppercase font-bold leading-none mb-3 md:mb-4">ORIGIN</span>
                <span className="font-handwriting text-[22px] sm:text-[24px] md:text-[30px] leading-none">{char.origin || "-"}</span>
              </div>
              <div className="flex flex-col border-b border-stone-200 md:border-t pt-2 pb-1 md:pt-3 md:pb-2 mt-auto h-auto md:h-[110px]">
                <span className="tracking-widest text-stone-400 font-sans text-[11px] md:text-sm uppercase font-bold leading-none mb-2 md:mb-4 shrink-0">TRAITS</span>
                <span className="font-handwriting text-[22px] sm:text-[24px] md:text-[30px] leading-[1.2] md:leading-[1] break-keep whitespace-pre-wrap">{char.traits || "-"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Quotes and Post-it */}
        <div className="relative mt-4 w-full">
           {/* Reported Quote */}
           <div className="bg-white border border-stone-300 shadow-sm p-5 sm:p-6 md:p-8 pt-6 sm:pt-8 relative w-full mb-4">
               <span className="absolute -top-3 left-6 bg-white px-3 py-1 text-xs md:text-sm font-bold font-sans tracking-widest border border-stone-300 text-stone-500 block shadow-sm uppercase">
                 Reported Quote
               </span>
               <p className="font-handwriting text-stone-800 text-2xl sm:text-3xl md:text-4xl leading-relaxed whitespace-pre-wrap px-2 md:px-4 py-2">
                 "{char.quote}"
               </p>
           </div>
           
           {/* Author Comment (Post-it note overlaid) */}
           {char.authorComment && (
             <div className="w-full flex justify-end md:-mt-10 z-20 relative pointer-events-none">
               <div className="bg-[#fef08a] p-4 md:p-6 shadow-xl transform rotate-2 w-[95%] md:w-[70%] border border-yellow-500 relative pointer-events-auto">
                   <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 md:w-12 h-6 md:h-8 bg-white/50 transform -rotate-3 shadow-sm border border-black/5"></div>
                   <p className="font-handwriting text-stone-900 text-xl sm:text-2xl md:text-[29px] leading-snug whitespace-pre-wrap px-1 sm:px-2 md:px-4 py-1 sm:py-2">
                     {char.authorComment}
                   </p>
               </div>
             </div>
           )}
        </div>

        {/* Bottom Section: Secret Accordion */}
        <div className="w-full mt-0 md:-mt-6 relative z-10">
            {char.secret && <SecretFolder secret={char.secret} />}
        </div>

      </div>

      <SafePortal>
        <AnimatePresence>
          {isImageEnlarged && char.photoUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsImageEnlarged(false)}
              className="fixed inset-0 bg-stone-950/95 backdrop-blur-md z-[9999] flex items-center justify-center p-4 md:p-10 cursor-zoom-out pointer-events-auto"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="relative max-w-5xl max-h-[90vh] flex flex-col items-center justify-center p-4 bg-white shadow-2xl transform -rotate-1"
                onClick={(e) => e.stopPropagation()}
              >
                <img src={char.photoUrl} alt="Subject Enlarged" className="max-w-full max-h-[75vh] object-contain grayscale-[0.2] contrast-105" />
                {char.photoCaption && (
                   <p className="text-center mt-3 font-caveat text-2xl md:text-3xl text-stone-700 font-semibold">{char.photoCaption || char.id}</p>
                )}
                <button 
                  className="absolute -top-4 -right-4 bg-red-800 text-white p-2 rounded-full hover:bg-red-900 transition-colors shadow-lg cursor-pointer"
                  onClick={() => setIsImageEnlarged(false)}
                >
                  <X size={24} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </SafePortal>
    </div>
  );
}

function Cover({ onSelect }: { onSelect: (mode: 'world' | 'families' | 'characters' | 'intlCharacters') => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-transparent overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-[#f4f1eb] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="w-full max-w-5xl relative z-10 flex h-[92vh] mx-auto px-2 sm:px-4 md:px-8"
      >
        <div className="w-12 md:w-16 shrink-0 pointer-events-none hidden md:block"></div>

        <div className="flex-1 bg-[#FDFBF7] border border-stone-300 rounded-lg md:rounded-l-[12px] md:rounded-r-md md:rounded-br-md shadow-[5px_20px_50px_rgba(0,0,0,0.1)] relative z-20 overflow-y-auto overflow-x-hidden flex flex-col justify-center items-center transition-colors duration-500">
          <div className="w-full px-4 md:px-16 flex flex-col items-center relative z-40 py-8 md:py-0">
            <div className="border border-stone-400 text-stone-500 px-6 md:px-12 py-2 md:py-4 mb-4 md:mb-8 tracking-widest text-[10px] md:text-sm uppercase bg-[#FDFBF7]">
              Archives de L'Académie
            </div>

            <h1 
              className="font-editorial text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-stone-900 border-y sm:border-y-2 border-stone-300 py-8 md:py-12 mb-8 md:mb-12 w-full text-center uppercase tracking-[0.2em] md:tracking-[0.25em] drop-shadow-sm font-medium"
            >
              L'Observateur
            </h1>
            
            <div className="border border-[#6b1e1e] md:border-2 text-[#6b1e1e] p-1.5 md:p-2 mb-8 md:mb-12 transform -rotate-3 opacity-90 mix-blend-multiply flex flex-col items-center">
               <div className="border border-[#6b1e1e] md:border-2 px-10 md:px-16 py-4 md:py-6 flex flex-col items-center">
                 <h2 className="font-sans font-bold text-lg md:text-2xl lg:text-3xl tracking-[0.4em] uppercase">Confidential</h2>
                 <span className="font-editorial italic text-[10px] md:text-sm lg:text-base mt-2 tracking-[0.2em]">Authorized Eyes Only</span>
               </div>
            </div>

            <div className="flex flex-col gap-3 md:gap-4 w-full max-w-[280px] md:max-w-[400px] mb-8 md:mb-12">
              <motion.button
                onClick={() => onSelect('world')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex justify-between items-center font-typewriter text-stone-700 hover:bg-[#6b1e1e] hover:text-[#FDFBF7] border border-stone-400 hover:border-[#6b1e1e] px-6 md:px-8 py-3 md:py-4 text-[13px] md:text-lg lg:text-xl tracking-widest transition-all duration-300 outline-none bg-white shadow-sm group"
              >
                <span className="font-gowun font-bold">세계관 배경</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-sans">&rarr;</span>
              </motion.button>
              <motion.button
                onClick={() => onSelect('families')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex justify-between items-center font-typewriter text-stone-700 hover:bg-[#6b1e1e] hover:text-[#FDFBF7] border border-stone-400 hover:border-[#6b1e1e] px-6 md:px-8 py-3 md:py-4 text-[13px] md:text-lg lg:text-xl tracking-widest transition-all duration-300 outline-none bg-white shadow-sm group"
              >
                <span className="font-gowun font-bold">주요 재벌가</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-sans">&rarr;</span>
              </motion.button>
            </div>

            <div className="flex flex-col md:flex-row gap-3 w-full max-w-[280px] md:max-w-[460px]">
              <motion.button
                onClick={() => onSelect('characters')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex justify-between items-center font-typewriter text-stone-700 hover:bg-[#6b1e1e] hover:text-[#FDFBF7] border border-stone-400 hover:border-[#6b1e1e] px-4 md:px-5 py-3 md:py-4 text-[13px] md:text-base lg:text-lg tracking-widest transition-all duration-300 outline-none bg-white shadow-sm group"
              >
                <span className="font-gowun font-bold">재학생 파일</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-sans">&rarr;</span>
              </motion.button>
              <motion.button
                onClick={() => onSelect('intlCharacters')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex justify-between items-center font-typewriter text-stone-700 hover:bg-[#6b1e1e] hover:text-[#FDFBF7] border border-stone-400 hover:border-[#6b1e1e] px-4 md:px-5 py-3 md:py-4 text-[13px] md:text-base lg:text-lg tracking-widest transition-all duration-300 outline-none bg-white shadow-sm group"
              >
                <span className="font-gowun font-bold">유학생 파일</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-sans">&rarr;</span>
              </motion.button>
            </div>
          </div>
        </div>

        <div className="hidden md:flex flex-col gap-[4px] w-12 md:w-16 pt-8 relative z-10 -ml-[1px]">
          <div className="w-12 md:w-16 h-24 md:h-32 bg-[#FDFBF7] rounded-r-[12px] border border-stone-300 border-l-0 relative"></div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [activeSectionState, setActiveSectionState] = useState<'cover' | 'world' | 'families' | 'characters' | 'intlCharacters'>('cover');
  const [activeTabId, setActiveTabId] = useState<string>(charactersData[0]?.id || '');
  const [activeIntlTabId, setActiveIntlTabId] = useState<string>(intlCharactersData[0]?.id || '');
  const [activeWorldId, setActiveWorldId] = useState<string>(worldsData[0]?.id || '');
  const [activeFamilyId, setActiveFamilyId] = useState<string>(familiesData[0]?.id || '');

  const activeSection = activeSectionState;
  
  const setActiveSection = (section: 'cover' | 'world' | 'families' | 'characters' | 'intlCharacters') => {
    setActiveSectionState(section);
    if (section === 'cover') {
      window.history.pushState({ section: 'cover' }, '', '/');
    } else {
      window.history.pushState({ section }, '', `?section=${section}`);
    }
  };

  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (e.state && e.state.section) {
        setActiveSectionState(e.state.section);
      } else {
        setActiveSectionState('cover');
      }
    };
    
    window.history.replaceState({ section: activeSectionState }, '', window.location.search || '/');
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeChar = charactersData.find(c => c.id === activeTabId) || charactersData[0];
  const activeIntlChar = intlCharactersData.find(c => c.id === activeIntlTabId) || intlCharactersData[0];
  const activeWorld = worldsData.find(w => w.id === activeWorldId) || worldsData[0];
  const activeFamily = familiesData.find(f => f.id === activeFamilyId) || familiesData[0];

  let currentActiveColorCode = FOLDER_COLORS[0];
  if (activeSection === 'characters' && activeChar) {
    currentActiveColorCode = FOLDER_COLORS[(parseInt(activeChar.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
  } else if (activeSection === 'intlCharacters' && activeIntlChar) {
    currentActiveColorCode = FOLDER_COLORS[(parseInt(activeIntlChar.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
  } else if (activeSection === 'world' && activeWorld) {
    currentActiveColorCode = FOLDER_COLORS[(parseInt(activeWorld.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
  } else if (activeSection === 'families' && activeFamily) {
    currentActiveColorCode = FOLDER_COLORS[(parseInt(activeFamily.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-transparent">
      <AnimatePresence mode="wait">
        {activeSection === 'cover' ? (
          <Cover key="cover" onSelect={setActiveSection} />
        ) : (
          <motion.div
            key="interface"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col min-h-screen container mx-auto pt-4 md:pt-10 pb-6 px-2"
          >
            <header className="relative z-20 shrink-0 mb-2 md:mb-6 w-full max-w-5xl mx-auto text-stone-800">
               <div className="flex flex-col items-center justify-center gap-2 md:hidden pt-2 pb-2">
                 <h1 className="font-editorial text-2xl font-bold tracking-tight uppercase text-center pointer-events-auto z-50 px-2">
                    L'Observateur
                 </h1>
                 <button 
                   onClick={() => setActiveSection('cover')}
                   className="text-[10px] font-bold tracking-widest text-stone-400 hover:text-stone-900 transition-colors uppercase flex items-center gap-1 z-30 pointer-events-auto relative mt-1"
                 >
                   &larr; Back to Cover
                 </button>
               </div>

               <div className="hidden md:flex items-center justify-center w-full px-4 md:px-12 h-16 relative">
                 <button 
                   onClick={() => setActiveSection('cover')}
                   className="text-xs font-bold tracking-widest text-stone-400 hover:text-stone-900 transition-colors uppercase flex items-center gap-1 z-30 pointer-events-auto absolute left-4 md:left-12 top-1/2 -translate-y-1/2"
                 >
                   &larr; Back to Cover
                 </button>

                 <h1 className="font-editorial text-3xl font-bold tracking-tight uppercase text-center pointer-events-auto z-50 px-4 py-2">
                    L'Observateur
                 </h1>

                 <div className="font-sans text-xs tracking-[0.2em] uppercase font-bold text-stone-500 absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-30">
                   RECORDS BUREAU
                 </div>
               </div>
            </header>

            <main className="w-full max-w-5xl h-[92vh] mx-auto relative z-10 flex flex-col md:flex-row px-0 sm:px-4 md:px-8 transition-all duration-700">
               <div className="w-12 md:w-16 shrink-0 pointer-events-none hidden md:block"></div>

               {activeSection === 'characters' && charactersData.length > 0 && (
                 <MobileTabs items={charactersData} activeId={activeTabId} onSelect={setActiveTabId} />
               )}
               {activeSection === 'intlCharacters' && intlCharactersData.length > 0 && (
                 <MobileTabs items={intlCharactersData} activeId={activeIntlTabId} onSelect={setActiveIntlTabId} />
               )}
               {activeSection === 'world' && worldsData.length > 0 && (
                 <MobileTabs items={worldsData} activeId={activeWorldId} onSelect={setActiveWorldId} />
               )}
               {activeSection === 'families' && familiesData.length > 0 && (
                 <MobileTabs items={familiesData} activeId={activeFamilyId} onSelect={setActiveFamilyId} />
               )}

               <div className={`flex-1 ${currentActiveColorCode?.bg || 'bg-[#FAFAFA]'} border border-stone-300 rounded-b-lg rounded-tr-lg md:rounded-tr-none md:rounded-l-md sm:md:rounded-l-[12px] md:rounded-br-lg shadow-[5px_20px_50px_rgba(0,0,0,0.1)] relative z-20 overflow-hidden flex flex-col transition-colors duration-500`}>
                <div className="flex-1 overflow-y-auto overflow-x-hidden w-full h-full relative z-10 p-3 sm:p-4 md:p-10 pl-4 sm:pl-6 md:pl-10">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {activeSection === 'world' && activeWorld && (
                      <motion.div
                        key={activeWorld.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.3 }}
                        className="h-auto min-h-full"
                      >
                        <GenericDocProfile doc={activeWorld} sectionTitle="세계관 배경" />
                      </motion.div>
                    )}
                    {activeSection === 'families' && activeFamily && (
                      <motion.div
                        key={activeFamily.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.3 }}
                        className="h-auto min-h-full"
                      >
                        <GenericDocProfile doc={activeFamily} sectionTitle="주요 재벌가" />
                      </motion.div>
                    )}
                    {activeSection === 'characters' && activeChar && (
                      <motion.div
                        key={activeChar.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.3 }}
                        className="h-auto min-h-full"
                      >
                        <CharacterProfile char={activeChar} />
                      </motion.div>
                    )}
                    {activeSection === 'intlCharacters' && activeIntlChar && (
                      <motion.div
                        key={activeIntlChar.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.3 }}
                        className="h-auto min-h-full"
                      >
                        <CharacterProfile char={activeIntlChar} />
                      </motion.div>
                    )}
                    
                    {/* Empty states */}
                    {activeSection === 'world' && !activeWorld && (
                      <div className="flex items-center justify-center h-full text-stone-400 font-gowun">문서가 없습니다.</div>
                    )}
                    {activeSection === 'families' && !activeFamily && (
                      <div className="flex items-center justify-center h-full text-stone-400 font-gowun">문서가 없습니다.</div>
                    )}
                    {activeSection === 'characters' && !activeChar && (
                      <div className="flex items-center justify-center h-full text-stone-400 font-gowun">파일이 없습니다.</div>
                    )}
                    {activeSection === 'intlCharacters' && !activeIntlChar && (
                      <div className="flex items-center justify-center h-full text-stone-400 font-gowun">파일이 없습니다.</div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Side Vertical Tabs */}
              {activeSection === 'characters' && charactersData.length > 0 && (
              <div className="hidden md:flex flex-col gap-[4px] w-12 md:w-16 pt-8 relative z-30 -ml-[1px] overflow-y-auto no-scrollbar pb-12">
                {charactersData.map((char) => {
                  const isActive = activeTabId === char.id;
                  const colorData = FOLDER_COLORS[(parseInt(char.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
                  return (
                    <button
                      key={char.id}
                      onClick={() => setActiveTabId(char.id)}
                      className={`
                        shrink-0 h-24 md:h-32 rounded-r-[12px] border-y border-r border-stone-300 flex items-center justify-center transition-all outline-none
                        ${isActive 
                          ? `w-12 md:w-16 ${colorData.bg} z-30 font-bold text-stone-900 border-l-0` 
                          : `w-10 md:w-14 ${colorData.tab} bg-opacity-80 z-10 hover:z-20 text-stone-600 hover:text-stone-900 hover:bg-opacity-100 hover:w-11 md:hover:w-15 border-l`}
                      `}
                    >
                      <span 
                        className="font-gowun font-bold text-xl md:text-[24px] tracking-wider break-all w-full flex items-center justify-center px-1 leading-none"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        {char.name.split(' ')[0].substring(0, 4)}
                      </span>
                    </button>
                  );
                })}
              </div>
              )}

              {activeSection === 'intlCharacters' && intlCharactersData.length > 0 && (
              <div className="hidden md:flex flex-col gap-[4px] w-12 md:w-16 pt-8 relative z-30 -ml-[1px] overflow-y-auto no-scrollbar pb-12">
                {intlCharactersData.map((char) => {
                  const isActive = activeIntlTabId === char.id;
                  const colorData = FOLDER_COLORS[(parseInt(char.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
                  return (
                    <button
                      key={char.id}
                      onClick={() => setActiveIntlTabId(char.id)}
                      className={`
                        shrink-0 h-24 md:h-32 rounded-r-[12px] border-y border-r border-stone-300 flex items-center justify-center transition-all outline-none
                        ${isActive 
                          ? `w-12 md:w-16 ${colorData.bg} z-30 font-bold text-stone-900 border-l-0` 
                          : `w-10 md:w-14 ${colorData.tab} bg-opacity-80 z-10 hover:z-20 text-stone-600 hover:text-stone-900 hover:bg-opacity-100 hover:w-11 md:hover:w-15 border-l`}
                      `}
                    >
                      <span 
                        className="font-gowun font-bold text-xl md:text-[24px] tracking-wider break-all w-full flex items-center justify-center px-1 leading-none"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        {char.name.split(' ')[0].substring(0, 4)}
                      </span>
                    </button>
                  );
                })}
              </div>
              )}

              {activeSection === 'world' && worldsData.length > 0 && (
              <div className="hidden md:flex flex-col gap-[4px] w-12 md:w-16 pt-8 relative z-30 -ml-[1px] overflow-y-auto no-scrollbar pb-12">
                {worldsData.map((world) => {
                  const isActive = activeWorldId === world.id;
                  const colorData = FOLDER_COLORS[(parseInt(world.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
                  return (
                    <button
                      key={world.id}
                      onClick={() => setActiveWorldId(world.id)}
                      className={`
                        shrink-0 h-24 md:h-32 rounded-r-[12px] border-y border-r border-stone-300 flex items-center justify-center transition-all outline-none
                        ${isActive 
                          ? `w-12 md:w-16 ${colorData.bg} z-30 font-bold text-stone-900 border-l-0` 
                          : `w-10 md:w-14 ${colorData.tab} bg-opacity-80 z-10 hover:z-20 text-stone-600 hover:text-stone-900 hover:bg-opacity-100 hover:w-11 md:hover:w-15 border-l`}
                      `}
                    >
                      <span 
                        className="font-gowun font-bold text-xl md:text-[24px] tracking-wider break-all w-full flex items-center justify-center px-1 leading-none"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        {world.indexText ? world.indexText.substring(0, 4) : world.title.split(' ')[0].substring(0, 4)}
                      </span>
                    </button>
                  );
                })}
              </div>
              )}

              {activeSection === 'families' && familiesData.length > 0 && (
              <div className="hidden md:flex flex-col gap-[4px] w-12 md:w-16 pt-8 relative z-30 -ml-[1px] overflow-y-auto no-scrollbar pb-12">
                {familiesData.map((family) => {
                  const isActive = activeFamilyId === family.id;
                  const colorData = FOLDER_COLORS[(parseInt(family.folderColor) || 0) % FOLDER_COLORS.length] || FOLDER_COLORS[0];
                  return (
                    <button
                      key={family.id}
                      onClick={() => setActiveFamilyId(family.id)}
                      className={`
                        shrink-0 h-24 md:h-32 rounded-r-[12px] border-y border-r border-stone-300 flex items-center justify-center transition-all outline-none
                        ${isActive 
                          ? `w-12 md:w-16 ${colorData.bg} z-30 font-bold text-stone-900 border-l-0` 
                          : `w-10 md:w-14 ${colorData.tab} bg-opacity-80 z-10 hover:z-20 text-stone-600 hover:text-stone-900 hover:bg-opacity-100 hover:w-11 md:hover:w-15 border-l`}
                      `}
                    >
                      <span 
                        className="font-gowun font-bold text-xl md:text-[24px] tracking-wider break-all w-full flex items-center justify-center px-1 leading-none"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        {family.title.split(' ')[0].substring(0, 4)}
                      </span>
                    </button>
                  );
                })}
              </div>
              )}
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
