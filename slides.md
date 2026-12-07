---
theme: default
title: 'Source Cooperative: Data Publishing at Scale'
info: AGU Annual Meeting 2026 · IN21A-07 · Tyler Erickson, Radiant Earth
colorSchema: dark
transition: fade
mdc: true
addons:
  - slidev-addon-source
  - '@alukach/slidev-addon-live-demo'
  - '@alukach/slidev-addon-qrcode'
  - '@alukach/slidev-addon-laser'
themeConfig:
  laserColor: '#EFEBEA'
layout: default
hideLogomark: true
only: live
---

<div class="grid grid-cols-[1.6fr_1fr] gap-12 h-full items-center">
<div>

<p class="eyebrow">AGU Annual Meeting 2026</p>

# Source Cooperative: Data Publishing at Scale

<p class="muted">Tyler Erickson · CTO, Radiant Earth<br>IN21A-07 · Tuesday, 8 December 2026</p>

</div>

<LiveDemo
  class="globe w-full !h-auto aspect-square"
  src="https://ui.source.coop/iframe.html?id=features-home-liveglobe--live-traffic&viewMode=story&globals=appearance%3Adark"
  :bar="false"
  :crop="40"
  :scale="0.5"
  :lazy="false"
/>

</div>

<style>
/* The globe story paints #111111; `lighten` takes the per-channel max with the
   Ink slide behind it, so the backdrop becomes exactly #121A1B and the globe is untouched. */
.globe { mix-blend-mode: lighten; }
</style>

<!--
The globe is live: each arc is a real request hitting data.source.coop right now.
-->

---
hideLogomark: true
only: export
---

<div class="grid grid-cols-[1.6fr_1fr] gap-12 h-full items-center">
<div>

<p class="eyebrow">AGU Annual Meeting 2026</p>

# Source Cooperative: Making Petabyte-Scale Open Data Findable, Accessible, and Durable for Science

<p class="muted">Tyler Erickson · CTO, Radiant Earth<br>IN21A-07 · Tuesday, 8 December 2026</p>

</div>

<div class="flex items-center justify-center">
  <SourceLogo class="w-72" style="color: #EFEBEA" />
</div>

</div>

---
hideLogomark: true
only: live
---

<div class="absolute inset-0">
<LiveDemo src="https://radiant.earth/" :bar="false" :scale="0.64" />
</div>

<!--
- RE is a small nonprofit.
- 2 main activities.
-->

---
hideLogomark: true
only: export
---

<img src="/stills/radiant-earth.png" class="absolute inset-0 w-full h-full object-cover object-top" alt="Radiant Earth home page: Source Cooperative and CNG initiatives" />

<!--
- RE is a small nonprofit.
- 2 main activities.
- Still of radiant.earth above Our Blog (public/stills/radiant-earth.png), captured Dec 6, 2026 at the live slide framing.
-->

---
hideLogomark: true
---

<div class="w-[52%]">

<p class="eyebrow">The problem</p>

# You are a scientist.

<h1 class="mt-6">You created an important dataset.</h1>

<h1 class="mt-6">How do you share it?</h1>

</div>

<figure class="absolute inset-y-0 right-14 my-auto h-fit flex flex-col items-center gap-2">
  <img src="/xkcd-949-file-transfer.png" class="h-[440px] rounded bg-white p-2" alt="xkcd 949, File Transfer: a person on the phone runs through email, FTP, web hosting, file-sharing sites and Dropbox before learning the cousin just drove over with a USB drive" />
  <figcaption class="mono text-[.6rem] opacity-70">xkcd #949 “File Transfer” by Randall Munroe · CC BY-NC 2.5 · xkcd.com/949</figcaption>
</figure>

<!--
Comic: https://xkcd.com/949/ (Sep 2011), image saved to public/xkcd-949-file-transfer.png. License CC BY-NC 2.5 (xkcd.com/license.html): attribution required, non-commercial use.
-->

---
hideLogomark: true
---

<div class="w-[36%]">

<p class="eyebrow">The how</p>

# <span class="whitespace-nowrap">Cloud-native</span> formats tackle the *how*.

