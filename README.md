# Kaam Saathi - Local Repair & Service Finder

Ghar ke kaam ke liye aas-paas ka provider dhundhne ka app: mistri, plumber, electrician,
AC/fridge repair, mobile repair, cycle repair, carpenter, painter, welder, motor/pump,
tractor aur solar.

Static site - koi build step nahi, koi server nahi. `index.html` kholo ya GitHub Pages
par host karo.

## Features

- **Service type filter** - 12 kaam ke type, chips me, live count ke saath
- **Area filter** - Bihar ke 8 area (Sono, Jamui, Khagaria, Begusarai, Lakhisarai,
  Sheikhpura, Munger, Bhagalpur), aakhri chuna area yaad rehta hai
- **Search** - naam, kaam, area ya detail se (typing ke saath turant)
- **Sort** - rating, reviews, experience ya naam
- **Provider card** - naam, kaam, area, phone, rating, reviews, experience, rate, time
- **Call aur WhatsApp** - seedha `tel:` link aur WhatsApp par pehle se likha message
- **Detail view** - poora profile ek modal me
- **Save (favourites)** - dil ke button se, sirf saved dikhane ka filter
- **Apna provider jodo** - form se naya provider, browser ke localStorage me save
- **Mobile-first UI** - 1 column mobile, 2 tablet, 3 desktop; sticky header

## Tech

- Plain HTML + CSS + JavaScript, koi framework ya dependency nahi
- Data: `data.js` me seed providers, user ke add kiye providers `localStorage` me
- Sab kuch browser me chalta hai, koi backend nahi

## Files

| File | Kaam |
| --- | --- |
| `index.html` | Page ka structure, modals, form |
| `styles.css` | Poora design, responsive breakpoints |
| `data.js` | Services, areas aur 26 seed providers |
| `app.js` | Search, filter, sort, render, save, add provider |

## Chalane ka tarika

```bash
# koi bhi static server
python3 -m http.server 8000
# phir http://localhost:8000 kholo
```

## Note

Seed providers sample data hain (naam aur number demo). Asli provider "Provider jodo"
se add karo - wo usi browser me save rehte hain.

Built as a portfolio project.
