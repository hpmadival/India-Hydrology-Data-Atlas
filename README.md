# India Hydrology Data Atlas

A searchable guide to **open datasets for catchment hydrology in India**. It covers rainfall, streamflow, groundwater, evaporation, terrain, soil, geology, land cover and tools.

**Open it:** https://hpmadival.github.io/india-hydrology-data-atlas/

Each dataset card gives:

- the resolution, period, coverage, format and how to get the data
- **strengths and limitations**, written for Indian and Western Ghats catchments
- a tip on how the dataset helps a catchment study
- starter code for **Python** and, where the data are hosted there, for **Google Earth Engine**
- the reference to cite, with a copy button

You can filter by theme, access type and the **Western Ghats** tag, sort by period or grid size, and download the whole list as a CSV.

The atlas hosts no data; every card links to the original provider. Details were checked in November 2026.

## Add or correct a dataset

All entries are in `assets/datasets.js`. Copy an entry, edit the fields (the comments at the top explain them) and open a pull request, or [open an issue](https://github.com/hpmadival/india-hydrology-data-atlas/issues).

## Files

| File | What it is |
|---|---|
| `index.html` | The atlas page |
| `assets/datasets.js` | The dataset list |
| `assets/atlas.js` | Search, filters, cards and timeline |
| `assets/common.js`, `assets/style.css` | Shared helpers and look (same as the other tools) |

## Publish on GitHub Pages

1. Create a public repository named `india-hydrology-data-atlas` and upload these files.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

## How to cite

> Madival, H. P. (2026). *India Hydrology Data Atlas: a guide to open datasets for catchment hydrology in India.* https://github.com/hpmadival/india-hydrology-data-atlas

Please also cite each dataset you use.

## Related tools

- [Regionalisation Calculator](https://hpmadival.github.io/regionalisation-calculator/)
- [Hydro Gap Fill](https://hpmadival.github.io/hydro-gap-fill/)

## Licence

MIT © 2026 Harshit Prakash Madival