<div class="formats">
  <span>COG</span><span>Zarr</span><span>GeoParquet</span><span>STAC</span>
  <span>COPC</span><span>FlatGeobuf</span><span>PMTiles</span>
</div>

<blockquote class="friends">“Friends don't let friends download large datasets”<cite>— me</cite></blockquote>

</div>

<div class="absolute inset-y-0 right-0 w-[60%] overflow-hidden rounded-l" style="border: 1px solid var(--src-line-dark); border-right: 0;">
  <!-- The negative margin (a % of the width) crops the browser bar off the top of the screenshot. -->
  <img src="/AGU_cloud_native.png" class="block w-full" style="margin-top: -9.7%;" alt="AGU26 planner search results for cloud-native" />
</div>

<style>
.formats { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1.5rem; }
.formats span {
  font-family: var(--src-mono); font-size: .9rem; padding: .3rem .7rem;
  border: 1px solid var(--src-line-dark); border-radius: 3px; background: var(--src-ink-2);
}
.friends { margin-top: 1.75rem; padding-left: 1rem; border-left: 3px solid var(--src-line-dark); font-size: 1.25rem; font-style: italic; line-height: 1.35; }
.friends cite { display: block; text-align: right; margin-top: .4rem; font-size: .95rem; font-style: normal; opacity: .7; }
</style>

<!--
The AGU26 planner, searched for "cloud-native" (public/AGU_cloud_native.png).
-->

---

<p class="eyebrow">Findable</p>

# <span class="whitespace-nowrap">Cloud-native</span> formats tackle the *how*. <span class="where-pause">What about the *where*?</span>

<div class="grid grid-cols-2 gap-10 mt-6">
<div class="after-pause">

Storing data in the cloud doesn't, on its own, solve geospatial's data problems.

- **Where** do I find it?
- Can I **reach** it reliably?
- Will it **still be there** next year?

<p class="muted">Too often the answer is a one-off bucket, a bespoke API, or one vendor's walled garden.</p>

</div>
<div v-click class="flex items-center justify-center">
  <SourceLogo class="w-90" style="color: #EFEBEA" />
</div>
</div>

<style>
/* "What about the where?" fades in on its own, a pause after the slide opens. */
.where-pause { animation: after-pause-in .5s ease-out 1s both; }
/* Then the text fades in on its own, a pause after the question. */
.after-pause { animation: after-pause-in .5s ease-out 2.7s both; }
@keyframes after-pause-in { from { opacity: 0; } to { opacity: 1; } }
</style>

<!--
Paraphrasing the Cloud-Native Geospatial guide: cloud storage alone doesn't solve the data problem.
-->

---

# What is Source Cooperative?

<p class="maps-to">A service to put <span class="pair"><span>files</span><i v-click="1">&darr;</i><em v-click="1">objects</em></span> on <span class="pair"><span>the internet</span><i v-click="1">&darr;</i><em v-click="1">object storage</em></span>.</p>

<style>
.maps-to { margin-top: 2.5rem; font-family: var(--src-mono); font-size: 2rem; line-height: 1.3; }
.maps-to .pair { display: inline-flex; flex-direction: column; align-items: center; vertical-align: top; }
.maps-to .pair i, .maps-to .pair em { font-style: normal; font-size: .7em; line-height: 1.3; color: var(--src-mute-on-dark); }
</style>

---
layout: center
---

<blockquote class="pull">
  “Data practitioners should never log into the AWS Console.”
  <cite>Jed Sundwall<span>Executive Director, Radiant Earth</span></cite>
</blockquote>

<style>
.pull {
  margin: 0 !important; padding: 2.5rem 3rem !important; max-width: 54rem;
  font-size: 3rem; line-height: 1.2; font-style: italic;
}
.pull cite {
  display: block; margin-top: 1.5rem; font-style: normal; color: var(--src-mute-on-dark);
  font-family: var(--src-mono); font-size: .9rem; text-transform: uppercase; letter-spacing: .06em;
}
.pull cite span {
  display: block; margin-top: .35rem; text-transform: none; letter-spacing: 0;
  font-family: var(--src-sans); font-size: 1rem;
}
</style>

---
hideLogomark: true
only: live
---

