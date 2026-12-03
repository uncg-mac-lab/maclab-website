---
layout: default
show_title: false
---

<section class="hero">
  <h1>{{ site.title }}</h1>
  <p class="tagline">{{ site.tagline }}</p>
  <p class="hero-affiliation">{{ site.department }}, {{ site.university }}</p>
</section>

## About the lab

Replace this paragraph with a short introduction to the lab: the questions you
study, the methods you use, and why it matters. Two or three sentences is
plenty here; the Research page has room for more detail.

<p class="button-row">
  <a class="button" href="{{ '/research/' | relative_url }}">Our research</a>
  <a class="button button-secondary" href="{{ '/join/' | relative_url }}">Join or participate</a>
</p>

{% include news.html limit=5 %}
