require "json"
require "nokogiri"

Jekyll::Hooks.register :site, :post_render do |site|
  pages = site.pages.select { |page| page.data["nav"] }
  records = pages.sort_by { |page| page.data["nav"]["order"] }.filter_map do |page|
    main = Nokogiri::HTML(page.output).at_css("main")
    next unless main

    {
      title: page.data["title"],
      url: site.baseurl.to_s.sub(%r{/$}, "") + page.url,
      description: page.data["description"],
      text: main.text.gsub(/[[:space:]]+/, " ").strip,
    }
  end

  index = Jekyll::PageWithoutAFile.new(site, site.source, "", "search-index.json")
  index.data["sitemap"] = false
  index.output = JSON.generate(records)
  site.pages << index
end