<div class="w-[36%]">

<p class="eyebrow">Source Cooperative</p>

# Publish data of any kind, at any scale

- Format and domain agnostic
- On commodity object storage
- Across several cloud providers

</div>

<!-- The deck's dark color-scheme is inherited by embedded pages; pin them to light. -->
<div class="absolute inset-y-0 right-0 w-[60%]" style="color-scheme: light;">
<DemoReel class="h-full" :demos="[
  { label: 'source.coop', src: 'https://source.coop/', scale: 0.5 },
  { label: 'Data.gov archive', src: 'https://source.coop/harvard-lil/gov-data', scale: 0.5 },
  { label: 'Smithsonian', src: 'https://source.coop/harvard-lil/smithsonian-open-access/3d/002f2567-7384-4027-9b99-bcb7a7e6361e/USNM153798_cranium_-400-150k-1024-low-nondraco.glb', scale: 0.5 },
]" />
</div>

---
hideLogomark: true
only: export
---

<div class="w-[36%]">

<p class="eyebrow">Source Cooperative</p>

# Publish data of any kind, at any scale

- Format and domain agnostic
- On commodity object storage
- Across several cloud providers

<p class="mono text-sm mt-6">source.coop/harvard-lil/gov-data</p>

</div>

<div class="absolute top-1/2 -translate-y-1/2 right-0 w-[60%] overflow-hidden rounded-l" style="border: 1px solid var(--src-line-dark); border-right: 0;">
  <img src="/stills/data-gov-archive.png" class="block w-full" alt="Data.gov Archive product page on Source Cooperative" />
</div>

<!--
Still of source.coop/harvard-lil/gov-data in light mode (public/stills/data-gov-archive.png), captured Dec 3, 2026 at the live slide's page size.
-->

---

<p class="eyebrow">CNG is accessible</p>

# Plain HTTP. Read only what you need.

<div class="grid grid-cols-[1fr_1.6fr] gap-8 mt-4">
<div>

- Data is reachable over plain HTTP(S), or as S3 through `data.source.coop`
- Metadata is kept separate from the data
- Clients read only the bytes they need — no bespoke tooling

</div>
<div>

```sql
-- DuckDB, straight over HTTPS
SELECT count(*)
FROM 'https://data.source.coop/giswqs/nwi/wetlands/AK_Wetlands.parquet';
-- 1649192
```

```python
# Python: GeoPandas, straight over HTTPS
import geopandas as gpd

gdf = gpd.read_parquet(
    "https://data.source.coop/giswqs/nwi/wetlands/DC_Wetlands.parquet")
gdf.groupby("WETLAND_TYPE").ACRES.sum()
# Riverine  7718.0 ...
```

```bash
# Or any S3-compatible tool, anonymously
aws s3 ls --no-sign-request \
  --endpoint-url https://data.source.coop \
  s3://giswqs/nwi/wetlands/
```

</div>
</div>

<!--
The DuckDB and aws commands were run against the live service while drafting (Oct 26, 2026).
The Python example was run Dec 6, 2026; it needs geopandas, pyarrow, fsspec and aiohttp. DC totals: Riverine 7,718 acres, Freshwater Forested/Shrub 2,205, Lake 542, Freshwater Emergent 392, Freshwater Pond 235.
-->

---

<p class="eyebrow">About Source Cooperative</p>

# Source stats

<div class="stats">
  <h3>Curated to publish</h3>
  <div class="stat"><span>Storage</span><b>120 <small>TB</small></b><em>Azure Blob Storage · via AI for Earth</em></div>
  <div class="stat"><span>Storage</span><b>16.7 <small>PB</small></b><em>AWS S3 · via AWS Open Data Program</em></div>
  <h3>Open to consume</h3>
  <div class="stat"><span>Usage (bytes) · Nov 2026</span><b>5.2 <small>PB</small></b><em>transferred from object stores</em></div>
  <div class="stat"><span>Usage (requests) · Nov 2026</span><b>6.78 <small>B</small></b><em>~2,600 per second, on average</em></div>
</div>

<p class="muted mt-4 text-sm">Anyone can read. Approved organizations publish — today, mostly scientific data publishers.</p>

