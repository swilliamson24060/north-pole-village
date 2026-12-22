# Asset credits

Photographed PBR materials from Poly Haven, distributed under CC0:

- Weathered Brown Planks: https://polyhaven.com/a/weathered_brown_planks — Dimitrios Savva and Rico Cilliers.
- Stone Wall: https://polyhaven.com/a/stone_wall
- Snow 02: https://polyhaven.com/a/snow_02

Three.js r170 and selected addons: https://threejs.org/ — MIT license. The license is included in vendor/LICENSE.

Workshop architecture, foliage geometry, carved details, canvas patterns, and workshop ambience were created for this project.


## Rebuilt fireplace

Additional photographed PBR material maps from Poly Haven (CC0):

- Fine Grained Wood: https://polyhaven.com/a/fine_grained_wood
- Knitted Fleece: https://polyhaven.com/a/knitted_fleece
- Medieval Red Brick: https://polyhaven.com/a/medieval_red_brick
- Bark Brown 01: https://polyhaven.com/a/bark_brown_01
- Rock Face 04: https://polyhaven.com/a/rock_face_04

Fire shader and profile adapted from mattatz/THREE.Fire: https://github.com/mattatz/THREE.Fire — MIT; copyright and license in models/fireplace/FIRE-LICENSE.

Fireplace meshes, fitted weathered masonry, oak mantel, ironwork, stockings, and decorations were authored for this project. Fir-spray alpha texture was generated with OpenAI ImageGen. The approved concept board is art direction rather than an in-game capture.


## Wreath, wrapping room, and approach

The wreath, pinecones, velvet bow, four package meshes, trestle conveyor, and riven paving were authored for this project and exported from Blender. Additional use of the Poly Haven CC0 material maps listed above: Fine Grained Wood, Knitted Fleece, Bark Brown 01, and Rock Face 04. Woodland wrapping artwork and the fir-spray alpha texture were generated with OpenAI ImageGen. The subtle belt weave and maker’s plate were drawn locally for the scene. Native source: crafted-village-details.blend in the project folder.


## Interior composition revision

Pale oak floor uses the Poly Haven Fine Grained Wood CC0 maps listed above, with an in-engine material color treatment. Mottled plaster, labels, floorboard geometry, enamel pendants, wrapping tools, delivery chute and crate, clock, nutcrackers, snow globe, tea corner, and paper stars were created locally for the project. Framed prints reuse the generated woodland wrapping artwork. The wreath ribbon was remodeled as matte velvet with open loops and fork-cut tails.


## Workshop shell and courtyard revision

Curved gables, perforated roof skins, chimney collar and flashing, courtyard door and stone path, book cabinet, guestbook, reading lamp, coat bench, boots, coat tree and scarves were modeled locally for this project. These continue to use the locally bundled CC0 surface maps and project-authored canvas materials listed above.


The refined hall bench uses the same Poly Haven Knitted Fleece CC0 normal and roughness maps already credited above, reused from the bundled fireplace asset at browser-ready resolution.


## Reindeer stable

- Reindeer anatomical base adapted from **Old Deer Male**, by **CDmir and TinyWorlds**, released as **CC0**: https://opengameart.org/content/old-deer-male . Original UVs and normal/antler textures retained; refined surfaces, new winter fur textures, hoof materials, leather collar, bells and animation pivots added for this project.
- Winter body/head fur atlases and straw texture: generated for this project.
- Stable architecture, stalls, tack, feed corner, lanterns and interactive doors: authored for this project; existing credited wood and stone texture library reused.


## Stable care and feed corner

- Carrot basket, individually shaped carrots and divided greens, feed sacks, jars, pantry shelves, care ledger, bridles, grooming caddy, brushes, folded and draped blankets, hay nets and stable tools: authored for this project. Editable source: `stable-care-models.blend` in the project folder.
- Carrot skin: generated seamless surface texture for this project. Wood and wool surface maps reuse the previously credited Poly Haven fine-grained wood and knitted fleece textures.
- Frosted window patterns, stall care cards, keeper’s board, clock, hoof marks and swept straw: authored in the project’s scene code.


## Reindeer motion

- Original skeleton, skin weights, LookAround and Graze motion adapted from the CC0 Old Deer Male asset by CDmir and TinyWorlds, credited above.
- Winter reindeer skin, fitted skinned collar, Walk, ShiftWeight, Rest and Nibble clips, blink/chew shapes, independent schedules, ear flicks, hoof grounding, paddock route and visitor response authored for this village. Editable source: `reindeer-animated.blend`.
- Skeleton cloning uses Three.js SkeletonUtils from the matching r170 release, under the Three.js MIT license.
- Carrots rearranged as overlapping horizontal harvest bunches with foliage draped over the basket rim.


## Standing stance correction

