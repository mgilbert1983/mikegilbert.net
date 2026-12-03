# Portfolio archive

Every image from the current Adobe Portfolio site (mikegilbert.net), sorted by category and project:

- `album-design/` — album, single and 7" packaging projects
- `illustration-and-graphic-design/` — logos and branding, album covers, banners, NFT and commission work
- `animation/` — broadcast series layout and background work
- `video/` — video thumbnails; the video links are in `video-links.md`

Files are the largest web size the site serves (mostly 1920 px wide; a few smaller where that is all the site has). They are named `project-01.jpg`, `project-02.jpg` … in the order they appear on each page.

`manifest.json` lists the source of every file. The GitHub Action in `.github/workflows/fetch-portfolio-archive.yml` downloads them; run it again from the Actions tab to fetch anything missing.

This folder is not linked from the site, so it does not change any page. The password-protected animation reel page was not included.
