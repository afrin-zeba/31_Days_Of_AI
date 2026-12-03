# 31 Days of AI

A festive advent calendar for learning about AI throughout December 2026. Flip a date to discover a topic, a short introduction, a video, an article, and a knowledge check. 
Access it here - https://31daysofai.netlify.app/

![Preview of the 31 Days of AI calendar](site-preview.jpg)

## Run locally

With Python 3 installed, open a terminal in this folder and run:

```sh
python3 -m http.server 8000 --directory site
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Press `Ctrl+C` in the terminal to stop the server.

## Curriculum and content

The current calendar order is in `site/days.json`. The supplied curriculum in `content/` is kept as a reference.

Each published day contains:

- **day**: the calendar date; **title**, **phase**, **minutes**, and **scope** describe the lesson.
- **summary**: two short statements displayed on the flipped calendar card.
- **questions**: the original 3–5 knowledge checks with expandable answers.
- **intro**: 6–7 short sentences explaining what the topic is and why it matters
- **resources**: one article and one or two videos, each with an HTTPS link, publisher, and focused reading or viewing guidance. Article guidance names sections on the linked page; video guidance identifies the content or a specific chapter.
