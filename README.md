# Paw Haven Animal Shelter – Web Portfolio

**Live site:** https://tianhao-fan.github.io/portfolio/

Paw Haven is a website for an animal shelter in Ottawa. I designed it in Figma in my User Experience Design course. For this project, I built it as a real website with Bootstrap. It works on mobile, tablet and desktop.

## Pages

| Page | What it contains |
|---|---|
| `index.html` | Home / Adopt – hero, Available Pets carousel with pet detail pop-ups, How Adoption Works, call to action |
| `about.html` | Who We Are, Our Mission, Our Team carousel with team profile pop-ups |
| `contact.html` | Contact form, contact information and map |
| `get-involved.html` | Get Involved – coming soon page |
| `donate.html` | Donate – coming soon page |

---

## Tell us about your process

In my UX course, the teacher gave us three topics, and I chose an animal shelter. First, I did user research. I watched interviews with nine people and made three personas. Then I looked at three other shelter websites to find their problems. After that, I made a sitemap, a user journey, a moodboard and style tiles. Then I made low-fi wireframes and high-fi designs for mobile, tablet and desktop. The last step was this project: building the real website.

Before I started to code, I prepared all my images. I found where each photo came from, and I made every image in two sizes with Derivv.

When I write code, I always start with mobile. Then I make the tablet version, and the desktop version is last. I used VS Code, Live Server and Chrome DevTools. Live Server shows my changes right away, and DevTools helps me check different screen sizes.

## Challenges and how I overcame them

**1. The preparation took a long time.**
In my UX course, I only had the pictures. I did not save where they came from. So I had to find the source of every photo again. Then I had to make two sizes of each image. This took a lot of time before I could even start coding. To fix this, I made a list of all the images, then I found the links and made the sizes one by one.

**2. Figma and a real website are different.**
In Figma, I can put anything anywhere. A real website is not so free. It has to work on every screen size, and it has to be easy to read and use. For example:

- On desktop, my design had white text on top of the hero photo. On the real website, it was hard to read. So I put the text on the left and the photo on the right.
- My pink buttons with white text did not have enough contrast. So I made the pink a little darker.
- My design had "View Details" buttons, but no detail pages. So I used Bootstrap pop-ups (modals) to show more information about each pet and each team member.
- My pet cards move in a carousel. With only three pets, one side of the carousel was empty. So I put each card in the HTML two times, and now it can loop. I also used the Swiper library, because the Bootstrap carousel cannot show three cards like my design.

I changed things slowly and tested a lot. In the end, I did not try to make it exactly the same as Figma. I used Figma as a guide. If something did not work well on a real website, I changed it or I let it go.

## What I learned

- A website needs a lot of research and preparation before the code. This part takes much more time than I thought.
- I should save the source of every image from the start.
- A design is a guide. When it becomes a real website, I need to change some things so it works on every screen.
- I learned more about Bootstrap, CSS variables, responsive images and accessibility.
- Next time, I will have more experience in every step, from planning to coding.

---

## Accessibility features

- Skip link to the main content on every page
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a logical heading order
- Alternative text for every meaningful image; decorative paw prints use empty `alt=""`
- Fully keyboard accessible: menu, carousels (arrow buttons and keyboard arrows), modals and form
- Visible focus outline on all interactive elements
- Form fields with labels, error messages and a live status message
- Colour contrast checked against WCAG AA
- Animations reduced when the user has "reduce motion" turned on
- `AnimalShelter` Schema.org structured data (JSON-LD)

## Resources and credits

### Frameworks and libraries
- [Bootstrap 5.3.3](https://getbootstrap.com/) – CSS framework
- [Hover.css 2.3.1](https://ianlunn.github.io/Hover/) – CSS hover effects (the additional CSS library)
- [Swiper 11](https://swiperjs.com/) – JavaScript carousel library
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) – arrow, social media and contact icons

### Fonts
- [Inria Serif](https://fonts.google.com/specimen/Inria+Serif) – Google Fonts
- [Abhaya Libre](https://fonts.google.com/specimen/Abhaya+Libre) – Google Fonts

### Images
All photos are free stock images from Unsplash and Pexels.

| Image | Used for | Source |
|---|---|---|
| `home-hero` | Home page – hero photo | [Unsplash](https://images.unsplash.com/photo-1658450977448-505906a7e554) |
| `pet-luna` | Home page – Luna's card and pop-up | [Unsplash](https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993) |
| `pet-milo` | Home page – Milo's card and pop-up | [Unsplash](https://images.unsplash.com/photo-1537151625747-768eb6cf92b2) |
| `pet-buddy` | Home page – Buddy's card and pop-up | [Unsplash](https://images.unsplash.com/photo-1552053831-71594a27632d) |
| `team-daniel` | About page – Daniel's card and pop-up | [Unsplash](https://images.unsplash.com/photo-1602900017944-678041f27dbc) |
| `team-alex` | About page – Alex's card and pop-up | [Pexels](https://www.pexels.com/photo/6234618/) |
| `team-sophie` | About page – Sophie's card and pop-up | [Unsplash](https://images.unsplash.com/photo-1579119134757-5c38803f34fc) |
| `about-who` | About page – Who We Are | [Pexels](https://www.pexels.com/photo/7474469/) |
| `about-mission` | About page – Our Mission | [Pexels](https://www.pexels.com/photo/7474086/) |

- **Logo:** generated with ChatGPT (OpenAI) image generation.
- **Paw print decoration:** simple custom SVG.
- **Map:** Google Maps embed.

### Other tools
- [Figma](https://www.figma.com/) – design and prototyping
- [Derivv](https://classic.derivv.com/) – resizing images
