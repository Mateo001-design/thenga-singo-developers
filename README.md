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

## Logo files (`assets/img/`)

| File | Use |
|------|-----|
| `logo.jpeg` | Original full logo supplied by the client |
| `logo-clean.png` | Cleaned-up lockup with a crisp, correctly-spelled tagline (use for letterheads, docs, social) |
| `mark.png` | Cropped elephant-shield emblem used in the site header/footer & loader |
| `favicon.png`, `apple-touch-icon.png` | Browser tab / mobile home-screen icons |

## Forms — how submissions reach you

Both the **Quote** (`quote.html`) and **Contact** (`contact.html`) forms are wired to
[FormSubmit](https://formsubmit.co) and deliver straight to **mutshidzithenga001@gmail.com** — no
API key or backend required.

> **One-time activation:** the *first* time either form is submitted from the live domain,
> FormSubmit emails that address an activation link. Click it once and every future submission
> arrives automatically in the inbox.

To change the destination address, update the `action="https://formsubmit.co/…"` attribute (and the
`_subject` hidden field) in `quote.html` and `contact.html`. On success, visitors are redirected to
`thankyou.html`.

## Customising

- **Contact details / WhatsApp number:** update the `tel:` / `wa.me` / `mailto:` links in the HTML
  and the FormSubmit `action` addresses.
- **Company logo:** replace the files in `assets/img/` listed above.
- **Projects:** swap the placeholder cards in `projects.html` (and the "Featured Projects" section of
  `index.html`) for real project photos.
