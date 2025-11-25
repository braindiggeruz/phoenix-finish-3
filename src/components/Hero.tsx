import { motion } from 'framer-motion';
import { Sparkles, PlayCircle, Rocket } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-24 overflow-hidden">
      {/* Aurora Background - Refined */}
      <div className="absolute inset-0 bg-[#05080F] pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-600/10 rounded-full blur-[140px] animate-pulse delay-1000" />
        <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
      </div>

      <div className="container-custom relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-amber-400 mb-8 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default"
        >
          <Sparkles size={14} className="fill-current" />
          <span className="tracking-wide uppercase text-xs font-semibold">AI Revolution 2.0</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight tracking-tight max-w-[640px] mx-auto"
        >
          Ваша цифровая команда ИИ, <br />
          <span className="text-gradient-gold">
            которая продаёт 24/7
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-300 mb-10 max-w-[540px] mx-auto leading-relaxed"
        >
          Запуск за 5 минут и до +35% продаж за счёт ИИ-агентов, работающих 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16"
        >
          <button className="btn btn-accent w-full sm:w-auto group h-12 px-10 rounded-full font-semibold text-base shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
            Запустить агента бесплатно
            <Rocket className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          
          <button className="flex items-center justify-center gap-3 text-gray-300 hover:text-white transition-colors group h-12 px-8 w-full sm:w-auto border border-white/20 rounded-full hover:bg-white/5 bg-transparent">
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <PlayCircle size={14} className="fill-current" />
            </div>
            <span className="font-medium">Как это работает?</span>
          </button>
        </motion.div>

        {/* Dashboard Preview Mockup - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ 
            opacity: 1, 
            y: [0, -10, 0],
            scale: 1.1 
          }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.5 },
            scale: { duration: 0.8, delay: 0.5, ease: "easeOut" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
          }}
          className="relative w-full max-w-6xl"
        >
          <div className="absolute -inset-1 bg-gradient-to-b from-amber-500/10 to-transparent rounded-3xl blur-2xl opacity-50" />
          <div className="relative rounded-2xl border border-white/10 bg-[#0A0F1C]/90 backdrop-blur-2xl overflow-hidden shadow-2xl ring-1 ring-white/5">
            {/* Window Controls */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="ml-6 h-5 w-48 bg-white/5 rounded-md" />
            </div>
            
            {/* Dashboard Content Mockup */}
            <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Sidebar */}
              <div className="hidden md:block col-span-1 space-y-4">
                <div className="h-32 rounded-xl bg-white/5 animate-pulse" />
                <div className="h-16 rounded-xl bg-white/[0.02]" />
                <div className="h-16 rounded-xl bg-white/[0.02]" />
              </div>
              
              {/* Main Area - Enhanced Chat Interface */}
              <div className="col-span-1 md:col-span-2 h-full min-h-[380px] rounded-xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 p-8 relative overflow-hidden flex flex-col justify-end">
                 {/* Chat Interface with Realistic Scenario */}
                 <div className="space-y-6">
                    {/* Client Message 1 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: [10, 0, -1, 0] }}
                      transition={{ delay: 0.8, duration: 0.6, y: { delay: 1.5, duration: 2, repeat: Infinity, ease: "easeInOut" } }}
                      className="flex items-start gap-4 flex-row-reverse"
                    >
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex-shrink-0 flex items-center justify-center text-blue-400 text-xs font-bold">
                          CL
                        </div>
                        <div className="space-y-2 max-w-[75%] flex flex-col items-end">
                            <div className="p-4 rounded-2xl rounded-tr-none bg-blue-500/10 border border-blue-500/20 text-sm text-blue-100">
                                Хочу подключить бота для Telegram
                            </div>
                        </div>
                    </motion.div>
                    
                    {/* AI Agent Response 1 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: [10, 0, -1, 0] }}
                      transition={{ delay: 1.2, duration: 0.6, y: { delay: 1.8, duration: 2, repeat: Infinity, ease: "easeInOut" } }}
                      className="flex items-start gap-4"
                    >
                        <div className="w-10 h-10 rounded-full bg-amber-500/20 flex-shrink-0 flex items-center justify-center text-amber-400 text-xs font-bold">
                          AI
                        </div>
                        <div className="space-y-2 max-w-[75%]">
                            <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/5 text-sm text-gray-200">
                                Подключим за 5 минут. Настроим приём заявок 24/7.
                            </div>
                        </div>
                    </motion.div>

                    {/* Client Message 2 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: [10, 0, -1, 0] }}
                      transition={{ delay: 1.6, duration: 0.6, y: { delay: 2.1, duration: 2, repeat: Infinity, ease: "easeInOut" } }}
                      className="flex items-start gap-4 flex-row-reverse"
                    >
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex-shrink-0 flex items-center justify-center text-blue-400 text-xs font-bold">
                          CL
                        </div>
                        <div className="space-y-2 max-w-[75%] flex flex-col items-end">
                            <div className="p-4 rounded-2xl rounded-tr-none bg-blue-500/10 border border-blue-500/20 text-sm text-blue-100">
                                А сколько это стоит?
                            </div>
                        </div>
                    </motion.div>

                    {/* AI Agent Response 2 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: [10, 0, -1, 0] }}
                      transition={{ delay: 2.0, duration: 0.6, y: { delay: 2.4, duration: 2, repeat: Infinity, ease: "easeInOut" } }}
                      className="flex items-start gap-4"
                    >
                        <div className="w-10 h-10 rounded-full bg-amber-500/20 flex-shrink-0 flex items-center justify-center text-amber-400 text-xs font-bold">
                          AI
                        </div>
                        <div className="space-y-2 max-w-[75%]">
                            <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/5 text-sm text-gray-200">
                                От 1 млн сум/мес. Первые 7 дней бесплатно.
                            </div>
                        </div>
                    </motion.div>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
