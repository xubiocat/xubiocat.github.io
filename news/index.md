---
title: News
description: Read announcements from the Xu Biocatalysis Lab, starting with the group’s establishment at CityUHK in August 2026.
redirect_from: /blog/
nav:
  order: 5
  tooltip: Lab news
---

# News

<div class="news-timeline" markdown="0">
  {% assign news_years = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
  {% for year in news_years %}
    <h2>{{ year.name }}</h2>
    {% for post in year.items %}
      <article class="news-entry">
        <time datetime="{{ post.date | date: '%Y-%m' }}">{{ post.date | date: "%B %Y" }}</time>
        <div class="news-entry-content">
          <h3>{{ post.title | escape }}</h3>
          {{ post.content }}
          {% if post.image %}
            <img src="{{ post.image | relative_url | escape }}" alt="{{ post.image_alt | escape }}" loading="lazy">
          {% endif %}
        </div>
      </article>
    {% endfor %}
  {% endfor %}
</div>
