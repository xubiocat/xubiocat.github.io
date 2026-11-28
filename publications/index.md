---
title: Publications
description: Browse publications and the doctoral thesis of Guangcai Xu, with searchable references and DOI links.
nav:
  order: 3
  tooltip: Published works
---

# Publications

[Google Scholar](https://scholar.google.com/citations?user=PfrlMR4AAAAJ&hl=en&inst=10071918391604227458) · [ORCID](https://orcid.org/0000-0003-4074-5165)
{: .center }

{% include search-box.html %}
{% include search-info.html %}

{% assign articles = site.data.sources | where_exp: "source", "source.publication_group == 'lab' or source.publication_group == 'previous'" | sort: "publication_date" | reverse %}
{% assign years = articles | group_by_exp: "article", "article.publication_date | slice: 0, 4" %}
{% assign lab = articles | where: "publication_group", "lab" %}
{% assign previous = articles | where: "publication_group", "previous" %}

{% if lab.size > 0 %}

## Xu Biocatalysis Lab Publications

{% include bibliography.html years=years total=articles.size group="lab" %}

{% endif %}

{% if previous.size > 0 %}

## Publications from Previous Research

{% include bibliography.html years=years total=articles.size group="previous" %}

{% endif %}

{% assign thesis = site.data.sources | where: "publication_group", "thesis" %}
{% if thesis.size > 0 %}

## Doctoral Thesis

{% capture thesis_list %}
<ul class="bibliography bibliography--thesis" role="list">
  {% for record in thesis %}
    {% include publication-reference.html record=record %}
  {% endfor %}
</ul>
{% endcapture %}
{{ thesis_list | strip_newlines | strip }}

{% endif %}

{% assign equal = site.data.sources | where_exp: "source", "source.equal_contribution.size > 0" %}
{% assign corresponding = site.data.sources | where_exp: "source", "source.corresponding.size > 0" %}
{% if equal.size > 0 or corresponding.size > 0 %}

<p class="publication-note">{% if equal.size > 0 %}† Equal contribution.{% endif %}{% if corresponding.size > 0 %} * Corresponding author.{% endif %}</p>

{% endif %}