Standing, looking, grazing and feeding now use explicitly keyed anatomical foreleg alignment. Competing upper-leg constraints were removed; walking and single-foot weight shifts use separate leg controls. Hind-hoof placement is baked against the supporting forehooves, using the visible hoof surfaces.


## Snowlight Igloo

The fitted snow-block shell, carved alcoves, vaulted entrance, plank floor, wool reading settle, draped throw, tea service, field journals, explorer’s desk, map, paper stars, lanterns, sign and loaded travel sled were authored for this project. Editable source: `igloo-model.blend` in the project folder.

Packed snow albedo: generated for this project with OpenAI ImageGen. Fine snow normal and roughness maps reuse the previously credited Poly Haven Snow 02 maps; oak and wool use the previously credited Fine Grained Wood and Knitted Fleece CC0 maps. The brass lantern switch, sign artwork, and interaction logic were authored for the village.


## Polar chart revision

The Northern Reaches is an original illustrated chart of the fictional Christmas lands, with coastlines, terrain marks, a polar graticule, compass rose, named places, chart key and expedition route. Printed onto an authored UV-mapped panel in the editable igloo model; the bundled `models/igloo/polar-chart.png` retains the high-resolution artwork.


## Christmas Square

The fitted paving, stone tree well, slatted oak and cast-iron benches, framed lantern posts, striped North Pole shaft, brass collars and finials, enamel signs, pull bell and rope, roofed wayfinder and tree-light switch were authored for this village. Editable source: `christmas-square.blend`. The grand fir combines modeled branching wood and dimensional needles with the previously generated fir-spray alpha texture. Its glass and porcelain ornaments, hanging threads, continuous light cables, bulbs, small snow pillows and faceted star were authored for this project.

Stone, oak and bark maps reuse the previously credited Poly Haven CC0 Rock Face 04, Fine Grained Wood and Bark Brown 01 materials. Presents reuse the village’s previously authored wrapping assets. Directory graphics and synthesized bell tones were created locally for the experience.


## North Pole bell celebration

The animated aurora curtains, flowing light pattern on the grand tree, timed window glow, celebration timing and restoration behavior were authored for this village. The effect uses reusable geometry and procedural shaders; it introduces no additional external artwork or media.


## Christmas Post Office

The brick shell with fitted openings, snowy cedar roof and porch, painted casements, paneled doors, oak floor, service counter, 32 sorting cubbies, weighing balance, service bell, ink and quill, twine spools, drawstring mail sacks, wheeled parcel trolley, cast pillar postbox, radiator, clock, pendants and paper stars were authored for this project. Editable source: `christmas-post-office.blend`.

Wood, brick, stone, bark and cloth maps reuse the previously credited Poly Haven CC0 Fine Grained Wood, Medieval Red Brick, Rock Face 04, Bark Brown 01 and Knitted Fleece materials. The door wreath and parcels reuse the village’s previously authored assets. Envelope and poster artwork, North Pole cancellation, letter animation, receipt and stamp mechanism were created for the village. Lettering uses the locally available Georgia font.


## Post office detail refinement and special delivery

The fitted counter rails, recessed field panels, mitered moldings, bullnose top, curved postbox fittings, proportioned posting slot, routing labels, grounded letter stacks, gathered mail sacks, scale fulcrum and counterweight, supported sign, trolley axles, tea mug, saucer and hanging scarf were authored for this project. The existing material sources above remain unchanged.

The service bell’s star-marked pigeonhole, hinged hatch, sealed reply, letter tray, animated delivery, original Santa note and synthesized chime were created for the village. No additional external artwork was used. The editable post office source includes the revised furnishings.


## Rebuilt postal scale and service bell

The antique balance’s adjustable feet, oval cast base, fluted pedestal, forked pivot support and bearing saddle, sculpted beam, indicator and graduated arc, interlocking suspension links, spun weighing bowls, ring-handled calibrated weight and maker’s badge were modeled for this project. The desk bell’s ebonized stepped base, brass inlay, hollow spun dome, rolled lip, bushing, screws and moving machined plunger were authored for the room.

The 1024px brass color, roughness and normal textures were generated procedurally for these instruments, with fine polishing grain and subtle oxidation. Their local reflection map was drawn for the mail room. These assets introduce no new third-party sources. Editable model source remains `christmas-post-office.blend`.


## Frost & Fir Christmas Tree Farm

The split-rail fences, pegged entrance arch, framed signs, cedar-shingled sales hut, roof snow, exposed rafters, planked floor, paneled counter, workbench, ornament trays, ribbon spools, nursery pots, timber sled, wrapped root balls, tea thermos and mugs, ledger, twine, tree tags, hand tools, apron, secateurs and lanterns were authored for this village. Editable source: `christmas-tree-farm.blend`.

