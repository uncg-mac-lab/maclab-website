---
layout: default
show_title: false
---

<section class="hero">
  <h1>{{ site.title }}</h1>
  <p class="tagline">{{ site.tagline }}</p>
  <p class="hero-affiliation">{{ site.department }}, {{ site.university }}</p>
</section>

The Memory and Cognition (MAC) Lab at UNC Greensboro studies how people update
memory when the world changes, how they tell apart similar experiences, and how
memory and cognitive control differ across people and with age. We also apply
this work to correcting misinformation.

<p class="button-row">
  <a class="button" href="{{ '/research/' | relative_url }}">Our research</a>
  <a class="button button-secondary" href="{{ '/join/' | relative_url }}">Join us</a>
</p>

{% include news.html limit=5 %}