<style>
.stats { margin-top: 1.25rem; display: grid; grid-template-columns: max-content repeat(2, minmax(0, 1fr)); gap: .75rem; align-items: center; }
.stats h3 { margin: 0; font-size: 1.3rem; line-height: 1.3; }
.stat {
  display: flex; flex-direction: column; justify-content: center; gap: .35rem; align-self: stretch;
  background: var(--src-ink-2); border: 1px solid var(--src-line-dark); border-radius: 4px; padding: .9rem 1rem;
}
.stat span { color: var(--src-mute-on-dark); font-family: var(--src-mono); font-size: .8rem; text-transform: uppercase; letter-spacing: .06em; }
.stat b { font-family: var(--src-mono); font-size: 2.6rem; font-weight: 400; line-height: 1.05; letter-spacing: -.02em; }
.stat b small { font-size: 1.25rem; }
.stat em { font-style: normal; font-family: var(--src-mono); font-size: .8rem; line-height: 1.4; color: var(--src-mute-on-dark); }
</style>

<!--
AWS storage and usage: ops-source/source-analytics/stats-auto.yml and reports/monthly/2611-source-monthly.md (generated 2026-12-03).
Storage: CloudWatch BucketSizeBytes, all storage classes, primary bucket us-west-2.opendata.source.coop, 2026-12-01 (16.70 PB; 2.21B objects). Excludes regional replicas and federated / bring-your-own-bucket data.
Usage: CloudWatch for the same bucket, November 2026 (latest full month): 6,782,669,268 requests (GET+HEAD+LIST+errors, 3.2% 4xx); 5,194 TB BytesDownloaded, which includes free same-region transfer (billed internet egress ~3.77 PB).
vs October 2026: requests +47% (4.63B), egress −15% (6.13 PB). Previous slide version used September (2.72B requests, 3.4 PB).
TODO: the Azure number is still from Anthony's CNG 2026 deck (early Oct 2026); the catalog covers only the AWS bucket.
-->

---

<p class="eyebrow">Through data.source.coop</p>

# Daily requests, last 28 days

<!-- clip-path trims a strip of stray text captured along the screenshot's bottom edge. -->
<img src="/source_stats.png" class="absolute inset-x-0 bottom-4 mx-auto h-[370px]" style="clip-path: inset(0 0 0.7% 0)" alt="Daily requests to Source Cooperative, stacked by product, Nov 6 to Dec 3 2026" />

<!--
Source analytics, daily requests by product
- 28 days
- 1.1 B requests
- 4.8 PB data served
- 150k unique IPs
- 198 countries

Most popular data products:
- embeddings
- cloud-free mosaics
- historical weather
-->

---
hideLogomark: true
only: live
---

<div class="w-[36%]">

<p class="eyebrow">FAIR · Interoperable &amp; reusable</p>

# Built-in viewers for <span class="whitespace-nowrap">cloud-native</span> formats

- Source follows <span class="whitespace-nowrap">cloud-native</span> geospatial standards and guides publishers toward best practices
- Format and structure stay the publisher's choice
- Format-specific viewers let you see what's in a product before you write code

</div>

<div class="absolute inset-y-0 right-0 w-[60%]" style="color-scheme: light;">
<DemoReel class="h-full" :demos="[
  { label: 'Parquet', src: 'https://source.coop/giswqs/nwi/wetlands/AK_Wetlands.parquet', scale: 0.6 },
  { label: 'STAC',    src: 'https://source.coop/wildland-almanac/california/catalog.json', scale: 0.6 },
  { label: 'PMTiles', src: 'https://source.coop/protomaps/openstreetmap/v4.pmtiles', scale: 0.6 },
  { label: 'COG',     src: 'https://source.coop/portolan-mirrors/global-surface-water/occurrence/occurrence-overview.tif', scale: 0.6 },
  { label: 'Zarr',    src: 'https://source-cooperative.github.io/zarr-viewer/', scale: 0.6 },
]" />

</div>

<!--
Each of these is a dataset you could use in a demo tomorrow.
-->

---
hideLogomark: true
only: export
---

<div class="w-[36%]">