Wood, bark, stone and cloth maps reuse the previously credited Poly Haven CC0 Fine Grained Wood, Bark Brown 01, Rock Face 04 and Knitted Fleece materials. The needle-covered firs combine original modeled branches and dimensional needles with the previously generated fir-spray texture. The hut and bench wreaths reuse the village’s authored wreath assets. Labels use Georgia.

The 15 hanging wooden stars, 22 capped cranberry baubles, their branch-tip attachments, continuous light strand, 90 warm bulbs, topper, decorating sequence, inventory changes and local progress saving were authored for the farm. No additional third-party artwork or media was introduced.


## Farm tree varieties and size range

The farm now uses three distinct conifer models: the original balsam fir, a dense pointed blue spruce, and an open-branched Scots pine with longer paired needle clusters. The two new models include original branching wood, tapered trunks, dimensional needles and layered foliage surfaces. Bark reuses the previously credited Poly Haven CC0 Bark Brown 01 material. Spruce foliage reuses the previously generated conifer spray; pine foliage uses a new original alpha texture generated with the built-in OpenAI image tool.

Pine texture: `models/tree-farm/scots-pine-spray.png`. Generation prompt: “Use case: photorealistic-natural. Asset type: an alpha-cutout foliage texture for a richly detailed realistic storybook 3D Christmas tree farm. Create ONE isolated dense Scots pine bough, with several woody stems branching diagonally from lower left to upper right, rich soft deep green needles in long PAIRED needles, rounded bushy terminal needle tufts, subtly warm orange-brown scaly bark. Realistic macro botanical detail and soft neutral diffuse illumination, fine needle separation, natural irregular shape. Show the complete bough with 8 percent transparent padding on all sides. Landscape 3:2 composition. True fully transparent background with clean fine alpha edges. No scene, no ground, no sky, no text, no ornaments, no snow, no labels, no border. A lush living pine branch, not a sparse skeleton.”

The planting plan specifies twelve distinct growing-tree heights from 2.4 to 5.8 metres, independent widths from 1.6 to 3.25 metres, and four trees of each species. Size transforms use the actual exported model dimensions. Species labels and interactive height tags were authored for the farm.

## Crumb & Clove Gingerbread Bakery

The brick cottage, snow-covered slate roof, piped gable trim, fitted windows, cranberry doors, paneled cabinetry, clay tile floor, copper oven and flue, prep island, glazed pastry counter, shelves, crockery, furniture, bread, pastries, utensils and decorations were authored for this village. Editable source: `gingerbread-bakery.blend`. Both doors open, with matching physical openings. Labels use Georgia. Wood, brick, stone and cloth reuse the previously credited Poly Haven CC0 materials. The honed marble surface is original procedural artwork; metal reflections reuse the village's authored room reflection.

The steel cutter, baking tray, oven timer and door, linen piping bag, icing paths, gingerbread baking sequence, local batch count and synthesized completion chime were authored for the bakery.

Gingerbread albedo: `models/bakery/gingerbread-grain.png`, original artwork generated with the built-in OpenAI image tool. Prompt: “Use case: photorealistic-natural. Asset type: seamless tiling PBR albedo texture for actual gingerbread cookies in a richly detailed realistic storybook 3D Christmas bakery. Extreme macro view of golden cinnamon-brown baked gingerbread biscuit surface, fine porous crumb, irregular tiny darker toasted freckles, gentle natural color mottling, subtle small baking cracks, warm appetizing toasted biscuit. A flat uniformly lit surface filling the entire image edge to edge, no lighting gradients, no cast shadows, no highlights baked into the texture. No icing, no sugar dust, no cookie edges, no plates, no objects, no text, no borders, no perspective. Seamless tile, square.”

## The Copper Kettle Hot Chocolate Café

The café cottage, individual slate roof tiles, snow, walnut floorboards, cranberry wainscot, sage ceiling, joinery, cabinets, shelves, copper cocoa urn and tap, stove and connected flue, hollow crockery, curved upholstered chairs, window benches, tables, lamps, journals, coat hooks, scarf, folded throw, cushion, orange slices, little brass bells and two hinged doors were authored for the village. Editable source: `hot-chocolate-cafe.blend`. Text uses Georgia.

Wood, brick, stone, bark and cloth reuse the previously credited Poly Haven CC0 maps. The woven snowflake rug texture is original procedural artwork. Metal reflections reuse the village's authored reflection map. The entrance wreath reuses the village's original authored botanical wreath. The stove uses the previously credited fire shader and fireplace flame-profile texture.

The hollow serving mug, saucer, tap lever, cocoa stream, marshmallow transfer, stirring spoon, carrying view, steam sprites, constellation, local cup count and optional synthesized chime were created for the café. No additional external artwork or media was introduced.

