# Kaam Saathi - Local Repair & Service Finder

A directory of local repair and service professionals in Bihar, India. Pick your area, pick the work, then call or message the provider directly.

**[Live demo](https://rajankumarsaw.github.io/local-service-finder/)**

![Kaam Saathi screenshot](screenshot.png)

## Features

- **Service filter** - 12 kinds of work as chips, each with a live count
- **Area filter** - 8 areas in Bihar (Sono, Jamui, Khagaria, Begusarai, Lakhisarai, Sheikhpura, Munger, Bhagalpur); the last area you picked is remembered
- **Search** - by name, work, area or description, filtering as you type
- **Sort** - by rating, reviews, experience or name
- **Provider cards** - name, work, area, phone, rating, reviews, experience, rate and response time
- **Call and WhatsApp** - a `tel:` link and a WhatsApp chat with the message already written
- **Detail view** - the full profile in a modal
- **Saved providers** - save with the heart button, then filter to saved only
- **Add a provider** - a form that stores a new provider in the browser
- **English and Hindi** - the whole interface switches language from the header
- **Mobile-first layout** - one column on phones, two on tablets, three on desktop

## Tech stack

- Plain HTML, CSS and JavaScript - no framework, no dependencies, no build step
- `data.js` holds the seed providers and the bilingual labels; providers you add are kept in `localStorage`
- Everything runs in the browser, with no backend

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | page structure, modals and the add-provider form |
| `styles.css` | the whole design, including responsive breakpoints |
| `data.js` | services, areas and the 26 seed providers |
| `i18n.js` | English and Hindi strings, and the language switch |
| `app.js` | search, filter, sort, render, save and add provider |

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. There is nothing to install.

## About the data

The 26 starting providers are sample entries with demo names and numbers. Real providers can be added with **Add provider**; they are stored in that browser only.

## Author

**Rajan Kumar Saw** - B.Tech CSE (IoT), Government Engineering College Khagaria

- GitHub: [@rajankumarsaw](https://github.com/rajankumarsaw)
- LinkedIn: [rajankumarsaw](https://www.linkedin.com/in/rajankumarsaw)
- Portfolio: [rajankumarsaw.github.io/portfolio](https://rajankumarsaw.github.io/portfolio/)