<p class="eyebrow">FAIR · Interoperable &amp; reusable</p>

# Built-in viewers for <span class="whitespace-nowrap">cloud-native</span> formats

Format-specific viewers let you see what's in a product before you write code.

</div>

<!-- The negative margin (a % of the width) crops the demo tab bar off the top of the screenshot. -->
<div class="absolute top-1/2 -translate-y-1/2 right-0 w-[60%] overflow-hidden" style="aspect-ratio: 1886 / 1664;">
  <img src="/zarr_viewer.png" class="block w-full" style="margin-top: -5.3%;" alt="Source Cooperative's Zarr viewer showing an HRRR forecast of precipitable water" />
</div>

<!--
Each of these is a dataset you could use in a demo tomorrow.
Still of the Zarr viewer (public/zarr_viewer.png): dynamical/noaa-hrrr-forecast-48-hour, precipitable water, init 2026-12-03 18:00Z, +47 h.
-->

---
layout: center
class: source-bone text-center
hideLogomark: true
hide: true
---

<p class="eyebrow">FAIR · Accessible</p>

# The data proxy

<p class="muted">data.source.coop</p>

---
clicks: 2
---

<p class="eyebrow">Accessible</p>

# Architecture

<ArchitectureDiagram :highlight="$clicks === 1 ? 'top' : $clicks === 2 ? 'bottom' : undefined" />

<!--
Two services: source.coop (Next.js UI + metadata API, backed by DynamoDB) and data.source.coop (the data proxy).
The proxy asks the source.coop API where a product's data lives, then reads/writes the object storage backend directly.
-->

---
only: live
---

<p class="eyebrow">Source Data Proxy</p>

# Fast everywhere, at the edge

<!-- Same flow position as the Architecture slide, so the bottom row lines up; bullets sit in the empty top area. -->
<div class="relative">
<ArchitectureDiagram bottom-only />
<div class="absolute inset-x-0 top-0">

- Written in Rust, compiled to WASM, running on Cloudflare Workers
- Serverless, no cold start
- Serves data close to the user, with HTTP/3
- `object_store` behind a reusable `multistore` layer

</div>
</div>

<!--
From Anthony's proxy-rewrite slides. Bursty traffic: 20 to 5000 RPS.
-->

---
hideLogomark: true
only: live
---

<div class="w-[36%]">

<p class="eyebrow">For publishers</p>

# Know who uses your data

Publishers want to know:

- How many people use my product?
- Where are they?
- Which parts are they reading?

<p class="muted mt-4">The proxy logs each request; analytics run on Cloudflare Workers Analytics Engine.</p>

</div>

<div class="absolute inset-y-0 right-0 w-[60%]" style="color-scheme: light;">
<LiveDemo class="h-full" src="https://source.coop/tge-labs/aef" :scale="0.5" url />
</div>

<!--
AlphaEarth Foundations Satellite Embedding Dataset (tge-labs/aef): the Analytics card is bottom right.
-->

---
hideLogomark: true
only: export
---

<div class="w-[36%]">

<p class="eyebrow">For publishers</p>

# Know who uses your data

Publishers want to know:

- How many people use my product?
- Where are they?
- Which parts are they reading?

<p class="muted mt-4">The proxy logs each request; analytics run on Cloudflare Workers Analytics Engine.</p>

<p class="mono text-sm mt-4">source.coop/tge-labs/aef</p>

</div>

<figure class="absolute inset-y-0 right-14 my-auto h-fit flex flex-col items-center gap-2">
  <img src="/stills/aef-analytics.png" class="h-[400px] rounded" alt="Analytics card for the AlphaEarth Foundations Satellite Embedding Dataset on Source Cooperative: requests, data served and countries over 28 days" />
  <figcaption class="mono text-xs opacity-70">AlphaEarth Foundations Satellite Embedding Dataset · 28 days</figcaption>
</figure>

<!--
Still of the Analytics card on source.coop/tge-labs/aef (public/stills/aef-analytics.png), captured Dec 6, 2026: 226,576,960 requests, 346 TB served, 88 countries, Nov 10 to Dec 7, 2026.
-->