The rebuilt bench blanket is a continuous fabric strip with rounded folded returns, wool thickness, a draped end, sewn selvages and twisted fringe. Its cranberry plaid albedo is original procedural artwork (`models/cafe/cranberry-wool-plaid.jpg`), with the previously credited knitted-fleece normal and roughness maps. The square ochre cushion has separately inflated cloth panels, gathered edge creases, joined seams, cranberry piping, running stitches and original winter embroidery. Both updated models are included in `hot-chocolate-cafe.blend`.

## Twist & Twine Candy Cane Confectionery

The sweet-shop cottage, hexagonal ceramic floor, mint cabinetry, marble workbench, joined wrapping counter, glass sweet jars, shaped candies, cooling rack, copper saucepan, pulling hook, hand tools, ingredient canisters, journals, gift boxes, pendant lamps, window candy ornaments, fitted doors and scalloped canvas awning were authored for the village. Editable source: `candy-cane-confectionery.blend`. Text uses Georgia.

Wood, brick, stone and cloth maps reuse the previously credited Poly Haven CC0 assets. The honed marble reuses the bakery's original procedural surface. Peppermint sugar stripes (`models/confectionery/peppermint-sugar.jpg`) and winter gift paper (`models/confectionery/winter-gift-paper.jpg`) are original procedural textures. The entrance wreath and metal reflection map reuse the village's original authored assets.

The rolling, twisting and hook-shaping geometry, cooling and carrying trays, hollow gift box, tissue, hinged lid, dimensional ribbon loops, wrap bands, packing animation, saved gift count and optional synthesized melody were created for the shop. The wind-up peppermint carousel has a modeled base, central post, supported canopy, spokes, hanging cords, striped canes, winding key and warm bulbs. No new external artwork or media was introduced.

## Mrs. Claus’s Kitchen

The cottage, snow-topped porch, staggered terracotta floor, blue cabinetry, fitted pantry shelves, crockery, gingham curtains and apron, draped towel, breakfast furniture, herb pots, enclosed range, connected flue, hollow copper pan, sink and taps were authored for the village. Editable source: `mrs-claus-kitchen.blend`. Text uses Georgia.

Wood, brick, stone, bark and textile maps reuse the previously credited Poly Haven CC0 assets. Cranberry gingham (`models/kitchen/cranberry-gingham.jpg`) and orange peel (`models/kitchen/orange-peel.jpg`) are original procedural textures. Honed marble and bread grain reuse the bakery’s credited surfaces. The entrance wreath, metal reflection and fire shader/profile reuse previously credited village assets.

The fruit bowl, segmented orange slices, cranberries, preparation tools, stirring ladle, timer, preserve jar and fitted lid, label, steam, carrying views, preparation/simmering/filling/serving animations, saved jar count, optional chime and Mrs. Claus’s recipe note were created for the kitchen. No new external artwork or audio was introduced.

### Cottage kitchen redesign

The revised kitchen has a lower domestic ceiling, sage clapboard exterior, cream beadboard and window casings, warm timber floor, a turned-leg preparation table, a freestanding family china dresser, cookbooks, household clock, framed winter painting, braided breakfast rug, copper tea kettle and attached winter sprigs. The wallpaper (`winter-sprig-wallpaper.jpg`), braided rug (`braided-kitchen-rug.jpg`), clock face (`kitchen-clock.jpg`) and winter cottage painting (`winter-cottage-painting.jpg`) are original procedural artwork created for this village. Existing CC0 wood and textile maps remain credited above. The editable cottage is in `mrs-claus-kitchen.blend`.

### Claus family residence and luxury kitchen

The enlarged kitchen, large fitted island and separate prep basin, main double sink, brass taps, pastry counter and tools, walk-in pantry shelves and winter crocks, copper cooking hood and stone hearth, dining furniture and upholstered banquette were authored for the village. The glazed workshop passage, attached residence envelope, closed family doors, privacy plaques and screened family-room silhouettes are original modeled assets. Existing credited wood, textile, marble and original wallpaper textures are reused. Editable source: `claus-family-home.blend`.

The independent tap streams, privacy interactions and collision boundaries, pantry door, workshop passage connection and moved preserves activity were authored for this residence. The private wing is not a visitor area; curtains and frosted panes limit incidental exterior views. No new external media was introduced.

### Busy storybook kitchen and timber vault

The taller timber vault, rafters, tie beams and braces, fitted side and corner cabinets, additional stone counters, open shelves and cookbooks, labelled canisters, filled glass jars, stacked glazed bowls, copper pan rack and hooks, brass lanterns, hanging herbs, flour-dusted dough board, biscuit tray, recipe book, folded linen and household mixer are original modeled village assets. The moving whisk, mixer interaction and kettle steam were authored for this room; reduced motion suppresses the moving whisk and steam. Editable source remains `claus-family-home.blend`.

