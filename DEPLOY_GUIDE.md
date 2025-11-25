# 🚀 Инструкция: GitHub → Vercel Deploy

## Шаг 1️⃣: Загрузить на GitHub

### Вариант A: Через GitHub Desktop (проще всего)

1. **Скачать GitHub Desktop**: https://desktop.github.com
2. **Открыть в GitHub Desktop**:
   - File → Add Local Repository
   - Выбрать папку: `f:\onestore\deploy2`
3. **Create Repository**:
   - Name: `a-star-phoenix` (или любое)
   - Publish repository to GitHub
4. **Готово!** Репозиторий создан

### Вариант B: Через командную строку

```bash
cd f:\onestore\deploy2

# Инициализировать Git
git init

# Добавить все файлы
git add .

# Сделать первый коммит
git commit -m "Initial commit: A-Star Phoenix landing"

# Переключить на main ветку (если нужно)
git branch -M main

# Создать репозиторий на GitHub.com (через браузер)
# Затем подключить:
git remote add origin https://github.com/ВАШ-USERNAME/a-star-phoenix.git

# Загрузить код
git push -u origin main
```

### Вариант C: Drag & Drop на GitHub.com

1. Зайти на https://github.com/new
2. Создать новый репозиторий: `a-star-phoenix`
3. **НЕ добавлять** README/gitignore (они уже есть в папке)
4. После создания:
   - Upload files
   - Перетащить ВСЕ файлы из `f:\onestore\deploy2`
   - Commit changes

---

## Шаг 2️⃣: Задеплоить на Vercel

### После загрузки на GitHub:

1. **Зайти на Vercel**: https://vercel.com
2. **Войти через GitHub** (если ещё не вошли)
3. **New Project** → **Import Git Repository**
4. **Выбрать** ваш репозиторий `a-star-phoenix`
5. **Configure Project**:
   - Framework Preset: **Vite** (автоопределится)
   - Root Directory: `./` (корень)
   - Build Command: `npm run build` (автоопределится)
   - Output Directory: `dist` (автоопределится)
6. **Deploy** 🚀

### Готово! Через 1-2 минуты сайт будет доступен:

- URL: `https://a-star-phoenix.vercel.app` (или похожий)
- Автоматический SSL (HTTPS)
- Global CDN
- **Каждый git push = автоматический деплой!**

---

## 🔄 Обновление сайта (после первого деплоя)

Просто делаете изменения в коде и:

```bash
cd f:\onestore\deploy2
git add .
git commit -m "Описание изменений"
git push
```

**Vercel автоматически задеплоит обновления!** ✨

---

## 📁 Что находится в этой папке?

```
deploy2/
├── src/              # Исходный код (React компоненты)
├── public/           # Статические файлы
├── index.html        # HTML entry point
├── package.json      # Зависимости проекта
├── vite.config.ts    # Vite настройки
├── vercel.json       # Vercel конфигурация
├── .gitignore        # Что не загружать в Git
└── README.md         # Документация
```

**Все файлы уже готовы для заливки на GitHub!**

---

## ❓ FAQ

**Q: Нужно ли устанавливать зависимости перед загрузкой на GitHub?**\
A: Нет! Vercel сам установит `npm install` при деплое.

**Q: Что делать с node_modules?**\
A: Ничего. Они в `.gitignore` и не загрузятся на GitHub.

**Q: Можно ли настроить свой домен?**\
A: Да! В Vercel Dashboard → Settings → Domains

**Q: Сколько стоит?**\
A: Vercel бесплатен для personal проектов!

---

**Успешного деплоя! 🎉**

Если возникнут вопросы:

- [Vercel Docs](https://vercel.com/docs)
- [GitHub Guides](https://guides.github.com)
