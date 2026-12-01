# פורטפוליו פרויקטים — יאיר שטיין (`yairstein2002-afk`)

אתר פורטפוליו סטטי, מהיר ודו-לשוני (עברית RTL / אנגלית LTR) המציג את כל הפרויקטים שלך מ-GitHub, כולל תצוגה ייעודית לאפליקציית האנדרואיד (`phone-pro`) עם מסגרת טלפון, הורדת APK אוטומטית ו-QR Code.

## איך זה עובד
* **בלי מגבלות GitHub API:** ה-GitHub Action (`.github/workflows/update.yml`) מריץ פעם ביום ובכל `push` את `scripts/fetch-github.mjs`, שולף את כל הריפוז הציבוריים, אחוזי השפות וה-Releases האחרונים, ושומר הכול ב-`data/repos.json`.
* **שליטה קלה מקובץ אחד:** כל ההגדרות האישיות נמצאות ב-`config.js`.

## התאמה אישית מהירה (`config.js`)
1. **מייל ולינקדאין:** עדכן את `linkedin`, `emailUser` ו-`emailDomain` תחת `CONFIG.profile.links`.
2. **צילומי מסך לאפליקציית ה-Android (`phone-pro`):**
   * שים את צילומי המסך (PNG/JPG/WebP) בתיקייה `assets/screenshots/`.
   * הוסף את הנתיבים שלהם תחת `repoOverrides['phone-pro'].screenshots` ב-`config.js`.
3. **כפתור הורדת APK + QR אוטומטי:**
   * היכנס לריפו `phone-pro` ב-GitHub → **Releases** → **Create a new release**.
   * צרף קובץ `.apk` ופרסם.
   * בסנכרון הבא (או בהרצה ידנית של `node scripts/fetch-github.mjs` / כפתור `Run workflow` ב-Actions), כפתור הורדת ה-APK, מספר הגרסה, משקל הקובץ וה-QR Code יופיעו באתר אוטומטית.

## הרצה מקומית
מכיוון שהאתר משתמש ב-ES Modules וב-`fetch('./data/repos.json')`, יש להריץ אותו דרך שרת מקומי (לא פתיחת קובץ `file://` ישירה):

```bash
# עדכון נתונים מ-GitHub (אופציונלי — data/repos.json כבר קיים)
node scripts/fetch-github.mjs

# הפעלת שרת מקומי
npx serve .
# או עם Python:
python -m http.server 8080
```

## העלאה ל-GitHub Pages (בחינם)
1. צור ריפו ציבורי חדש ב-GitHub בשם `yairstein2002-afk.github.io` (כך שהכתובת שלך תהיה `https://yairstein2002-afk.github.io/`).
2. דחוף את כל קבצי התיקייה אל ענף `main`.
3. ב-GitHub: היכנס ל-**Settings → Pages**, בחר **Deploy from a branch** → `main` → `/ (root)` ושמור.
4. ב-**Settings → Actions → General → Workflow permissions**, ודא שמסומן **Read and write permissions** כדי שה-Action היומי יוכל לעדכן את `data/repos.json`.
