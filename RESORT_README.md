# KO-SA Beach Resort site

The project homepage is now a responsive resort website using public business information from [KO-SA Beach Resort](https://ko-sa.com/). Its About, Rooms, Dining, Activities, Wellness, Gallery and Contact pages are represented as navigable sections with working room filters, activity filters, menu tabs and a gallery lightbox.

## Run locally

From this folder, serve the site with:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. The existing Python currency converter remains available as `currency_converter.py`.

## Booking and enquiries

Availability and reservation links open the resort's published Cloudbeds booking page. The date picker is a front-end convenience; the dates and guest selection are not currently passed into Cloudbeds. The enquiry form prepares an email addressed to `info@ko-sa.com` in the visitor's email app. There is no custom reservation or enquiry backend in this project.

For a custom production backend, connect availability to the resort's authorised booking API and send enquiries to a protected endpoint with validation, spam protection, consent text and a privacy policy. Do not collect payment details in this static site.

## Content and images

Resort facts and published contact lines were collected from the public [KO-SA website](https://ko-sa.com/), including its [About](https://ko-sa.com/about), [Rooms](https://ko-sa.com/rooms), [Dining](https://ko-sa.com/dining), [Activities](https://ko-sa.com/activities), [Wellness](https://ko-sa.com/wellness) and [Contact](https://ko-sa.com/contact) pages. Room rates are not shown because they vary by date and should be confirmed through the booking system. Menu tabs with no public item details direct visitors to the resort for current selections.

The displayed photographs are illustrative images loaded from Unsplash's image CDN; they are not KO-SA's property photographs. The public Gallery page did not expose video content in the pages reviewed, so no video was added. Replace the illustrative images with resort-owned or licensed assets before public launch.