---
hideLogomark: true
only: live
---

<div class="w-[36%]">

<p class="eyebrow">Accessible</p>

# Bring your own bucket

- Register your own **S3**, **Azure** or **GCS** buckets
- Get Source's viewers, auth and analytics on data you already host
- The proxy sits in front of any S3-compatible storage, so the platform isn't captive to one vendor

</div>

<div class="absolute inset-y-0 right-0 w-[60%]" style="color-scheme: light;">
<DemoReel class="h-full" :demos="[
  { label: 'AWS S3', src: 'https://ui.source.coop/iframe.html?id=features-settings-data-connections-dataconnectionform--edit-with-stored-key&viewMode=story&globals=appearance%3Alight', scale: 0.6 },
  { label: 'Azure Blob Storage', src: 'https://ui.source.coop/iframe.html?id=features-settings-data-connections-dataconnectionform--azure&viewMode=story&globals=appearance%3Alight', scale: 0.6 },
  { label: 'GCS', src: 'https://ui.source.coop/iframe.html?id=features-settings-data-connections-dataconnectionform--google-cloud&viewMode=story&globals=appearance%3Alight', scale: 0.6 },
]" />
</div>

---
only: live
---

<p class="eyebrow">Security</p>

# No long-lived keys

<div class="grid grid-cols-[1fr_1.6fr] gap-8 mt-4">
<div>

- People read data with the cloud tooling they already use
- Short-lived, scoped credentials are brokered on the fly with **OIDC** and **STS**
- An STS-like endpoint at `data.source.coop/.sts`
- ID tokens can come from Source, GitHub, …

<p class="muted mt-4">Easy and safe by default.</p>

</div>
<div>

```yaml
# GitHub Actions: OIDC → temporary credentials
- name: Sign in to Source Cooperative as your-org--nightly-sync
  uses: aws-actions/configure-aws-credentials@v6
  with:
    role-to-assume: arn:aws:iam::your-org--nightly-sync:role/FullAccess
    audience: https://data.source.coop
    sts-endpoint: https://data.source.coop/.sts
    aws-region: us-west-2
```

</div>
</div>

---
hideLogomark: true
---

<div class="w-[36%]">

<p class="eyebrow">Open source</p>

# Source Cooperative is open source

The platform, the data proxy and the format viewers are developed in the open on GitHub.

<p class="mono text-sm mt-6"><a href="https://github.com/orgs/source-cooperative/repositories">github.com/source-cooperative</a></p>

</div>

<a class="absolute inset-y-0 right-0 w-[60%] block overflow-hidden rounded-l" style="border: 1px solid var(--src-line-dark); border-right: 0;" href="https://github.com/orgs/source-cooperative/repositories" target="_blank">
  <img src="/github-source-cooperative-repos.png" class="w-full h-full object-cover object-left-top" alt="Source Cooperative repositories on GitHub" />
</a>

