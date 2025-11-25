export function FinalCTA() {
  return (
    <section className="py-32 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-amber-500/20 via-amber-500/5 to-transparent pointer-events-none" />
      <div className="container-custom relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          Готовы удвоить продажи<br />без найма новых сотрудников?
        </h2>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Запустите ИИ-агентов за 24 часа. Первый месяц — без риска,<br className="hidden sm:block" />
          <span className="text-gray-200"> отмена в любой момент.</span>
        </p>
        <button className="btn btn-primary text-lg px-14 py-6 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] hover:scale-105 transition-all duration-300 w-auto mb-4">
          Запустить агента бесплатно
        </button>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Без привязки карты. Можно отменить в один клик.
        </p>
      </div>
    </section>
  );
}
