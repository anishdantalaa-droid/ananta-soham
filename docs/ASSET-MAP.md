# Page-to-asset map

Every portfolio photo on the site was taken from `Ananta Soham Portfolio .pdf` (Canva export, 17 pages).
Each one was cropped exactly as it is framed on its PDF page, from a 450 dpi render, so the PDF's rotation and cropping are kept.
To replace a photo with the original file, save it over `src/assets/portfolio/<file>.jpg` with the same name, or point `file` at a new name in `src/data/site.ts`.

**Source** is `photo` when the PDF holds a normal camera image, and `screenshot` when the PDF's embedded image is a phone or tablet screenshot (app chrome, black bars or rotated). Screenshot-sourced photos are lower quality, and the studio should confirm each one is its own work and swap in the original.

| File | PDF page | Gallery | Featured | Source | PDF image | Native px | Exported px | Notes |
|---|---|---|---|---|---|---|---|---|
| `p05-1` | 5 | Wedding: Crimson drapes & chandeliers |  | screenshot | obj 324 | 1093×820 | 1093×971 |  |
| `p05-2` | 5 | Wedding: Crimson drapes & chandeliers |  | screenshot | obj 696 | 820×1093 | 1093×828 |  |
| `p05-3` | 5 | Wedding: Crimson drapes & chandeliers |  | screenshot | obj 699 | 615×820 | 763×820 |  |
| `p05-4` | 5 | Wedding: Crimson drapes & chandeliers |  | screenshot | obj 693 | 1024×1366 | 1366×874 |  |
| `p05-5` | 5 | Wedding: Crimson drapes & chandeliers | yes | screenshot | obj 690 | 1024×1366 | 1366×870 |  |
| `p06-1` | 6 | Wedding: A garden mandap after dark |  | photo | obj 337 | 888×1330 | 1289×1246 |  |
| `p06-2` | 6 | Wedding: A garden mandap after dark |  | photo | obj 722 | 1210×908 | 1210×917 |  |
| `p06-3` | 6 | Wedding: A garden mandap after dark |  | photo | obj 725 | 605×807 | 750×807 |  |
| `p06-4` | 6 | Wedding: A garden mandap after dark | yes | photo | obj 719 | 1410×940 | 1410×819 |  |
| `p06-5` | 6 | Wedding: A garden mandap after dark |  | photo | obj 716 | 905×1357 | 1357×1167 |  |
| `p07-1` | 7 | Wedding: Daylight & pink garlands |  | photo | obj 351 | 908×1210 | 1210×1167 |  |
| `p07-2` | 7 | Wedding: Daylight & pink garlands |  | screenshot | obj 751 | 645×1398 | 1398×1136 |  |
| `p07-3` | 7 | Wedding: Daylight & pink garlands |  | photo | obj 754 | 605×807 | 707×807 |  |
| `p07-4` | 7 | Wedding: Daylight & pink garlands |  | screenshot | obj 748 | 903×1958 | 1958×1253 |  |
| `p07-5` | 7 | Wedding: Daylight & pink garlands | yes | photo | obj 745 | 1369×941 | 1369×872 |  |
| `p08-1` | 8 | Wedding: The rose canopy |  | photo | obj 365 | 1024×683 | 1024×953 |  |
| `p08-2` | 8 | Wedding: The rose canopy |  | photo | obj 780 | 1536×1025 | 1536×1137 |  |
| `p08-3` | 8 | Wedding: The rose canopy |  | photo | obj 783 | 683×1024 | 898×1024 |  |
| `p08-4` | 8 | Wedding: The rose canopy |  | photo | obj 777 | 1536×1025 | 1536×981 |  |
| `p08-5` | 8 | Wedding: The rose canopy | yes | photo | obj 774 | 1536×1025 | 1536×924 |  |
| `p09-1` | 9 | Sangeet: Arches in black & ivory |  | photo | obj 816 | 615×820 | 820×729 |  |
| `p09-2` | 9 | Sangeet: Arches in black & ivory |  | screenshot | obj 810 | 774×1678 | 1621×1228 |  |
| `p09-3` | 9 | Sangeet: Arches in black & ivory |  | screenshot | obj 813 | 387×839 | 780×839 |  |
| `p09-4` | 9 | Sangeet: Arches in black & ivory |  | photo | obj 807 | 960×1280 | 1280×880 |  |
| `p09-5` | 9 | Sangeet: Arches in black & ivory | yes | photo | obj 804 | 1800×1200 | 1800×1233 |  |
| `p10-1` | 10 | Cocktail: Champagne & pampas |  | photo | obj 847 | 1639×1229 | 1364×1213 |  |
| `p10-2` | 10 | Cocktail: Champagne & pampas |  | photo | obj 842 | 1639×1229 | 1621×1228 |  |
| `p10-3` | 10 | Cocktail: Champagne & pampas |  | photo | obj 839 | 2420×1815 | 1128×1213 |  |
| `p10-4` | 10 | Cocktail: Champagne & pampas | yes | photo | obj 839 | 2420×1815 | 2099×1443 |  |
| `p10-5` | 10 | Cocktail: Champagne & pampas |  | photo | obj 836 | 1366×1024 | 1366×936 |  |
| `p11-1` | 11 | Engagement: Ivory, greenery & carved wood |  | screenshot | obj 877 | 516×1119 | 1119×995 |  |
| `p11-2` | 11 | Engagement: Ivory, greenery & carved wood |  | screenshot | obj 871 | 645×1398 | 1398×1059 |  |
| `p11-3` | 11 | Engagement: Ivory, greenery & carved wood |  | screenshot | obj 874 | 387×839 | 780×839 |  |
| `p11-4` | 11 | Engagement: Ivory, greenery & carved wood | yes | photo | obj 866 | 2688×1512 | 2100×1344 |  |
| `p11-5` | 11 | Engagement: Ivory, greenery & carved wood |  | photo | obj 866 | 2688×1512 | 2111×1344 |  |
| `p12-1` | 12 | Pellikuthuru: Berry blooms on green |  | photo | obj 908 | 998×1497 | 1364×1213 |  |
| `p12-2` | 12 | Pellikuthuru: Berry blooms on green |  | screenshot | obj 902 | 645×1398 | 1398×1059 |  |
| `p12-3` | 12 | Pellikuthuru: Berry blooms on green |  | screenshot | obj 905 | 387×839 | 780×839 |  |
| `p12-4` | 12 | Pellikuthuru: Berry blooms on green |  | screenshot | obj 899 | 903×1958 | 1958×1339 |  |
| `p12-5` | 12 | Pellikuthuru: Berry blooms on green | yes | photo | obj 896 | 1028×1285 | 1285×880 |  |
| `p13-1` | 13 | Haldi/Mehendi: A pastel garden |  | photo | obj 933 | 423×584 | 584×519 |  |
| `p13-2` | 13 | Haldi/Mehendi: A pastel garden |  | screenshot | obj 927 | 1640×1229 | 1621×1228 |  |
| `p13-3` | 13 | Haldi/Mehendi: A pastel garden |  | photo | obj 930 | 424×596 | 554×596 |  |
| `p13-4` | 13 | Haldi/Mehendi: A pastel garden | yes | photo | obj 924 | 1286×1714 | 1714×1253 |  |
| `p13-5` | 13 | Haldi/Mehendi: A pastel garden |  | photo | obj 921 | 972×1728 | 1728×1118 |  |
| `p14-1` | 14 | Haldi/Mehendi: Marigold & banana leaf |  | screenshot | obj 964 | 603×1311 | 1311×1166 | Instagram post from another account (wishtelia_bymanvitha) |
| `p14-2` | 14 | Haldi/Mehendi: Marigold & banana leaf |  | screenshot | obj 958 | 774×1678 | 1621×1228 | Instagram post from another account (Rizwan Ahmedia Furniture Hussaini) |
| `p14-3` | 14 | Haldi/Mehendi: Marigold & banana leaf |  | photo | obj 961 | 320×399 | 371×399 | very low resolution |
| `p14-4` | 14 | Haldi/Mehendi: Marigold & banana leaf |  | screenshot | obj 955 | 903×1958 | 1979×1447 |  |
| `p14-5` | 14 | Haldi/Mehendi: Marigold & banana leaf | yes | photo | obj 952 | 564×423 | 564×365 | very low resolution |
| `p15-1` | 15 | Birthday: A lilac wonderland |  | photo | obj 995 | 935×1402 | 1364×1213 |  |
| `p15-2` | 15 | Birthday: A lilac wonderland |  | photo | obj 989 | 1233×822 | 1233×934 |  |
| `p15-3` | 15 | Birthday: A lilac wonderland |  | photo | obj 992 | 918×1377 | 1128×1213 |  |
| `p15-4` | 15 | Birthday: A lilac wonderland |  | photo | obj 986 | 1313×875 | 1313×1092 |  |
| `p15-5` | 15 | Birthday: A lilac wonderland | yes | photo | obj 983 | 2025×1350 | 2025×1182 |  |

