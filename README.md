# MindGuard — Digital Wellbeing Dashboard

MindGuard turns raw phone app-usage logs into a clear picture of where your screen time goes. Each app is classified as productive, social, entertainment or addictive. The dashboard charts your habits, scores your productivity and suggests changes.

**Live demo:** [mind-gaurd.vercel.app](https://mind-gaurd.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-e34f26) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6-f7df1e) ![Chart.js](https://img.shields.io/badge/Chart.js-3.9-ff6384)

## Features

- **Overview:** total apps, total screen time, time spent on addictive apps and a productivity score
- **Charts:** time by category, top 5 apps, and productive vs. addictive time
- **Detailed analysis:** a sortable table of usage for every app
- **Recommendations:** usage insights generated from your own patterns
- **Goals:** set per-app screen-time limits, saved in the browser

## How it works

```
Android usage logs ──► REST API (/api/LogData/{id}) ──► MindGuard dashboard
                                                          │
                                package name → app name + category
                                                          │
                                   stats · Chart.js charts · recommendations
```

The front end is plain HTML, CSS and JavaScript with no build step. It loads usage data for a user ID from a backend API.

## Run locally

```bash
git clone https://github.com/Hariharan0-h/MindGuard
cd MindGuard
# open index.html in a browser, or serve the folder:
npx serve .
```

To load real data, set the API URL in `fetchData()` in `script.js` to your own backend.