The supplied kitchen reference guided the room's height, storage density and work-in-progress arrangement. No pixels from the supplied image were used in the game. Wood, cloth and metal finishes reuse the previously credited maps; the garlands reuse the village's original fir-spray artwork and cupped cloth ribbon construction. No new external artwork or audio was introduced. Shared texture repacking preserves the original geometry and image bytes.

## Santa’s Sleigh House

The timber carriage house, snow-covered pitched roof, flagstone floor, window joinery, carriage doors and side exit, exterior and suspended lanterns, crimson sleigh hull, curved laminated runners and metal shoes, fitted gold scrollwork, upholstered leather seat, woven throw, harness racks, headstalls, collars, buckles, individual bells, care bench, tools, travel chests, satin-wrapped parcels, rest bench, driving mittens, boots and departure desk were modeled for the village. Editable source: `santas-sleigh-house.blend`. Lettering uses Georgia.

Surface maps reuse the previously credited CC0 wood, stone and textile maps, and the village’s original cranberry gingham. The illustrated route chart and clock face are original canvas artwork. The route dialog, course-setting interaction, warm lantern sequence, brief sleigh lift, reindeer constellation, light motes, saved preparation count and optional synthesized chime were authored for this location. Reduced motion suppresses the lift and rising motes. The wreath and metal reflection environment reuse the village’s original assets. No new external artwork or audio was introduced.

## Village grounds and building setbacks

The revised building placement, conservative footprint definitions, entrance route planning, rounded path joins and canopy clearances were authored for the village. Public lanes reuse the previously credited snow textures. The detailed workshop flagstone approach is retained; the obsolete outdoor path into the enclosed gallery was removed. No new external media was introduced.

## Gilt & Glow — Ornament Studio

The arched-window building, timber vault, herringbone block floor, blue cabinetry, decorating bench, turned stand, paint pots and lids, brush crock and brushes, ribbon spools, drying rack, chair, lanterns, brass display rail, fitted boxes and two doors are original editable Three.js geometry in `ornament-room.js` and `ornament-studio.js`. Surfaces reuse the previously credited wood, metal and frosted-glass textures. Existing original wreaths and gift models are reused; lettering uses Georgia.

Round baubles, pear drops and long finials, their scalloped brass caps and hanging loops, snowflake/holly/star decoration, initials labels and tiny snowy villages are original procedural assets in `ornament-forms.js`. The choice panel, live shape preview, coloring/gilding/capping activity, carried ornament, supported window display, browser-local saved keepsakes and synthesized optional chime were authored for this location. Reduced motion removes brush sweeps, ornament sway and falling miniature snow. No new external artwork or audio was introduced.

## Wick & Wonder — Candle & Lantern Shop

The plaster cottage, snow-covered timber roof, fitted flagstones, window joinery, plank doors and hardware, russet cupboards, dipping table, nested copper water bath and handles, wick arm and lowering yoke, warming base, wax blocks, wick spool, trimming scissors, cooling rack, domestic stove and kettle, flue flashing and rain cap, sales shelves, bundled taper stock, ingredient crocks, wax trimmings and window console were authored for the village. Editable source is `candle-room.js`, `candle-props.js` and `candle-shop.js`. Surfaces reuse previously credited wood, stone, metal, snow and frosted-glass maps. The wreaths reuse the village's original assets. Lettering uses Georgia.

The tapered wax bodies, small drips, continuous wicks, brass holders, six-sided glass storm lantern, curved hurricane lantern and six-panel tin lantern with actual star-shaped openings are original procedural geometry. The wax choice panel, three dip/cool stages, growing wax layers, trimmed and carried tapers, fitted window placement, saved finished candles, shared lantern-light sequence, brief winter constellation and optional synthesized chime were authored for this location. Reduced motion suppresses vertical dipping and flame flicker. No new external media was introduced.

### Ornament Studio corrections and rendering

The parcels now rest on the cabinet crowns with clearance measured against their original model bounds. The window has four original fitted brass hooks, a revised hanging sign, an interior interaction area, and an explicit Hang ornament button. Finishing now carries the chosen ornament automatically through coloring, gilding and capping; the user then hangs it with E or the button. Keepsakes retain their individual hook positions.

The shared cap geometry and static gilding finishes, reusable live preview, grouped miniature village geometry, single snow-particle draw, disposal of superseded personalized textures, settled-room shadow cache and fixed pool of nearby village lights were authored for this correction. Existing room light switches, colors and flicker are retained. No new external media was introduced.

## The Silver Chime — Music & Bell Shop

The music parlor, projecting three-sided bay window and fitted roof, snow-covered timber vault, wood floor, paneled walls, velvet curtains and listening chair, two doors, workbenches and drawers, bell cabinet, repair boxes, sheet-music frame, lanterns, tubular chime frame and window console were authored for the village. Surfaces reuse the previously credited wood, metal, snow and frosted-glass maps. Wreath artwork is reused from the village; lettering uses Georgia.