## Brand artwork

| File | Source |
|---|---|
| `src/assets/brand/monogram-ivory.png`, `wordmark-ivory.png`, `lockup-ivory.png` | Page 1, the original transparent logo artwork (PDF image obj 629, 1925×2338 with its alpha mask), split into monogram, wordmark and full lock-up |
| `src/assets/brand/*-wine.png` | The same artwork recoloured to burgundy #581D2C for cream sections |
| `public/brand/wine-paper.webp` | Page 1 background texture (obj 626), used on dark sections |
| `public/brand/leaf-shadow.webp` | Leaf-shadow overlay from the cream pages (obj 647), used lightly on cream sections |
| `public/og.jpg` | Social-sharing image made from the logo, the texture and `p06-4` |
| `public/favicon.png`, `apple-touch-icon.png`, `icon-512.png` | Monogram on deep wine |

## Not used

- Page 2: planner and print mood-board images (styling references, not completed projects).
- Pages 3, 4, 16, 17: text and texture only (the text is used on the Studio and Get in touch pages). The Instagram QR code on page 17 is replaced by a direct link.
- Page 14 has no palette swatches in the PDF, so its gallery shows none.

## Needs the studio's confirmation before launch

1. **Page 14 (Marigold & banana leaf):** `p14-2` comes from an Instagram post by another account (Rizwan Ahmedia Furniture Hussaini) and `p14-1` from a post by wishtelia_bymanvitha. Confirm these show the studio's own work, or credit the collaborators, or replace them. Several page 14 images are also very low resolution.
2. **All `screenshot` rows above:** confirm they are the studio's events and replace them with the original photos when possible.
3. **Client names visible in signage** (welcome boards on pages 6, 7, 9, 11, 12, 13 and 15): confirm the families are happy to appear.
