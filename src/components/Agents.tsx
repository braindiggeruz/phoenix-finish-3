import { motion } from 'framer-motion';
import { ShoppingBag, MessageCircle, BarChart3, ShieldCheck, PenTool, BrainCircuit, ArrowUpRight, Plus } from 'lucide-react';

const agents = [
  {
    icon: <ShoppingBag />,
    title: "ИИ-Продавец",
    description: "Закрывает до 35% заявок без участия менеджера. Подходит для лид-форм и входящих обращений.",
    color: "text-blue-400"
  },
  {
    icon: <MessageCircle />,
    title: "ИИ-Консультант",
    description: "Отвечает на частые вопросы и помогает выб рать продукт. Разгружает поддержку до 45% диалогов.",
    color: "text-green-400"
  },
  {
    icon: <BarChart3 />,
    title: "ИИ-Аналитик",
    description: "Собирает данные по продажам и пишет короткие отчёты. Экономит до 20 часов аналитики в месяц.",
    color: "text-purple-400"
  },
  {
    icon: <ShieldCheck />,
    title: "ИИ-Модератор",
    description: "Чистота и порядок в ваших чатах 24/7. Блокирует 99% спама автоматически.",
    color: "text-red-400"
  },
  {
    icon: <PenTool />,
    title: "ИИ-Контентщик",
    description: "Генерирует посты и описания товаров, которые продают. До 50 постов в день.",
    color: "text-pink-400"
  },
  {
    icon: <BrainCircuit />,
    title: "ИИ-Мозг",
    description: "Центральный координатор всех процессов. Обучается на данных вашего бизнеса.",
    color: "text-amber-400"
  }
];

export const Agents = () => {
  return (
    <section className="py-24 md:py-32 bg-[#05080F] relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Выберите <span className="text-gradient-gold">своего агента</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Соберите масштабируемую цифровую команду. Каждый агент — эксперт в своей области.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {agents.map((agent, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl bg-[#0A0F1C] border border-white/5 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col min-h-[320px]"
            >
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <Plus className="text-amber-500" />
              </div>

              <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 group-hover:scale-105 transition-all duration-300 ring-1 ring-white/5 group-hover:ring-amber-400/30 ${agent.color}`}>
                <div className="w-7 h-7 [&>svg]:w-full [&>svg]:h-full">
                    {agent.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-amber-400 transition-colors">
                {agent.title}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-8 flex-grow text-base">
                {agent.description}
              </p>
              
              <button className="w-full py-3.5 rounded-xl border border-white/10 bg-transparent hover:bg-amber-500 hover:border-amber-500 hover:text-black transition-all font-medium text-gray-300 text-sm flex items-center justify-center gap-2 group/btn mt-auto">
                Добавить в команду
                <ArrowUpRight size={16} className="opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
