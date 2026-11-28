// English strings for AngkaBangsa (Indonesian dictionary removed 2026-11-28
// on the owner's decision, to cut first-load bytes).

export function lang() {
  return 'en';
}

export function pick(obj, base) {
  if (!obj) return '';
  return obj[base] || '';
}

export function unit(u) {
  return u || '';
}

export function numLocale() {
  return 'en-US';
}

const STR = {
  en: {
    tagline: 'Indonesia in Numbers',
    nav_overview: 'Overview', nav_economy: 'Economy', nav_people: 'People',
    nav_provinces: 'Provinces', nav_regions: 'Regions', nav_sources: 'Sources',
    nav_compare: 'Compare',
    sidebar_foot: 'All figures from official sources — see the Sources page.',
    footer_main_html: 'All figures come from official sources, chiefly BPS – Statistics Indonesia. View the full list of sources on the <a href="#/sources">Sources page</a>.',
    footer_sub: '© AngkaBangsa — Indonesia in Statistics',
    source: 'Source', unit_word: 'Unit', year: 'Year',
    hero_eyebrow: 'Republic of Indonesia — Official Statistics',
    hero_sub: "The essential statistics of the world's fourth most populous country, from official sources.",
    year_focus: 'Year in focus',
    pop_clock: 'Population clock',
    pop_clock_live: 'Live estimate',
    pop_clock_note: 'Net gain of about one person every 11 seconds. A projection from the BPS mid-2025 estimate of 284.4 million growing 1.0% a year — not a live count.',
    pop_by_island: 'Population by Island Group',
    one_dot: 'One dot ≈ 3 million people',
    million_suffix: 'M',
    country_facts: 'Country Facts',
    religious_comp: 'Religious Composition',
    religion_shares: 'Religion shares',
    explore_economy: 'Explore Economy', explore_people: 'Explore People', explore_provinces: 'Explore Provinces',
    eco_card_title: 'Macroeconomics & Trade',
    eco_card_note: 'GDP growth, inflation, exports, imports, and time-series explorer.',
    people_card_title: 'Society & Welfare',
    people_card_note: 'Poverty rates, unemployment, population growth, and visitor arrivals.',
    prov_card_title: 'Regional Statistics',
    prov_card_note: "Population distribution across Indonesia's 38 provinces with sortable data.",
    view_economy: '→ View Economy page', view_people: '→ View People page', view_provinces: '→ View Provinces page',
    economy_h: 'Economy',
    economy_sub: "Indonesia's macroeconomic performance, national accounts, growth, inflation, and external trade.",
    explorer_h: 'Time-Series Indicator Explorer',
    explorer_sub: 'Select an economic indicator, filter by start year, view the interactive chart and table, and download CSV data.',
    indicator: 'Indicator:', from_year: 'From Year:', download_csv: 'Download CSV',
    trade_summary: 'Latest Year ({y}) Trade Summary',
    th_indicator: 'Indicator', th_value: 'Value', th_source_year: 'Source & Year',
    exports: 'Exports', imports: 'Imports', balance: 'Trade Balance',
    trade_balance: 'Trade Balance (Exports − Imports)',
    computed_from: 'Computed from BPS',
    people_h: 'People & Society',
    hdi_h: 'Human Development Index',
    hdi_category: 'High category (70 to under 80)',
    hdi_note: 'Combines life expectancy, schooling and per-capita expenditure. The index has risen every year from 2022 to 2025.',
    people_sub: 'Demographics, workforce, living standards, poverty, and human development in Indonesia.',
    age_shares_h: 'Population Shares by Age Group',
    age_chart_title: 'Population shares by age group',
    poverty_line_h: 'About the Poverty Line',
    poverty_line_p: 'A person is counted poor when monthly spending per capita falls below the BPS poverty line, about Rp 595,000 in March 2025.',
    poverty_line_src: 'Source: BPS, March 2025',
    regions_h: 'Regions',
    regions_sub: "Population distribution across Indonesia's major island groups.",
    island_breakdown_h: 'Island Group Population Breakdown',
    th_island: 'Island Group', th_pop_million: 'Population (million)', th_share: 'Share (%)', th_hdi: 'HDI 2024', th_poverty: 'Poverty 2024 (%)', th_grdp_pc: 'GDP per capita 2025 (Rp m)', lbl_poverty: 'Poverty (Sep 2024)', lbl_grdp_pc: 'GDP per capita 2025',
    java_note: 'Java alone holds more people than the other island groups combined (56.1 percent of the national total).',
    provinces_h: 'Provinces',
    largest_provinces: 'Largest provinces',
    provinces_sub: "Population, share and human development across Indonesia's 38 provinces.",
    compare_h: 'Compare Two Provinces',
    compare_sub: 'Pick any two provinces and see them side by side.',
    compare_a: 'First province',
    compare_b: 'Second province',
    compare_pick: 'Choose a province...',
    rank_word: 'Rank',
    compare_times: 'has {n}× the population of',
    compare_diff: 'Difference',
    prov_ranking_h: 'Province Ranking by Population',
    prov_chart_title: 'Provinces ranked by population',
    prov_breakdown_h: 'Provincial Population Breakdown', treemap_h: 'Population Treemap', treemap_note: 'Each rectangle is one province, sized by population and shaded by HDI 2024 — the deeper the red, the higher the human development.', treemap_click: 'Click any province to compare it against another.', tilemap_h: 'Province Tile Map', tilemap_source: 'BPS, HDI by province 2024', tilemap_note: 'Each square is one province, placed in its approximate geographic position and shaded by HDI 2024 — the deeper the red, the higher the human development.',
    prov_sort_hint: 'Click column headers (Population, Share, HDI, Poverty, GDP per capita) to sort table data.',
    filter_ph: 'Filter provinces by name…',
    th_province: 'Province', th_population: 'Population',
    sort_pop: 'Click to sort by population', sort_share: 'Click to sort by share',
    sources_h: 'Sources & Methodology',
    sources_sub: 'Official references and statistical methodology for AngkaBangsa.',
    releases_h: 'Latest releases',
    releases_sub: 'The newest official figures behind this site.',
    pub_sources_h: 'Official Publication Sources',
    method_h: 'Methodological Notes',
    method_1: 'Figures are reproduced as published by the sources.',
    method_2: 'Percentages may not sum to 100 because of rounding.',
    method_3: 'The site works fully offline and collects no data about its visitors.'
  },
};

export function t(key) {
  return STR.en[key] || key;
}
