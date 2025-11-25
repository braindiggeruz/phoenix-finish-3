import { motion } from 'framer-motion';
import { UserPlus, Settings, Rocket } from 'lucide-react';

const steps = [
  {
    icon: <UserPlus />,
    title: "Создайте аккаунт и расскажите о своём бизнесе",
    description: "Займёт 1 минуту. Никаких сложных форм и долгих анкет."
  },
  {
    icon: <Settings />,
    title: "Выберите ИИ-агентов и сценарии работы",
    description: "Отметьте задачи. Мы подберём оптимальный состав команды."
  },
  {
    icon: <Rocket />,
    title: "Запустите и получайте заявки уже в день подключения",
    description: "Агенты начинают работать сразу. Первые результаты — через час."
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 md:py-32 bg-[#0A0F1C] relative border-t border-white/5">
      <div className="container-custom">
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Запуск за <span className="text-gradient-gold">3 простых шага</span>
          </h2>
          <p className="text-lg text-gray-400 mb-16">
            От регистрации до первых заявок — за 24 часа
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 group-hover:border-amber-500/50 group-hover:bg-amber-500/20 transition-all duration-300 relative">
                <div className="text-amber-400 w-10 h-10 [&>svg]:w-full [&>svg]:h-full">
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </div>
              
              <h3 className="text-lg font-bold mb-3 text-white max-w-xs">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed max-w-xs text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