The hollow profiled handbells and clappers, walnut music boxes with framed open lids, pinned cylinders, combs, bearings, hinges and winding keys, upright piano with 52 white and 36 black keys, copper chime tubes, robin automaton with a working winding key, carved birds, perches, miniature tree and fairy lights are original procedural geometry. Editable sources: `music-props.js`, `music-room.js` and `music-shop.js`.

The eight-note winter melody and sheet-music artwork are original. The composer, rests, live score update, saved arrangements, instrument playback, key/bell/chime movement, robin animation and optional synthesized bell and piano sounds were authored for this location. Sound follows the village setting; the visible music performance also works silently. Reduced motion suppresses the rotating mechanism, bell and pipe sway, and robin movement. No new external artwork, recordings or other media were introduced.

## Welcome Lodge
Original code-built timber architecture, upholstery and tartan weave artwork, reception desk, guestbook pages, welcome cards, snowflake lantern detail, and forty-location village map. Reuses the village’s existing wood/floor/stone/snow material maps, fabric normal map, authored wreath and detailed cinematic fireplace assets credited above. No new external assets.

## Carolers’ Gazebo
Original code-built octagonal pavilion, fitted decking and roof lining, turned columns and spindles, curved corbels, benches, carol cabinet and shutters, crank, supported carved robin automata, music stand and score artwork. Reuses the village’s existing wood/floor/stone/snow materials, upholstery normal map, authored wreath, fir spray photograph, lantern and hollow handbell helpers. Three compact melody arrangements with synthesized bell partials and a lower accompaniment; no recorded music, external service or new binary asset.

## Town Hall & Clock Tower
Original code-built civic hall, clock tower, roof junction and flashing, five synchronized clock dials and hands, 12:1 compound gear display, pendulum, winding key, protected case, unfolding star-lantern shutters, supported overhead star ornaments, limestone shading, clerk’s desk, upholstered settles, original noticeboard and village illustration. Reuses the village’s existing wood/stone/snow textures, fabric normal map, fir photograph, authored wreath and lantern helpers. Hour strikes use synthesized bell partials. No new external or binary assets.

## Holiday Market (December 5, 2026)

Original code-built timber stalls, curved canvas canopies, market signs, pantry jars, miniature trains, spinning tops, knitted mittens and hats, folded scarves, wicker hamper, fitted winding mechanism and circular railway. Original canvas art provides fine willow weave, knitted stitch shading, tartan, striped cloth, pantry labels and signs. Reuses the existing wood, seat normal, fir spray and authored wreath assets under their credits above. No new downloaded binary assets or external fonts. Carved robin geometry is shared with the Music & Bell Shop. Optional three-note chime is synthesized in the browser.

## Starlight Skating Pond (December 5, 2026)

Original code-built oval skating pond, snow bank, open timber rails, deck, two public openings, skate shelter, shelves, bench, guide stand, laced leather skate boots and curved steel blades. Original canvas art supplies cloudy and scuffed ice, embedded bubbles, the snowflake, etched star markers, signs, leather grain and tartan upholstery. Reuses existing wood, snow, metal, fir-spray and authored-wreath assets under their credits above. No new downloaded binaries or external fonts. Optional lantern chimes are synthesized in the browser.

## Toy Assembly Hall (December 5, 2026)

Original code-built timber hall, glazed ridge lantern, real framed windows, painted cabinets, open parts bins, shelves, tools, supported storage rack, tea cupboard, bench, assembly drawing and signs. Original miniature sleigh carousel has a framed geared base, shaft and winding key with worm thread, three shaped sleighs on a bored turntable, turned canopy posts, ribbed roof and star. Original canvas artwork supplies the assembly drawing and signs. Reuses the existing wood, stone, snow, seat normal, metal finish, photographic fir spray and authored wreath assets under their credits above. No new downloaded binaries or outside fonts. The short carousel melody is original and synthesized in the browser.

## Wooden Toy Studio (December 5, 2026)

Original code-built timber cottage, vaulted ceiling, seven real windows, cabinets and supported shelves, doors, benches, tools, toy houses, stacking rings, hand-cranked lathe and fitted spinning dish. Original canvas artwork supplies the three-profile drawing, tartan wiping cloth and signs. Three reusable morph-target top geometries support Acorn, Bell and Pear profiles with three woods and three painted band colors. Carved robin geometry is shared with the Music & Bell Shop. Reuses existing wood, snow, metal, seat normal, photographic fir spray and authored wreath assets under their credits above. No new downloaded binaries or external fonts. Optional completion chime is synthesized in the browser.

## Doll & Plush Workshop (December 8, 2026)

