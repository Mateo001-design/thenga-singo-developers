# Thenga Singo Developers (Pty) Ltd — Website

Premium, responsive marketing website for **Thenga Singo Developers (Pty) Ltd**, a South African
construction and property development company.

> **Building Today. Shaping Tomorrow. Creating Legacy.**

Built as a fast, static site (HTML, CSS, vanilla JavaScript) — no build step required. Upload the
files to any web host and it works.

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| About Us | `about.html` |
| Services | `services.html` |
| Projects | `projects.html` |
| Request a Quote | `quote.html` |
| Contact | `contact.html` |
| Privacy Policy | `privacy.html` |
| Terms & Conditions | `terms.html` |
| 404 | `404.html` |

## Features

- Navy / gold / white corporate theme matching the company logo
- Fully responsive (phones, tablets, desktops)
- Animated hero, scroll reveals and count-up statistics
- Sticky navigation with mobile slide-in menu
- **Dark mode** toggle (remembers your choice)
- Floating **WhatsApp** chat button
- **Quote request** form + **Contact** form (open the visitor's email app pre-filled)
- Google Maps embed
- SEO-ready: meta tags, Open Graph, `sitemap.xml`, `robots.txt`, structured data
- Cookie notice, back-to-top button, loading animation, custom 404 page

## Colour Palette

| Name | Hex |
|------|-----|
| Navy | `#0B1E3D` |
| Gold | `#C8A24A` |
| Light Grey | `#F5F5F5` |
| Dark | `#111111` |

## Run Locally

Any static server works, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

Upload the entire folder to your hosting account's public web root (e.g. `public_html`) via cPanel /
FTP. For the `thengasingodevelopers.co.za` domain, point the domain at your host and enable SSL.

## Customising

- **Contact details / WhatsApp number:** update the `CONTACT` object in `assets/js/main.js` and the
  `tel:` / `wa.me` / `mailto:` links in the HTML.
- **Company logo:** replace `assets/img/logo.jpeg` and `assets/img/mark.png`.
- **Projects:** swap the placeholder cards in `projects.html` (and the "Featured Projects" section of
  `index.html`) for real project photos.
- **Forms:** currently open the visitor's email app pre-filled. To receive submissions automatically,
  connect the forms to a service such as Formspree or a backend endpoint.

## Form handling note

The quote and contact forms use a `mailto:` fallback so the site works on plain static hosting with
zero setup. For a fully automated inbox, wire the `<form data-mailform>` elements to a form backend
(Formspree, Web3Forms, Netlify Forms, or your own script).