<!--
Screenshot of github.com/orgs/source-cooperative/repositories, taken Nov 4, 2026 (GitHub doesn't allow iframing).
-->

---
hideLogomark: true
only: live
---

<div class="w-[36%]">

<p class="eyebrow">Data conversion</p>

# Portolan

Convert traditional geospatial datasets into <span class="whitespace-nowrap">cloud-native</span> geospatial formats

<p class="muted">Project supported by Radiant Earth</p>

<div class="mono text-sm mt-6 flex flex-col gap-2">
  <a href="https://www.portolan-sdi.org/">portolan-sdi.org</a>
  <a href="https://github.com/portolan-sdi/portolan-data/issues"><span class="whitespace-nowrap">github.com/portolan-sdi/</span><wbr><span class="whitespace-nowrap">portolan-data/issues</span></a>
</div>

</div>

<div class="absolute inset-y-0 right-0 w-[60%]">
<LiveDemo class="h-full" src="https://www.portolan-sdi.org/" :scale="0.5" url />
</div>

---
hideLogomark: true
only: export
---

<div class="w-[36%]">

<p class="eyebrow">Data conversion</p>

# Portolan

Convert traditional geospatial datasets into <span class="whitespace-nowrap">cloud-native</span> geospatial formats

<p class="muted">Project supported by Radiant Earth</p>

<div class="mono text-sm mt-6 flex flex-col gap-2">
  <a href="https://www.portolan-sdi.org/">portolan-sdi.org</a>
  <a href="https://github.com/portolan-sdi/portolan-data/issues"><span class="whitespace-nowrap">github.com/portolan-sdi/</span><wbr><span class="whitespace-nowrap">portolan-data/issues</span></a>
</div>

</div>

<div class="absolute inset-y-0 right-0 w-[60%] overflow-hidden rounded-l" style="border: 1px solid var(--src-line-dark); border-right: 0;">
  <img src="/stills/portolan-sdi.png?v=2" class="w-full h-full object-cover object-left-top" alt="Portolan website home page" />
</div>

<!--
Still of portolan-sdi.org in light mode (public/stills/portolan-sdi.png), captured Dec 6, 2026 at the live slide's page size.
-->

---
hideLogomark: true
only: live
---

<div class="w-[36%]">

<p class="eyebrow">Portolan</p>

# Request a dataset

Open a GitHub issue naming the dataset, its publisher, source and license.

Example: **OpenElections**, US election results, requested for US election data analysis.

<p class="mono text-sm mt-6"><a href="https://github.com/portolan-sdi/portolan-data/issues/78">portolan-data/issues/78</a></p>

</div>

<a class="absolute inset-y-0 right-0 w-[60%] block overflow-hidden rounded-l" style="border: 1px solid var(--src-line-dark); border-right: 0;" href="https://github.com/portolan-sdi/portolan-data/issues/78" target="_blank">
  <img src="/portolan-data-issue-78.png" class="w-full h-full object-cover object-left-top" alt="Portolan dataset request for OpenElections on GitHub" />
</a>

<!--
Screenshot of github.com/portolan-sdi/portolan-data/issues/78, taken Nov 4, 2026 (GitHub doesn't allow iframing).
-->

---

<p class="eyebrow">Governance</p>

# Why choose Source?

<div class="grid grid-cols-3 gap-5 mt-8">
<div class="card">

### Nonprofit incentives

Operated by Radiant Earth, a nonprofit, for the long-term public interest.

</div>
<div class="card">

### Vendor-neutral

Commodity object storage across providers, behind one S3-compatible interface.

</div>
<div class="card">

### No lock-in

Open source software, open standard formats, stable URLs.

</div>
</div>

<p class="mt-8 text-lg">Governance decides whether large open datasets survive. That's why publishers and users can trust that the data will stay accessible and durable.</p>

---
hideLogomark: true
---

<div class="grid grid-cols-[1.7fr_1fr] gap-10 h-full items-center">
<div>

# Takeaways

<div class="takeaways">
  <div><h3>Data users</h3><p>Access more than 16 PB of public data products on Source Cooperative</p></div>
  <div><h3>Data producers</h3><p>Reach out if you want to publish new datasets</p></div>
  <div><h3>Portolan</h3><p>Convert traditional geospatial data to <span class="whitespace-nowrap">cloud-native</span> geospatial formats</p></div>
</div>

</div>
<div class="text-center">

<SourceLogo class="w-56 mx-auto mb-6" style="color: #EFEBEA" />

# Thank you

<p class="muted">Questions?</p>

<p class="mono"><a href="mailto:hello@source.coop">hello@source.coop</a></p>

<div class="flex justify-center mt-4">
  <DeckQRCode url="https://tylere.github.io/AGU26-Source-Cooperative/" :size="120" />
</div>

<p class="muted text-sm mt-2">These slides</p>

</div>
</div>

<style>
.takeaways { margin-top: 1.25rem; display: flex; flex-direction: column; gap: .8rem; }
.takeaways > div {
  background: var(--src-ink-2); border: 1px solid var(--src-line-dark); border-left: 3px solid var(--src-bone);
  border-radius: 4px; padding: .75rem 1.25rem;
}
.takeaways h3 { margin: 0 0 .25rem; font-size: 1.15rem; line-height: 1.3; font-weight: 700; }
.takeaways p { margin: 0; font-size: 1.15rem; line-height: 1.35; }
</style>