Original code-built Thimble & Thread sewing cottage, cabinets, sewing machines, shears, thread racks, embroidery hoops, textile stacks and cutting mat. Original soft bear and rabbit models have cloth pads, tiny seams, embroidered features, a stitched heart, flexible shoulder joints and a fringed tartan scarf; original rag dolls populate the display shelves. Original canvas artwork supplies wool, linen, felt, tartan, the cutting grid, sewing pattern and signs. Reuses existing village wood, snow, metal, photographic fir spray and authored wreath assets credited above. No new downloaded binaries, fonts or recordings. Optional greeting chime is synthesized in the browser.

## Gift Wrapping House (December 8, 2026)

Original code-built Paper & Pine cottage, deep wrapping island, cutting grid, supported paper-roll cabinet, ribbon racks, fitted collection tray, shelves, spools, scissors, brass ruler, upholstered bench, wrapping guide and signs. Original canvas art supplies Holly & Berries, Midnight Stars and Woodland Winter paper patterns, satin weave and Warm wishes tags. Original reusable parcel models have hinged paper sides and end flaps, fitted satin bands, shaped ribbon loops and tails, a folded knot and a hanging tag with a real hole and cord. Reuses the existing village wood, snow, metal, seat normal, photographic fir spray and authored wreath assets credited above. No new downloaded binaries or outside fonts. Optional completion chime is synthesized in the browser.

## Toy Testing Playground (December 9, 2026)

Original code-built snow courtyard, open timber rails and entrances, decorated gateway, snow-roofed test pavilion, braced snow-circuit table, guide channels, miniature spring-driven sleigh with shaped side panels, turned-up steel runners, upholstered seat and winding key, four checkpoint lamps, two test tables, spinning dish, curved rocking base, cabinet, shelves, stacking rings, blocks, brush cup and signs. The robin geometry is shared with the Music & Bell Shop and the top profile with the Wooden Toy Studio. Reuses existing village wood, snow, metal, seat normal, photographic fir spray and authored wreath assets credited above. Original geometry and lettering introduce no new downloaded media or outside fonts. Optional test chimes are synthesized in the browser.

## Pine & Provender — Feed Barn (December 9, 2026)

Original code-built gambrel barn, timber trusses, real windows, hay loft and guard rail, double front doors and side door, flagstone aisle, worktables, measuring and pickup bins, tool rack, tied hay bales, stitched burlap sacks, forage basket, keeper’s ledger and eight suspended stars. Original hollow hooped pail, label artwork, hollow metal scoop, paddle and instanced oats and forage form the feed preparation activity. Original canvas artwork supplies burlap weave, oat grains, signs, team labels and the ledger. Reuses the existing village wood, stone, snow, metal, stable hay photograph, photographic fir spray and authored wreath assets credited above. No new downloaded binaries or outside fonts. Optional completion chime is synthesized in the browser.

## Hearth & Hoof — Reindeer Care Lodge (December 9, 2026)

Original timber lodge, pierced window walls and pitched roof, two doors, sage cabinetry, storage shelves, labelled keeper’s tins, thick rolled towels and hemmed cloths, wash stand, upholstered window bench, care bay, wool mat, warming rail and illustrated care card. Original curved beech brush with instanced bristles, hollow brass pitcher with fitted spout and handle, hollow ceramic water bowl and two-surface tartan blanket. The brush samples the actual animated coat surface, the water stream meets the pitcher spout and bowl, and the blanket bends over the rail. Lumi reuses the existing textured and animated reindeer GLB credited above, including its corrected foreleg stance; no replacement primitive animal. Existing wood, metal, cloth normal, snow, fir-spray and authored wreath assets are reused. Tartan and labels are original canvas artwork. No new downloaded media or outside fonts. Optional care completion chime is synthesized locally.

## Bough & Bauble — Tree Decorating Barn (December 9, 2026)

Original code-built gambrel barn interior with raised central roof tie, real window and door openings, cupboards, lined divided ornament trays, ribbon rack and woven ribbon spools, supported storage boxes, upholstered bench and illustrated decorating sampler. Original brass winding key, wooden light reel, reusable light cable and 100 instanced bulbs, thirty glazed bauble and carved-star ornaments with caps, hanging loops and thread, faceted star with hollow fitting socket, tartan tree skirt and five miniature timber houses with individually lit windows. Reuses the previously credited Balsam fir GLB, its photographic fir sprays and exported branch-tip attachment points from the Christmas Tree Farm, with its snow layer hidden indoors. Existing wood, stone, metal, snow, fabric and authored wreath assets are reused; no new downloaded media or external fonts. Decorating diagrams and labels are original canvas artwork. Optional completion chime is synthesized locally.

## Pine & Fieldnote — Forester’s Cabin (December 9, 2026)

