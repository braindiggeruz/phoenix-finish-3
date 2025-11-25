# A-Star Phoenix

Современный лендинг для платформы A-Star Phoenix - ваша цифровая команда
ИИ-агентов.

## 🚀 Быстрый старт

### Локальная разработка

```bash
# Установить зависимости
npm install

# Запустить dev-сервер
npm run dev

# Открыть http://localhost:5173
```

### Production build

```bash
# Собрать проект
npm run build

# Preview production build
npm run preview
```

## 📦 Deploy на Vercel

### Вариант 1: Через GitHub (рекомендуется)

1. **Создать репозиторий на GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/ваш-username/a-star-phoenix.git
   git push -u origin main
   ```

2. **Подключить в Vercel**
   - Зайти на [vercel.com](https://vercel.com)
   - New Project → Import Git Repository
   - Выбрать ваш репозиторий
   - Deploy! (Vercel автоматически определит Vite)

3. **Готово!**
   - Каждый `git push` = автоматический деплой
   - Preview links для каждого PR

### Вариант 2: Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

### Вариант 3: Drag & Drop

- Зайти на [vercel.com](https://vercel.com)
- New Project → Upload folder
- Выбрать эту папку
- Deploy!

## 🛠 Технологии

- **React 18** + TypeScript
- **Vite** - super fast build tool
- **Tailwind CSS v4** - utility-first CSS
- **Framer Motion** - animations
- **Lucide React** - icons

## 📁 Структура

```
deploy2/
├── src/              # React компоненты
│   ├── components/   # UI компоненты
│   ├── App.tsx       # Main app
│   └── main.tsx      # Entry point
├── public/           # Статические файлы
├── index.html        # HTML template
├── package.json      # Dependencies
├── vite.config.ts    # Vite config
└── vercel.json       # Vercel настройки
```

## ✅ Vercel Configuration

Файл `vercel.json` уже настроен:

- Build: `npm run build`
- Output: `dist/`
- Framework: Vite (auto-detect)

## 🎨 Features

- ✅ Sticky header с активной навигацией
- ✅ Hero с animated mockup
- ✅ Responsive design (375px - 1440px+)
- ✅ Smooth scroll navigation
- ✅ Framer Motion animations
- ✅ Production-ready

## 📊 Build Info

```
Output: dist/
  ├── index.html (1.22 KB)
  ├── CSS (55 KB → 8.4 KB gzip)
  └── JS (354 KB → 111 KB gzip)
```

## 🔗 Links

- [Vercel Docs](https://vercel.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Ready to deploy! 🚀**
