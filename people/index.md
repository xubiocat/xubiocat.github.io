---
title: People
description: Meet the Xu Biocatalysis Lab team and find Guangcai Xu’s contact details, academic experience and CityUHK courses.
redirect_from: /team/
nav:
  order: 2
  tooltip: Meet our team
show_member_placeholders: false
member_placeholder_positions:
  - Postdoctoral Fellow
  - PhD Student
  - Research Assistant
  - Visiting Student
---

# People

## Principal Investigator

<div class="pi-profile">
  {% assign portrait = site.static_files | where: "path", "/images/guangcai-xu-portrait.jpg" | first %}
  <img class="people-portrait" src="{{ portrait.path | default: 'images/person-placeholder.svg' | relative_url }}"
    alt="{% if portrait %}Portrait of Guangcai Xu{% endif %}">
  <div class="pi-details">
    <h3>XU, Guangcai (<span lang="zh-Hans">徐光彩</span>)</h3>
    <p><strong>Assistant Professor</strong><br>
    Department of Chemistry, City University of Hong Kong</p>
    <p>Email: <a href="mailto:guangcai.xu@cityu.edu.hk">guangcai.xu@cityu.edu.hk</a><br>
    Office: YEUNG-P5318</p>
    <ul class="pi-links">
      <li><a href="https://www.cityu.edu.hk/chem/people/academic-staff/guangxu">CityUHK Profile</a></li>
      <li><a href="https://scholar.google.com/citations?user=PfrlMR4AAAAJ&amp;hl=en&amp;inst=10071918391604227458">Google Scholar</a></li>
      <li><a href="https://orcid.org/0000-0003-4074-5165">ORCID</a></li>
    </ul>
  </div>
</div>

<details class="pi-panel">
<summary>Academic and Professional Experience</summary>
<dl class="pi-experience">
  <dt>2026–Present</dt>
  <dd>Assistant Professor, City University of Hong Kong, Hong Kong SAR</dd>

  <dt>2025–2026</dt>
  <dd>Marie Skłodowska-Curie Actions (MSCA) Postdoctoral Fellow, Imperial College London, UK</dd>

  <dt>2024–2025</dt>
  <dd>Marie Skłodowska-Curie Actions (MSCA) Postdoctoral Fellow, Manchester Institute of Biotechnology, University of Manchester, UK</dd>

  <dt>2022–2024</dt>
  <dd>Postdoctoral Research Associate, University of Manchester, UK (Prof. Jason Micklefield)</dd>

  <dt>2022</dt>
  <dd>PhD in Chemical Biology, University of Groningen, the Netherlands (Prof. Gerrit J. Poelarends)</dd>

  <dt>2013–2017</dt>
  <dd>Biocatalysis Research Specialist (Industry R&amp;D), Goodee Pharma, Suzhou, China</dd>

  <dt>2013</dt>
  <dd>MBioSci (Hons) in Biochemistry, University of Liverpool, UK</dd>
</dl>
</details>

<details class="pi-panel" id="teaching">
<summary>Teaching</summary>
<ul class="pi-courses">
  <li><a href="https://www.cityu.edu.hk/catalogue/ug/current/course/CHEM1200.htm">CHEM1200 — Discovery in Biology</a></li>
  <li><a href="https://www.cityu.edu.hk/catalogue/ug/current/course/CHEM2007B.htm">CHEM2007B — Principles of Organic Chemistry</a></li>
</ul>
</details>

{% assign listed_members = site.members | where: "show_on_people", true %}
{% assign members = listed_members | where_exp: "member", "member.alumni != true" %}
{% assign alumni = listed_members | where: "alumni", true %}
{% assign placeholder_positions = nil %}
{% if jekyll.environment == "development" and page.show_member_placeholders %}
  {% assign placeholder_positions = page.member_placeholder_positions %}
{% endif %}

## Members

{% if members.size > 0 or placeholder_positions.size > 0 %}
{% include people-grid.html members=members placeholders=placeholder_positions %}
{% endif %}

{% if members.size == 0 %}
Interested in joining the group? [Visit Join Us]({{ "/join-us/" | relative_url }}).
{: .left }
{% endif %}

{% if alumni.size > 0 %}

## Alumni

{% include people-grid.html members=alumni %}

{% endif %}