Original code-built log cladding cut around real openings, lower pitched roof, porch and two doors, split window glass and working centre sash, woodland cupboards, writing desk and facing chair, field journal, brass compass, books and corner bookcase, sheathed hand tools, stitched mittens, leather boots and tray, piped window-seat cushions, side table and mug. Original tiled cast-iron stove, arched glass door, grate, charred logs and embers, stone hearth, pierced heat shield, curved flue and exterior masonry chimney clear of the roof. Fire rendering reuses the existing credited fire shader and profile. Original woodland chart renders the actual nearby locations, footprints and paths, with north arrow, metre scale and cabin pin. Original hollow feeder tray, removable cedar roof, hanging loop, scoop, seed crock, outdoor post, hook and lantern; seed and pouring instances are original geometry. The visiting robin adapts the shared robin geometry with original canvas feather textures, flight and feeding motion. Existing wood, stone, snow, metal, fabric, café rug and authored wreath assets are reused. No new downloaded media or outside fonts. Optional bird chirps are synthesized locally.


## Woodland Wishing Tree (December 9, 2026)

Original curved and tapered winter birch, fluted bark geometry, buttress roots, forks and fine twigs, snow on the upper boughs, broad timber entrance, separate woodland opening, two facing benches and sheltered sloping cedar writing stand. Original canvas artwork supplies peeling birch bark, signs and lettered cream tag inlays. Drilled wooden tags have a real hole, thin cord, shaped satin bow loops and tails; hanging cords meet actual branch points and keep those attachments as the tags sway. The writing pencil has a cedar shaft, graphite nib, ferrule and eraser. Eight suspended lanterns reuse the existing lantern geometry and metal finish, with supported cords and individual light response. Existing wood, snow and metal materials are reused. Seventy-two transient instanced motes rise during the tree’s reply. No downloaded media or outside fonts were added. The optional five-note reply is original and synthesized locally. Personal wishes remain in browser storage, with the six most recent tags shown on the tree.


## The Frostlight Palace — Ice Palace (December 9, 2026)

Original ice architecture with an elliptic barrel vault, carved ribs and columns, eleven real arched or round windows, two crowned turrets, buttresses, icicles, cut frost reliefs, two working door openings, inset floor medallion, distinct dark ice pavers and cushioned resting alcoves. Original canvas artwork supplies subtle cloudy ice and fine fracture lines, signs, the Frost Studies reference book and all three six-arm snowflake patterns. Original brass stylus, tracing cradle, hexagonal crystal, spare crystals, receiver with three supporting claws, handwheel, hinged light shutters and six hinged filigree canopy arms. Eight projected light patches follow the actual curved vault between the ribs, and ninety-six transient snow motes are instanced. Reuses existing village metal, wood, snow, cloth and lantern resources under their credits above. No new downloaded media, external fonts or recordings. The optional six-note frostlight chime is original and synthesized locally. Choices, partial progress and completed crystal count remain in browser storage.


## Stillwater — Ice Sculpture Garden (December 9, 2026)

Original six-piece ice garden: Stillwater Swan with a continuous lofted body and neck, tapered beak and individually cut wing and tail feathers; Christmas Eve Sleigh with scroll-shaped side panels, curved runners and fitted seat; Northern Current with two continuous twisting ice ribbons; Spiral Fir with carved and feathered boughs; Frozen Harp with six separately suspended crystal voices; and the Lantern Rose with twenty-one closed curved petal solids, incised veins, stem, leaves and centre carving. Original hollow hexagonal pedestal has six real arched openings. The wool polishing pad follows the actual petal surfaces, and the pierced lantern passes through the front arch into the pedestal. Original snow court, ice gateway, border stones, display plinths and plaques, snow-roofed open artist shelter, tool and supply shelves, lined supplies, brush, supported sketchbook and cushioned resting bench. Original canvas artwork supplies the rose sketch and all signs. Ice surfaces reuse and adapt the original Ice Palace artwork. Existing wood, snow, fabric, metal and lantern resources are reused under their earlier credits. No new downloaded media, outside fonts or recordings. Sixty-four transient ice motes are instanced. The optional six-note crystal sequence is original and synthesized locally. Lantern choice, partial progress and completion count stay in browser storage.


## Frozen Waterfall Grotto (December 9, 2026)

Original irregular rock cavern with inner and outer vaults, jagged front ridge, real left entrance and arched east passage, angular outcrops, snow ledges, thirteen fluted frozen flows over a continuous ice curtain, eighty-four ceiling-supported instanced icicles, frozen pool and fine ice fissures. Original canvas artwork supplies detailed glacial rock color and bump, soft light veils, the explorer’s journal and signs. Original suspended six-sided echo crystals, ropes, brass caps, supported timber frame, nine-point lantern constellation and fourteen inlaid connections. Original carved resting alcove, upholstered bench cushions, table and supported field book reuse the village wood, snow, cloth, metal, lantern and original Ice Palace ice resources under their earlier credits. No new downloaded media, outside fonts or recordings. The three short echo patterns and optional synthesized crystal notes are original. Echo choice, partial answer and solved count stay in browser storage.
