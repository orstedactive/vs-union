# Sacred Union — Visual Asset Manifest

All artwork is locked to the Sacred Union palette (`#FFF5DF` ivory, `#F3E6CD` cream, `#AD4548` kumkum red, `#D8B98C` sandalwood, `#C4A263` antique gold, `#72845B` botanical green, `#D99A9D` lotus pink, `#59483C` warm dark brown).

| # | Asset | Location / Implementation | Transparency | Aspect / Dimensions | Intended Component & Usage |
|---|-------|---------------------------|--------------|---------------------|----------------------------|
| 1 | Ornamental scratch-card frame | Custom SVG ornamental peacock & lotus border + HTML5 Canvas gold-foil layer (`ScratchCard.tsx`) | True alpha (SVG + Canvas `destination-out`) | Portrait 3:4 | `Scene 03`: Interactive scratch-to-reveal Muhurtham card |
| 2 | Traditional temple doors | `public/assets/temple/temple-door-panel.jpg` (paired & mirrored Left/Right) | Opaque wood panel | 9:16 vertical | `TempleDoors.tsx`: Independent left/right GSAP door opening |
| 3 | Jasmine floral toran | Custom multi-layer vector SVG (`JasmineToran.tsx`) | True alpha (SVG) | Wide horizontal | `TempleEntrance.tsx` & `CoupleIntroduction.tsx`: Swaying jasmine, marigold & mango-leaf garlands |
| 4 | Banana plant & mango-leaf decoration | Custom vector SVG (`BananaPlantDecor.tsx`) + courtyard plants in `temple-entrance.jpg` | True alpha (SVG) | Portrait | `TempleEntrance.tsx`: Symmetrical flanking banana plants |
| 5 | Carved temple pillar | `public/assets/temple/temple-pillar.jpg` | Warm ivory `#FFF5DF` background (`mix-blend-multiply` over ivory/cream) | 9:16 vertical | `TemplePillars.tsx`: Left & right Dravidian pillars with subtle parallax |
| 6 | Hanging brass deepam | Custom vector SVG (`HangingLamps.tsx` + `LampFlame.tsx`) | True alpha (SVG) | Vertical | `OpeningSequence.tsx` & `TempleEntrance.tsx`: Staggered descent, subtle sway, independent flame flicker |
| 7 | Lord Ganesha | `public/assets/ganesha/lord-ganesha.jpg` | Warm ivory `#FFF5DF` background (soft radial mask + `mix-blend-multiply`) | 1:1 square | `GaneshReveal.tsx` & `ClosingSection.tsx`: Auspicious opening & closing blessings |
| 8 | Grand temple entrance | `public/assets/temple/temple-entrance.jpg` | Opaque scene | 16:9 widescreen | `TempleEntrance.tsx`: Primary cinematic Dravidian temple courtyard backdrop |
| 9 | Golden-hour temple & lotus pond landscape | `public/assets/temple/sacred-landscape.jpg` | Opaque scene | 16:9 widescreen | `CoupleIntroduction.tsx`: Dreamy sunlit temple & lotus pond backdrop behind the royal parchment scroll |
| 10 | Evening temple & glowing diyas | `public/assets/temple/night-temple-diyas.jpg` | Opaque scene | 16:9 widescreen | `ClosingSection.tsx`: Night temple pushkarini courtyard lit by glowing diyas in the footer |
| 11 | Watercolor rose corner bouquet | `public/assets/botanical/rose-corner.jpg` | Warm ivory `#FFF5DF` background (`mix-blend-multiply`) | 1:1 square | `OpeningSequence.tsx`: Four-corner realistic watercolor rose & foliage clusters |
