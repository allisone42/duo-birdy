# Asset Attribution

This file tracks candidate bird media for `duo-birdy`.

Checked on: `2026-04-24`

Notes:
- These are shortlist candidates that appear reusable in commercial projects based on the license shown on the source page.
- Re-check each source page before shipping, especially if you later swap files.
- `CC BY` and `CC BY-SA` require attribution.
- `CC BY-SA` may require you to share adaptations under the same or a compatible license.
- Public-domain / `CC0` files are the easiest operationally.

## Suggested shortlist

| Bird | Image | Image author | Image license | Sound | Sound author | Sound license |
|---|---|---|---|---|---|---|
| Robin | [European robin (00500).jpg](https://commons.wikimedia.org/wiki/File:European_robin_(00500).jpg) | Rhododendrites | CC BY-SA 4.0 | [Erithacus rubecula - European Robin XC124862.ogg](https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_-_European_Robin_XC124862.ogg) | Dan Stowell | CC BY-SA 3.0 |
| Blackbird | [The Common Blackbird.jpg](https://commons.wikimedia.org/wiki/File:The_Common_Blackbird.jpg) | MarianaLindstedt | CC BY-SA 4.0 | [Turdus merula - Common Blackbird XC125792.ogg](https://commons.wikimedia.org/wiki/File:Turdus_merula_-_Common_Blackbird_XC125792.ogg) | Dan Stowell | CC BY-SA 3.0 |
| Blue Tit | [Eurasian blue tit with blue.JPG](https://commons.wikimedia.org/wiki/File:Eurasian_blue_tit_with_blue.JPG) | HTO | Public domain | [Cyanistes caeruleus - Eurasian Blue Tit XC125793.ogg](https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_-_Eurasian_Blue_Tit_XC125793.ogg) | Dan Stowell | CC BY-SA 3.0 |
| Great Tit | [Kohlmeise (54236143544).jpg](https://commons.wikimedia.org/wiki/File:Kohlmeise_(54236143544).jpg) | Ralf Huges | CC BY 2.0 | [Parus major.ogg](https://commons.wikimedia.org/wiki/File:Parus_major.ogg) | Oona Raisanen (Mysid) | Public domain |
| Wren | [Eurasian Wren.jpg](https://commons.wikimedia.org/wiki/File:Eurasian_Wren.jpg) | Mildeep | CC BY-SA 4.0 | [Troglodytes troglodytes.ogg](https://commons.wikimedia.org/wiki/File:Troglodytes_troglodytes.ogg) | Sogning Norway | Public domain |
| Goldfinch | [European goldfinch.jpg](https://commons.wikimedia.org/wiki/File:European_goldfinch.jpg) | Vondemwalde | CC BY-SA 4.0 | [European Goldfinch (Carduelis carduelis) (W1CDR0001491 BD15).ogg](https://commons.wikimedia.org/wiki/File:European_Goldfinch_(Carduelis_carduelis)_(W1CDR0001491_BD15).ogg) | Aubrey John Williams / British Library Board | CC BY-SA 4.0 |
| Greenfinch | [Greenfinch PT.jpg](https://commons.wikimedia.org/wiki/File:Greenfinch_PT.jpg) | Joao Manuel Lemos Lima | CC BY 4.0 | [Carduelis chloris.ogg](https://commons.wikimedia.org/wiki/File:Carduelis_chloris.ogg) | Vladimir Yu. Arkhipov | CC BY-SA 3.0 |
| Chaffinch | [Common chaffinch.jpg](https://commons.wikimedia.org/wiki/File:Common_chaffinch.jpg) | Alexis Lours | CC BY 4.0 | [Fringilla coelebs.ogg](https://commons.wikimedia.org/wiki/File:Fringilla_coelebs.ogg) | Oona Raisanen (Mysid) | Public domain |
| Song Thrush | [Song thrush on my lawn.jpg](https://commons.wikimedia.org/wiki/File:Song_thrush_on_my_lawn.jpg) | Siduduziwe Nxumalo | CC BY 4.0 | [Turdus philomelos.ogg](https://commons.wikimedia.org/wiki/File:Turdus_philomelos.ogg) | Daniel71953 | CC BY-SA 4.0 |
| Mistle Thrush | [Dubbeltrast Mistle Thrush (20341903212).jpg](https://commons.wikimedia.org/wiki/File:Dubbeltrast_Mistle_Thrush_(20341903212).jpg) | Asa Berndtsson | CC BY 2.0 | [Mistle Thrush (Turdus viscivorus) (W1CDR0000636 BD11).ogg](https://commons.wikimedia.org/wiki/File:Mistle_Thrush_(Turdus_viscivorus)_(W1CDR0000636_BD11).ogg) | British Library source | CC BY-SA 4.0 |
| Starling | [Common starling (50217713462).jpg](https://commons.wikimedia.org/wiki/File:Common_starling_(50217713462).jpg) | hedera.baltica | CC BY-SA 2.0 | [Sturnus vulgaris.ogg](https://commons.wikimedia.org/wiki/File:Sturnus_vulgaris.ogg) | Vladimir Yu. Arkhipov | CC BY-SA 3.0 |
| Redstart | [Phoenicurus phoenicurus (139589).jpg](https://commons.wikimedia.org/wiki/File:Phoenicurus_phoenicurus_(139589).jpg) | Jens Enemark | CC0 | [Phoenicurus phoenicurus.ogg](https://commons.wikimedia.org/wiki/File:Phoenicurus_phoenicurus.ogg) | Oona Raisanen (Mysid) | Public domain |

## Bundle checklist

When you actually import a chosen file into the app, copy one row into a final section like this:

```md
## Bundled assets

### robin-image-1
- File: `assets/birds/robin_1.jpg`
- Source: https://commons.wikimedia.org/wiki/File:European_robin_(00500).jpg
- Title: `European robin (00500).jpg`
- Author: `Rhododendrites`
- License: `CC BY-SA 4.0`
- Credit line: `Rhododendrites / Wikimedia Commons / CC BY-SA 4.0`

### robin-audio-1
- File: `assets/birds/robin_song_1.ogg`
- Source: https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_-_European_Robin_XC124862.ogg
- Title: `Erithacus rubecula - European Robin XC124862.ogg`
- Author: `Dan Stowell`
- License: `CC BY-SA 3.0`
- Credit line: `Dan Stowell / Wikimedia Commons / CC BY-SA 3.0`

## Bundled assets

### robin-image-1
- File: `assets/birds/robin_1.jpg`
- Source: https://commons.wikimedia.org/wiki/File:European_robin_(00500).jpg
- Title: `European robin (00500).jpg`
- Author: `Rhododendrites`
- License: `CC BY-SA 4.0`
- Credit line: `Rhododendrites / Wikimedia Commons / CC BY-SA 4.0`

### robin-audio-1
- File: `assets/birds/robin_song_1.ogg`
- Source: https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_-_European_Robin_XC124862.ogg
- Title: `Erithacus rubecula - European Robin XC124862.ogg`
- Author: `Dan Stowell`
- License: `CC BY-SA 3.0`
- Credit line: `Dan Stowell / Wikimedia Commons / CC BY-SA 3.0`

### blackbird-image-1
- File: `assets/birds/blackbird_1.jpg`
- Source: https://commons.wikimedia.org/wiki/File:The_Common_Blackbird.jpg
- Title: `The Common Blackbird.jpg`
- Author: `MarianaLindstedt`
- License: `CC BY-SA 4.0`
- Credit line: `MarianaLindstedt / Wikimedia Commons / CC BY-SA 4.0`

### blackbird-audio-1
- File: `assets/birds/blackbird_song_1.ogg`
- Source: https://commons.wikimedia.org/wiki/File:Turdus_merula_-_Common_Blackbird_XC125792.ogg
- Title: `Turdus merula - Common Blackbird XC125792.ogg`
- Author: `Dan Stowell`
- License: `CC BY-SA 3.0`
- Credit line: `Dan Stowell / Wikimedia Commons / CC BY-SA 3.0`

### blue-tit-image-1
- File: `assets/birds/blue_tit_1.jpg`
- Source: https://commons.wikimedia.org/wiki/File:Eurasian_blue_tit_with_blue.JPG
- Title: `Eurasian blue tit with blue.JPG`
- Author: `HTO`
- License: `Public domain`
- Credit line: `HTO / Wikimedia Commons / Public domain`

### blue-tit-audio-1
- File: `assets/birds/blue_tit_song_1.ogg`
- Source: https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus_-_Eurasian_Blue_Tit_XC125793.ogg
- Title: `Cyanistes caeruleus - Eurasian Blue Tit XC125793.ogg`
- Author: `Dan Stowell`
- License: `CC BY-SA 3.0`
- Credit line: `Dan Stowell / Wikimedia Commons / CC BY-SA 3.0`

### great-tit-image-1
- File: `assets/birds/great_tit_1.jpg`
- Source: https://commons.wikimedia.org/wiki/File:Kohlmeise_(54236143544).jpg
- Title: `Kohlmeise (54236143544).jpg`
- Author: `Ralf Hüsges`
- License: `CC BY 2.0`
- Credit line: `Ralf Hüsges / Wikimedia Commons / CC BY 2.0`
- Notes: `Bundled as a 1024px thumbnail from the Wikimedia file page after the original file hit rate limits.`

### great-tit-audio-1
- File: `assets/birds/great_tit_song_1.mp3`
- Source: https://commons.wikimedia.org/wiki/File:Parus_major.ogg
- Title: `Parus major.ogg`
- Author: `Oona Raisanen (Mysid)`
- License: `Public domain`
- Credit line: `Oona Raisanen (Mysid) / Wikimedia Commons / Public domain`
- Notes: `Bundled from Wikimedia's generated MP3 transcode of the public-domain original.`
```
