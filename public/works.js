/* ═══════════════════════════════════════════════════════════════════
   СПИСОК РАБОТ — единственное место, где они описаны.
   Отсюда страница берёт карточки, кнопки-фильтры и окно просмотра.

   Порядок на странице: монтаж и motion design одним разделом, потом сделанное через ИИ.

   kind:   "edit" — монтаж и motion design, "ai" — сделано через ИИ
   ratio:  "9/16" вертикальное, "16/9" горизонтальное
   file:   видео в public/media/video/ (mp4, до 25 МиБ — предел Cloudflare)
   poster: старая обложка; сетка берёт media/preview/<slug>.webp и .mp4 (4 секунды без звука)
   link:   ссылка на опубликованный ролик (необязательно), показывается в окне просмотра
   credit: кого указать под роликом (музыка, съёмка, модели), необязательно
   embed:  если вместо файла появится ссылка на YouTube/Vimeo

   Чтобы добавить работу — скопируй соседний объект и смени slug, num и тексты.
   Пережать новое видео под веб:
     ffmpeg -i in.mp4 -vf "scale='min(iw,if(gt(iw,ih),1920,1080))':-2" -c:v libx264 \
       -crf 23 -preset faster -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out.mp4
   ═══════════════════════════════════════════════════════════════════ */

window.WORKS = [

  /* ─────────────── МОНТАЖ И MOTION DESIGN ─────────────── */

  {
    slug: "mons-cosmetic-bag-motion", num: "01", kind: "edit",
    name: "mons, one more lipstick",
    sub: "Spec ad · 19 sec",
    ratio: "9/16",
    poster: "media/posters/mons-cosmetic-bag-motion.webp",
    file: "media/video/mons-cosmetic-bag-motion.mp4",
    embed: null,
    tags: ["Motion design", "Product ad", "Sound design"],
    brief: "A spec ad for mons, a Ukrainian cosmetic bag brand: \"just one more lipstick\" turns into perfume, a hairbrush and a hand cream, and the zip still closes in one pull. I made it to pitch the brand, they didn't commission it.",
    credit: "Product photos and clips: @mons.ua. Not commissioned by the brand.",
    did: [
      "Opened on the thing every bag owner says, then answered it by fitting everything in.",
      "Modelled the bags in 3D, each in its own fabric, with a zip that closes tooth by tooth.",
      "Moved one bag through fabric swatches, a dating-style app, a chat and boarding passes, so every colour gets its own moment.",
      "Landed the closing zip and the logo on the two big hits of the song."
    ]
  },

  {
    slug: "heyo-app-motion", num: "02", kind: "edit",
    name: "Heyo, finally understand mom",
    sub: "Own concept · 19 sec",
    ratio: "9/16",
    poster: "media/posters/heyo-app-motion.webp",
    file: "media/video/heyo-app-motion.mp4",
    embed: null,
    tags: ["Motion design", "App promo", "Sound design"],
    brief: "A promo for Heyo, a messenger I made up: you write in your language, they read it in theirs. Mom in Madrid asks if you've eaten, the message flies across Europe, and it lands on a phone as \"have you eaten?\".",
    credit: "Photos: Pexels. Map: Natural Earth. Style inspired by a reel by @yxshrajk. Heyo is a made-up app.",
    did: [
      "Turned the chat bubble into the main character: it stretches in flight, squashes when it lands and never leaves the screen for long.",
      "Explained the app with one gag: the bubble eats the word \"spanish\" letter by letter and spits out \"yours\".",
      "Built the glass from scratch, so notifications and buttons bend whatever moves behind them.",
      "Gave each language its own voice and every swallowed letter its own gulp, all on the beat."
    ]
  },

  {
    slug: "hurry-ice-cream-motion", num: "03", kind: "edit",
    name: "HURRY, the pickle stays",
    sub: "Own concept · 20 sec",
    ratio: "9/16",
    poster: "media/posters/hurry-ice-cream-motion.webp",
    file: "media/video/hurry-ice-cream-motion.mp4",
    embed: null,
    tags: ["Motion design", "Product ad", "Sound design"],
    brief: "An ad for HURRY, a build-your-own ice cream brand I made up, about why you never let a friend build yours. It starts with sprinkles, ends with a whole fish on top, and somebody finally says stop. The pickle stays.",
    credit: "Photos: Pexels. HURRY is a made-up brand.",
    did: [
      "Opened on the finished disaster and the warning, so the joke lands before the first ingredient does.",
      "Sped it up as it goes: sprinkles and wafer rolls take their time, then pickle, salad, sausage and fish hit one after another.",
      "Made the chocolate from scratch, so it pours, coats the scoop and drips down in one piece.",
      "Gave every topping its own sound, locked to the beat under the voice-over."
    ]
  },

  {
    slug: "santa-gt3rs-chimney-motion", num: "04", kind: "edit",
    name: "Santa vs. the GT3 RS",
    sub: "Personal project · 30 sec",
    ratio: "9/16",
    poster: "media/posters/santa-gt3rs-chimney-motion.webp",
    file: "media/video/santa-gt3rs-chimney-motion.mp4",
    embed: null,
    tags: ["Motion design", "3D animation", "Sound design"],
    brief: "Santa tries to stuff a full-size Porsche down a 33 cm chimney, and the 3D is goofy and glitchy on purpose, because that's the joke. The chimney stretches like rubber, Santa's arms do too, and a very serious voice-over explains why none of it works.",
    credit: "Car photo: Pelicanactor (CC BY-SA 4.0, edited). Santa 3D: lawtrigg, nitwit.friends (CC BY, edited). Style inspired by a reel by @rit2raj_das. Not affiliated with Porsche.",
    did: [
      "Kept the 3D deliberately silly: bricks that stretch like rubber, arms that grow and snap back, a Santa hammered waist-deep into the snow.",
      "Played it straight in the voice-over: real measurements, 33 cm against 190, read out as if this were a serious problem.",
      "Let every attempt fail in its own way: he pushes, he jumps, he hangs off the bumper, he tries butter and slips on it.",
      "Gave each gag its own sound, from the creak of the rubber to the crash off screen, and looped the last frame into the first."
    ]
  },

  {
    slug: "porsche-911-line-motion", num: "05", kind: "edit",
    name: "The line, Porsche 911",
    sub: "Personal project · 30 sec",
    ratio: "9/16",
    poster: "media/posters/porsche-911-line-motion.webp",
    file: "media/video/porsche-911-line-motion.mp4",
    embed: null,
    tags: ["Motion design", "Storytelling", "Sound design"],
    brief: "A 30-second film about the year the Porsche 911 was meant to end, and the new boss who picked up a marker and kept drawing its line. Cut-out photos on a black stage, a voice-over, and one red line that runs all the way to the last frame.",
    credit: "Photos via Wikimedia Commons, cut out and retouched: MrWalkr, Alexander Migl, Matti Blume, Calreyn88, Alexander-93 (CC BY-SA 4.0), Pat Durkin, Alexandre Prévot (CC BY-SA 2.0), Francesco Gasparetti, Rutger van der Maar (CC BY 2.0). Style inspired by a reel by @yassen_talaat1. Not affiliated with Porsche.",
    did: [
      "Opened with the car dropping into frame, alarm going, lights flashing. On the word DIE it all cuts out.",
      "Showed the rivalry instead of explaining it: the red 928 shoves the old 911 out of frame, number and all, and takes its place.",
      "Let one red line carry the story: off the chart, across the wall, out the door and on through every 911 that followed.",
      "Kept one full stop for the word STOP: the picture freezes and the music drops away for a beat."
    ]
  },

  {
    slug: "elon-musk-3-rockets-motion", num: "06", kind: "edit",
    name: "Elon Musk, 3 rockets",
    sub: "Personal project · 30 sec",
    ratio: "9/16",
    poster: "media/posters/elon-musk-3-rockets-motion.webp",
    file: "media/video/elon-musk-3-rockets-motion.mp4",
    embed: null,
    tags: ["Motion design", "Paper collage", "Sound design"],
    brief: "A 30-second paper collage about how SpaceX lost three rockets, had one left and reached orbit with it. Real photos cut out like stickers, a line from the actual NASA press release, and an old-camera look over everything.",
    credit: "Photos: JD Lasica, Brian Solis, Steve Jurvetson (CC BY 2.0), SpaceX, DARPA, NASA. Style inspired by a reel by EarnEdits. Not affiliated with SpaceX or Elon Musk.",
    did: [
      "Opened on the failure, not the success: three rockets, three FAILED stamps in the first three seconds.",
      "Gave every launch its own flight path, drawn in red pencil, so you see how far each rocket got before it fell.",
      "Used a different transition for almost every scene: a torn sheet, a lens that loses focus, a dive into the photo.",
      "Timed the biggest hit of the track to the word ORBIT and counted the whole edit back from it."
    ]
  },

  {
    slug: "bmw-m3-wrap-motion", num: "07", kind: "edit",
    name: "Pick a wrap, BMW M3",
    sub: "Personal project · 14 sec",
    ratio: "9/16",
    poster: "media/posters/bmw-m3-wrap-motion.webp",
    file: "media/video/bmw-m3-wrap-motion.mp4",
    embed: null,
    tags: ["Motion design", "3D product", "Sound design"],
    brief: "A 14-second film about car wraps: every new swatch wraps a BMW M3 Touring in its colour, 22 finishes from red to chameleon. The camera finds a new angle for each one, and the last coat of paint runs down the screen.",
    credit: "Inspired by a reel by @luminance.fi. Car model: 2025 BMW M3 CS Touring by outpiston (Sketchfab), CC BY-NC-SA 4.0. Not affiliated with BMW.",
    did: [
      "Rolled every colour along the body like a wave, tailgate to bonnet, instead of a plain switch.",
      "Gave each finish its own camera angle: low front, top down, a close-up of the headlight. Fast in, soft stop.",
      "Placed the colour name in the studio behind the car, so it moves with the room when the camera flies past.",
      "Tied the car to the music: it squats on its suspension with the kick, and chrome lands on the biggest bass hit."
    ]
  },

  {
    slug: "yolk-app-motion", num: "08", kind: "edit",
    name: "Yolk, fridge to dinner",
    sub: "Own concept · 23 sec",
    ratio: "9/16",
    poster: "media/posters/yolk-app-motion.webp",
    file: "media/video/yolk-app-motion.mp4",
    embed: null,
    tags: ["Motion design", "App promo", "Sound design"],
    brief: "A 23-second promo for Yolk, an app I made up: take a photo of your fridge and it tells you what to cook. It opens on a line everyone has said, \"There's nothing to eat\", over a full fridge, and ends with dinner on the table. Food photos from Pexels.",
    credit: "Food photos: Pexels.",
    did: [
      "Let the food finish the sentence: eggs, tomatoes and a jar jump off the shelves and land in the text in place of words.",
      "Carried one object through the story: the egg cracks, its yolk becomes the \"o\" in the logo, and then the shutter button in the app.",
      "Showed the app by its result, not its features: one photo, three things found, a recipe with everything ticked off.",
      "Landed the main cuts on the beat and gave every move its own sound, down to the magnets slapping onto the fridge door."
    ]
  },

  {
    slug: "casa-alta-villa-motion", num: "09", kind: "edit",
    name: "Casa Alta, a $4.2M villa",
    sub: "Own concept · 34 sec",
    ratio: "9/16",
    poster: "media/posters/casa-alta-villa-motion.webp",
    file: "media/video/casa-alta-villa-motion.mp4",
    embed: null,
    tags: ["Motion design", "Real estate", "Sound design"],
    brief: "A 34-second property film for Casa Alta, a villa I made up. The price is on screen from the first frame, the house builds itself out of a blueprint, and every cut lands on the beat of \"Panic\" by EsDeeKid. Stock footage by Alef Morais (Pexels). Car model: Darmstadt Graphics Group, CC BY 4.0.",
    credit: "Music: \"Panic\" by EsDeeKid. Footage: Alef Morais (Pexels). Car model: Darmstadt Graphics Group, CC BY 4.0.",
    did: [
      "Cut separate stock clips into one continuous flight: the camera speeds up into each cut and slows down out of it in the same direction.",
      "Laid the numbers into the footage: the plot size sits on the lawn, the pool length runs along its edge, and eight seats are counted around the table.",
      "Dropped four 3D cars into a real driveway, one per beat, matched to the camera and shadows of the shot.",
      "Designed the sound for every move, and kept the low end clear so the song's bass stays clean."
    ]
  },

  {
    slug: "thock-keyboard-motion", num: "10", kind: "edit",
    name: "THOCK, feel every key",
    sub: "Own concept · 30 sec",
    ratio: "9/16",
    poster: "media/posters/thock-keyboard-motion.webp",
    file: "media/video/thock-keyboard-motion.mp4",
    embed: null,
    tags: ["Motion design", "3D product", "Sound design"],
    brief: "A 30-second launch film for THOCK, a keyboard I made up. It's named after the deep sound keyboard fans look for in a good key. The film opens on five grey keys that all sound the same, then one hit turns them into the product's name.",
    did: [
      "Opened with a number people can feel, 10,000 key presses a day, and dropped its five digits onto five keys.",
      "Turned those same keys into the letters T-H-O-C-K, so the hook becomes the logo.",
      "Showed the product through choices: a colour, a name on the key, a sound. Then took one key apart and put it back together in rhythm.",
      "Built the beat from key presses and left a short silence before the big reveal."
    ]
  },

  {
    slug: "kevin-hart-podcast-motion", num: "11", kind: "edit",
    name: "Focus on the solution",
    sub: "Personal project · 25 sec",
    ratio: "9/16",
    poster: "media/posters/kevin-hart-podcast-motion.webp",
    file: "media/video/kevin-hart-podcast-motion.mp4",
    embed: null,
    tags: ["Podcast clip", "Motion design", "Kinetic captions"],
    brief: "A 25-second clip of Kevin Hart talking about his father, taken from the On Purpose with Jay Shetty podcast. The talking head alternates with animated scenes, so the viewer sees what he is talking about. A personal project, not commissioned.",
    credit: "Source: On Purpose with Jay Shetty. Not commissioned.",
    did: [
      "Found one complete thought in the episode, cut the pauses and hid every join.",
      "Gave each idea its own picture: a red tangle for the problem that straightens into an arrow on \"solution\", a padlock for what you can't change, a road that turns around.",
      "Took the caption colours from the footage itself, a bronze that matches the light on the shelves, and tucked words behind his head without covering his face.",
      "Built the sound around his voice: the bass comes in on the word \"solution\", and the effects land on the beat and stay quieter than the speech."
    ]
  },

  {
    slug: "mild-hot-sauce-motion", num: "12", kind: "edit",
    name: "MILD goes WILD",
    sub: "Own concept · 12 sec",
    ratio: "16/9",
    poster: "media/posters/mild-hot-sauce-motion.webp",
    file: "media/video/mild-hot-sauce-motion.mp4",
    embed: null,
    tags: ["Motion design", "Kinetic type", "Halftone"],
    brief: "A 12-second launch film for MILD, a hot sauce I made up. It spends the first seven seconds asking nervous questions, then one drop lands on the M, flips it over, and MILD becomes WILD.",
    did: [
      "Turned the bottle into a halftone print, so the product and the type look like one poster.",
      "Built the story on one letter: the M flips and the whole brand changes its mood.",
      "Cut the finale through five colour changes, with a sound on every one, locked to the beat of a whispered house track.",
      "Kept it to a few inks, one wide typeface and no footage."
    ]
  },

  {
    slug: "lume-ai-films-reel", num: "13", kind: "edit",
    name: "Three rules for AI films",
    sub: "Test task · School by Lume · 40 sec",
    ratio: "9/16",
    poster: "media/posters/lume-ai-films-reel.webp",
    file: "media/video/lume-ai-films-reel.mp4",
    embed: null,
    tags: ["Talking head", "Word-by-word captions", "Sound design"],
    brief: "A 40-second ad reel cut as a test task for School by Lume, a course on AI filmmaking. The voice-over and footage were theirs; the edit, the graphics and the sound are mine. Every rule the speaker names is shown on screen as he says it.",
    credit: "Voice-over and footage: School by Lume. Edit, graphics and sound: mine.",
    did: [
      "Opened on the speaker's face, then cut to six shots where the word \"different\" changes its look every time, just like the character it describes.",
      "Split the screen for rule one: the character sheet on top, the same character in the film below.",
      "Turned the last frame of one shot into the first frame of the next for rule two, so the viewer sees the trick itself.",
      "Dropped 12 of 30 frames from a wall of takes for rule three, which is exactly the 40% he talks about.",
      "Captioned it word by word and put a sound on the key moves, with the voice always on top of the music."
    ]
  },

  {
    slug: "creatine-podcast-cut", num: "14", kind: "edit",
    name: "Podcast cut-down",
    sub: "Instagram Reels · 35 sec",
    ratio: "9/16",
    poster: "media/posters/creatine-podcast-cut.webp",
    file: "media/video/creatine-podcast-cut.mp4",
    embed: null,
    tags: ["Reframing", "Hook", "Captions"],
    brief: "A long podcast reduced to the one answer worth clipping, with an opening built to stop the scroll before the talking starts.",
    did: [
      "Found the clip inside the episode — the claim, the reason, the turn — and cut around it.",
      "Opened on a graphic hook so the first second promises what the clip delivers.",
      "Reframed the horizontal footage to vertical, cutting between the angles on the beats.",
      "Set big captions on the key words so the clip works muted in the feed."
    ]
  },

  {
    slug: "promin-voice-panel", num: "15", kind: "edit",
    name: "Voice on wood, motion only",
    sub: "Client: PROMIN Laser Studio · 28 sec",
    ratio: "9/16",
    poster: "media/posters/promin-voice-panel.webp",
    file: "media/video/promin-voice-panel.mp4",
    embed: null,
    tags: ["Motion design", "Typography", "Product"],
    brief: "A promo for a laser studio that engraves a voice message onto a wooden panel, explained in four steps with no footage at all: type, a phone chat, a waveform and a laser.",
    did: [
      "Opened on the finished panel and one word, so the product is on screen before any explanation.",
      "Rebuilt the messenger chat as an animated mock-up, so the viewer sees exactly what to send.",
      "Turned the voice into a waveform and let the laser draw it onto the wood, which is the whole product in one shot.",
      "Kept one concrete-grey ground and one green accent, and closed on the logo built by the laser."
    ]
  },

  {
    slug: "promin-voice-panel-footage", num: "16", kind: "edit",
    name: "Voice on wood, footage + motion",
    sub: "Client: PROMIN Laser Studio · 29 sec",
    ratio: "9/16",
    poster: "media/posters/promin-voice-panel-footage.webp",
    file: "media/video/promin-voice-panel-footage.mp4",
    embed: null,
    tags: ["Hybrid", "Captions", "Motion design"],
    brief: "The same engraved-voice product, cut as a hybrid: real panels in hand and on a wall, with the ordering steps rebuilt as animated phone screens in between.",
    did: [
      "Opened on a real panel in a real hand with a caption, so the first second feels like a recommendation and not an ad.",
      "Cut from footage to animated chat screens on the beat, so the ordering steps are clear without a voice-over.",
      "Zoomed into the voice messages and the engraving moment, so the details read on a phone.",
      "Showed the finished panel on a wall and ended on the mock-up request, so the viewer sees the result before the ask."
    ]
  },

  {
    slug: "journal-motion-reel", num: "17", kind: "edit",
    name: "App promo, motion only",
    sub: "Vertical · 24 sec",
    ratio: "9/16",
    poster: "media/posters/journal-motion-reel.webp",
    file: "media/video/journal-motion-reel.mp4",
    embed: null,
    tags: ["Motion design", "UI", "Typography"],
    brief: "A promo for a trading journal made without a single frame of footage: interface pieces, type and numbers, animated into four claims.",
    did: [
      "Rebuilt the product interface as animated cards instead of filming the screen.",
      "Gave the piece one system — dark ground, one green accent, one typeface — and kept to it.",
      "Animated each claim in on its line and cleared the frame before the next one.",
      "Kept every beat short enough that the viewer finishes reading exactly as it leaves."
    ]
  },

  {
    slug: "statsai-themes-motion", num: "18", kind: "edit",
    name: "Product update in motion",
    sub: "StatsAI · 46 sec",
    ratio: "16/9",
    poster: "media/posters/statsai-themes-motion.webp?v=2",
    file: "media/video/statsai-themes-motion.mp4",
    embed: null,
    tags: ["Motion design", "UI animation", "Product update"],
    brief: "A 46-second update video for StatsAI, a trading journal: 14 new themes, a background editor and faster theme switching, all shown through the interface itself.",
    did: [
      "Opened on a moving wall of themes, so the size of the update is clear at once.",
      "Gave each theme its own short moment with a name, and kept the headline in one place so it stays readable.",
      "Zoomed into the settings and outlined the controls in green, so the viewer sees where to click.",
      "Closed on the logo and one line asking for bugs and ideas."
    ]
  },

  {
    slug: "sunset-motivation", num: "19", kind: "edit",
    name: "Sunset motivation reel",
    sub: "Instagram Reels · 40 sec",
    ratio: "9/16",
    poster: "media/posters/sunset-motivation.webp",
    file: "media/video/sunset-motivation.mp4",
    embed: null,
    tags: ["Vertical", "Captions", "Music sync"],
    brief: "A spoken idea carried by footage that was never shot for it. The picture sets the mood, the captions carry the meaning, and the two have to land at the same moment.",
    did: [
      "Picked shots that match the line being spoken, not just the pretty ones.",
      "Timed every caption change to the voice, so the viewer reads at the speed of speech.",
      "Highlighted the key words in colour — the point survives with the sound off.",
      "Graded the clips into one warm look and cut the music to the same beat."
    ]
  },

  {
    slug: "talking-head-grid", num: "20", kind: "edit",
    name: "Talking head on a grid",
    sub: "Instagram Reels · 30 sec",
    ratio: "9/16",
    poster: "media/posters/talking-head-grid.webp",
    file: "media/video/talking-head-grid.mp4",
    embed: null,
    tags: ["Reframing", "Captions", "Repost format"],
    brief: "Horizontal source footage that had to live in a vertical feed without black bars and without cropping the speaker out of frame.",
    did: [
      "Set the speaker in a framed window over a moving grid, so the vertical space works instead of sitting empty.",
      "Cut out the pauses and restarts — the thought runs straight through.",
      "Added captions in the account's own style and a line pointing to the channel in the profile.",
      "Kept the voice level even across the whole cut."
    ]
  },

  {
    slug: "creator-talking-head", num: "21", kind: "edit",
    name: "Creator talking head",
    sub: "Instagram Reels · 20 sec",
    ratio: "9/16",
    poster: "media/posters/creator-talking-head.webp",
    file: "media/video/creator-talking-head.mp4",
    embed: null,
    tags: ["Close-up", "Captions", "Pacing"],
    brief: "Twenty seconds built from a longer talk: one idea, no filler, close enough that the face does the work.",
    did: [
      "Found the single line worth a reel and cut everything that led up to it.",
      "Hid the joins behind punch-ins so the talk reads as one take.",
      "Put the key phrase in a highlighted caption at the moment it is said.",
      "Framed the speaker for vertical with the eyes on the upper third."
    ]
  },

  {
    slug: "text-explainer", num: "22", kind: "edit",
    name: "Talking-head explainer",
    sub: "Vertical · 69 sec",
    ratio: "9/16",
    poster: "media/posters/text-explainer.webp",
    file: "media/video/text-explainer.mp4",
    embed: null,
    tags: ["Talking head", "Captions", "Motion graphics"],
    brief: "A 69-second business explainer: one speaker, one room, and an edit that has to keep the viewer watching to the end.",
    did: [
      "Put the key points on screen as a numbered list, so the viewer can follow the argument.",
      "Kept one visual system: white captions, key words in yellow, one typeface.",
      "Timed the captions, icons and logos to the words they belong to.",
      "Used zooms and cutaway shots so a single camera angle does not get static."
    ]
  },

  {
    slug: "quiet-lifestyle", num: "23", kind: "edit",
    name: "Quiet lifestyle reel",
    sub: "Instagram Reels · 25 sec",
    ratio: "9/16",
    poster: "media/posters/quiet-lifestyle.webp",
    file: "media/video/quiet-lifestyle.mp4",
    embed: null,
    tags: ["Soft grade", "Ambience", "Captions"],
    brief: "A calm, slow format where the edit has to stay invisible: cuts you notice would break the mood the footage is selling.",
    did: [
      "Cut on movement rather than on the beat, so nothing jumps.",
      "Graded everything into one soft, warm palette with the highlights pulled back.",
      "Kept the captions small and low-contrast to match the footage.",
      "Chose music that sits under the room sound instead of covering it."
    ]
  },

  {
    slug: "bw-portrait", num: "24", kind: "edit",
    name: "Black and white cut",
    sub: "TikTok · 15 sec",
    ratio: "9/16",
    poster: "media/posters/bw-portrait.webp",
    file: "media/video/bw-portrait.mp4",
    embed: null,
    tags: ["Mono grade", "Portrait", "Short form"],
    brief: "Phone footage shot in a hallway, turned into something that looks deliberate.",
    did: [
      "Took it to black and white to lose the mixed indoor colour that gave the phone away.",
      "Cut the clip to the moment that actually carries it and dropped the rest.",
      "Kept the grain so it reads as a choice rather than as bad light.",
      "Framed the portrait so the empty side of the frame is doing something."
    ]
  },

  {
    slug: "movie-meme", num: "25", kind: "edit",
    name: "Movie meme cut",
    sub: "TikTok · 20 sec",
    ratio: "9/16",
    poster: "media/posters/movie-meme.webp",
    file: "media/video/movie-meme.mp4",
    embed: null,
    tags: ["Meme format", "Captions", "Timing"],
    brief: "A film scene reused as a punchline. The whole job is timing: the caption has to arrive a beat before the reaction.",
    did: [
      "Found the exact frame where the joke lands and built the cut backwards from it.",
      "Set the caption to appear just before the reaction, not with it.",
      "Rounded the footage into a card so it reads as a quote, not as a rip.",
      "Trimmed the tail the moment the laugh is over."
    ]
  },

  {
    slug: "trading-recap", num: "26", kind: "edit",
    name: "Trading recap",
    sub: "Horizontal · screen recording",
    ratio: "16/9",
    poster: "media/posters/trading-recap.webp",
    file: "media/video/trading-recap.mp4",
    embed: null,
    tags: ["Screen capture", "Zoom-ins", "Captions"],
    brief: "A screen recording of a chart — the hardest kind of footage to keep watchable, because nothing in the frame moves on its own.",
    did: [
      "Zoomed into the part of the chart being talked about instead of showing the whole screen.",
      "Cut out every pause between thoughts so the commentary runs continuously.",
      "Added captions, since this gets watched without sound more often than not.",
      "Kept the interface readable at the size it will actually be viewed."
    ]
  },

  {
    slug: "czech-news-explainer", num: "27", kind: "edit",
    name: "Explainer on a grid",
    sub: "Instagram Reels · 27 sec",
    ratio: "9/16",
    poster: "media/posters/czech-news-explainer.webp",
    file: "media/video/czech-news-explainer.mp4",
    embed: null,
    tags: ["Reframing", "Subtitles", "Inserts"],
    brief: "A horizontal talk rebuilt for a vertical feed in Czech: the speaker in a window on a moving grid, with the thing he is talking about shown beside him.",
    did: [
      "Set the speaker in a framed window so the vertical space is used instead of padded.",
      "Cut the inserts — the chart, the numbers — in exactly on the words they belong to.",
      "Subtitled the whole thing in Czech and highlighted the load-bearing words.",
      "Kept the channel line on screen without letting it fight the captions."
    ]
  },

  /* ─────────────── СДЕЛАНО ЧЕРЕЗ ИИ ─────────────── */

  {
    slug: "calorie-app-workout-ugc", num: "28", kind: "ai",
    name: "Home workout UGC for a calorie app",
    sub: "150K views · Kling 4 · $3",
    ratio: "9/16",
    poster: "media/posters/calorie-app-workout-ugc.webp",
    file: "media/video/calorie-app-workout-ugc.mp4",
    embed: null,
    link: "https://youtube.com/shorts/S4fy_DEZzGE",
    tags: ["150K views", "Kling 4", "UGC"],
    brief: "150,000+ views and 1,500+ likes on YouTube Shorts. A thirteen-second UGC piece for a calorie-app campaign: a 70-year-old woman doing her morning workout in her living room. Made in Kling 4 for $3 — no trainer, no flat, no camera.",
    did: [
      "Generated the whole take in Kling 4 and kept the spend to $3 for the finished clip.",
      "Kept one woman, one outfit and one living room for the whole workout, so it reads as a phone propped on a shelf.",
      "Opened on \"I'M 70. No gym. No fancy equipment.\" — the age stops the scroll, the second line takes away the excuse.",
      "Closed on \"But this is only 20%. The other 80% is in the caption\", so the viewer goes to the caption for the rest."
    ]
  },

  {
    slug: "calorie-app-dance-ugc", num: "29", kind: "ai",
    name: "Dance class UGC for a calorie app",
    sub: "119K views · Kling 4 · $3",
    ratio: "9/16",
    poster: "media/posters/calorie-app-dance-ugc.webp",
    file: "media/video/calorie-app-dance-ugc.mp4",
    embed: null,
    link: "https://youtube.com/shorts/DbHiG_ULuqg",
    tags: ["119K views", "Kling 4", "UGC"],
    brief: "119,000+ views on YouTube Shorts. A ten-second UGC piece for the same calorie-app campaign: a 70-year-old woman leading a packed dance class. Made in Kling 4 for $3 in total — no dancer, no studio, no crowd.",
    did: [
      "Generated the whole take in Kling 4 and kept the spend to $3 for the finished clip.",
      "Kept one woman, one pink outfit and one hall through the turn, so it reads as a single phone take.",
      "Filled the room with a class dancing behind her — the crowd is what makes it feel filmed, not generated.",
      "Finished it like a real post: two caption lines, a hook and a question that asks for comments."
    ]
  },

  {
    slug: "doctor-test-results", num: "30", kind: "ai",
    name: "Doctor reading test results",
    sub: "AI-generated · Seedance 2.5",
    ratio: "9/16",
    poster: "media/posters/doctor-test-results.webp",
    file: "media/video/doctor-test-results.mp4",
    embed: null,
    tags: ["Seedance 2.5", "Higgsfield", "Lip sync"],
    brief: "Eight seconds in a hospital ward: a doctor goes through a patient's test results, frowns, then relaxes and says \"Excellent result. A patient is safe now.\" Made in Seedance 2.5 through Higgsfield, with no doctor, no ward and no camera.",
    did: [
      "Generated the whole take in Seedance 2.5 through Higgsfield.",
      "Played it as a turn in one face: worry while she reads, relief when she looks up and speaks.",
      "Kept her hands, the papers and the monitor behind her steady for the whole take, which is where generated scenes usually slip.",
      "Let the line land at the very end, over the paper rustle and the quiet sound of the ward."
    ]
  },

  {
    slug: "car-selfie-reel", num: "31", kind: "ai",
    name: "Captioned selfie reel",
    sub: "AI-generated · spokesperson",
    ratio: "9/16",
    poster: "media/posters/car-selfie-reel.webp",
    file: "media/video/car-selfie-reel.mp4",
    embed: null,
    tags: ["Avatar", "Captions", "Short form"],
    brief: "A phone-in-the-car selfie that was never filmed: one line, eleven seconds, and the caption timing doing the rest.",
    did: [
      "Generated the presenter and the car interior together, so the light through the windows stays put.",
      "Kept the hands in frame — generated hands are the first thing to fall apart, so the shots that held were the ones used.",
      "Broke the line into caption cards that change on the beat of the speech.",
      "Trimmed the tail at the punchline instead of letting the take run out."
    ]
  },

  {
    slug: "sportswear-run-reel", num: "32", kind: "ai",
    name: "Sportswear reel",
    sub: "Own concept · sport",
    ratio: "9/16",
    poster: "media/posters/sportswear-run-reel.webp",
    file: "media/video/sportswear-run-reel.mp4",
    embed: null,
    tags: ["Avatar", "Match cuts", "Grade"],
    brief: "A running spot generated shot by shot — wide city, feet, a jump, a whip across the road — then cut so the energy carries through.",
    did: [
      "Generated each beat separately and kept one athlete, one outfit and one city across all of them.",
      "Built the piece on movement: every cut leaves on a move and lands on one.",
      "Matched the blacks and the skin tones so shots from different generations read as one shoot.",
      "Timed the whole thing to the track, with the product shot on the biggest hit."
    ]
  },

  {
    slug: "outback-car-dialogue", num: "33", kind: "ai",
    name: "Outback dashcam dialogue",
    sub: "AI-generated · dark comedy",
    ratio: "9/16",
    poster: "media/posters/outback-car-dialogue.webp",
    file: "media/video/outback-car-dialogue.mp4",
    embed: null,
    tags: ["Two characters", "Dialogue", "Dashcam look"],
    brief: "Twenty seconds of deadpan Australian banter in a car: one bloke tells a story that gets worse with every line, the other just says \"Oh, really?\". Two people, one cabin, one take — and none of it was filmed.",
    did: [
      "Wrote the dialogue so the joke is in the contrast — gruesome details, flat delivery, a passenger who barely reacts.",
      "Generated both men in the same cab and kept their faces, clothes and seats fixed for the whole take.",
      "Shot it as a dashboard camera in black and white, which makes a generated scene read as found footage.",
      "Left it as one uncut take and let the passenger's two-word replies land as the punchlines."
    ]
  },

  {
    slug: "tennis-product-ugc", num: "34", kind: "ai",
    name: "Product UGC cut",
    sub: "AI-generated · UGC ad",
    ratio: "9/16",
    poster: "media/posters/tennis-product-ugc.webp",
    file: "media/video/tennis-product-ugc.mp4",
    embed: null,
    tags: ["Avatar", "Story beats", "Call to action"],
    brief: "Store to court in twelve seconds, with no store, no court and no camera: a small generated story that has to survive being watched twice.",
    did: [
      "Generated the shots as a journey rather than a montage, so the product gets a before and an after.",
      "Held the same person, bag and packaging through every shot — that is where these usually give themselves away.",
      "Cut on the hands, so each shot passes the object to the next one.",
      "Finished it like real UGC: slightly handheld framing, one pinned call-to-action line."
    ]
  },

  {
    slug: "snoring-spray-ad", num: "35", kind: "ai",
    name: "Animated product ad",
    sub: "Own concept · story ad",
    ratio: "9/16",
    poster: "media/posters/snoring-spray-ad.webp",
    file: "media/video/snoring-spray-ad.mp4",
    embed: null,
    tags: ["Story ad", "Captions", "Voice-over"],
    brief: "A direct-response ad that has to tell a small story — problem, product, relief — inside twenty seconds, in a style friendly enough to watch at night.",
    did: [
      "Wrote the script in Claude Code around one problem and one promise.",
      "Generated the scene in a soft animated style, so the subject stays comfortable to watch.",
      "Put the claim on screen as a caption at the exact moment it is said.",
      "Kept the product visible in the frame where the promise lands."
    ]
  },

  {
    slug: "interior-mood", num: "36", kind: "ai",
    name: "Interior mood piece",
    sub: "AI-generated · architecture",
    ratio: "9/16",
    poster: "media/posters/interior-mood.webp",
    file: "media/video/interior-mood.mp4",
    embed: null,
    tags: ["Prompting", "Continuity", "Soft grade"],
    brief: "A calm interior walk-through where the whole effect rests on the light staying believable from shot to shot.",
    did: [
      "Locked the room, the materials and the time of day in reference images before generating motion.",
      "Kept the camera slow — generated footage falls apart fastest in fast moves.",
      "Threw out every take where the furniture or the plants changed shape.",
      "Graded the shots together and let the ambience carry the sound."
    ]
  },

  {
    slug: "logo-reveal-3d", num: "37", kind: "ai",
    name: "3D logo reveal",
    sub: "AI-generated · brand mark",
    ratio: "16/9",
    poster: "media/posters/logo-reveal-3d.webp",
    file: "media/video/logo-reveal-3d.mp4",
    embed: null,
    tags: ["3D look", "Lighting", "Sound design"],
    brief: "A metal-and-neon logo build for a gaming brand: the mark assembles in the dark, the characters step in, the name lands.",
    did: [
      "Generated the mark and the room around it instead of modelling and rendering them.",
      "Kept one hard key and a red rim so the metal reads as a material, not as an effect.",
      "Timed the assembly to the sound design, with the hit landing on the finished mark.",
      "Held the final frame long enough to be screenshotted and used as an avatar."
    ]
  },

  {
    slug: "sports-drink-spot", num: "38", kind: "ai",
    name: "Sports drink spot",
    sub: "AI-generated · sport",
    ratio: "9/16",
    poster: "media/posters/sports-drink-spot.webp",
    file: "media/video/sports-drink-spot.mp4",
    embed: null,
    tags: ["Product", "Sport", "Daylight"],
    brief: "A park workout that ends on the bottle: running, a handstand, a drink — all generated, cut at the pace of a real sports ad.",
    did: [
      "Kept one athlete, one park and one time of day so the shots belong to the same morning.",
      "Generated the camera low and close to the movement, where generated motion is most convincing.",
      "Held the bottle label steady in the shots where the product has to read.",
      "Cut on effort — each shot leaves at the peak of the move."
    ]
  },

  {
    slug: "coffee-machine-spot", num: "39", kind: "ai",
    name: "Coffee machine spot",
    sub: "Own concept · product",
    ratio: "16/9",
    poster: "media/posters/coffee-machine-spot.webp",
    file: "media/video/coffee-machine-spot.mp4",
    embed: null,
    tags: ["Product", "Macro", "Steam"],
    brief: "A commercial for a capsule machine: beans falling, steam, a capsule dropping into place — the kind of table-top work that normally needs a studio, a rig and a day.",
    did: [
      "Generated each beat as its own shot — beans, brew, steam — instead of asking for the whole ad at once.",
      "Kept one light direction and one teal-and-amber palette so the shots cut together as one spot.",
      "Held the machine shape and the branding steady, since that is where generated product shots usually fall apart.",
      "Cut on the movement of the beans and let the steam carry the last frame."
    ]
  },

  {
    slug: "animated-short", num: "40", kind: "ai",
    name: "Animated short",
    sub: "AI-generated · 3D style",
    ratio: "16/9",
    poster: "media/posters/animated-short.webp",
    file: "media/video/animated-short.mp4",
    embed: null,
    tags: ["Characters", "Story", "Continuity"],
    brief: "A minute of animation in a big-studio 3D style: a boy, his mother and a dog, carried through a whole little story — far longer than generated video usually stays consistent.",
    did: [
      "Locked every character as a reference sheet before a single shot was generated.",
      "Wrote the story in beats so each shot had a job and the cut could not wander.",
      "Threw out any take where a face, a costume or the house changed, and generated it again.",
      "Graded the shots to one warm daylight look and cut the music to the story, not the other way round."
    ]
  },

  {
    slug: "ai-presenter-promo", num: "41", kind: "ai",
    name: "Studio promo with a presenter",
    sub: "Own concept · presenter",
    ratio: "16/9",
    poster: "media/posters/ai-presenter-promo.webp",
    file: "media/video/ai-presenter-promo.mp4",
    embed: null,
    tags: ["Presenter", "Lip sync", "Motion graphics"],
    brief: "A promo for a video studio, presented by someone who does not exist — he walks an office, an edit suite and a wall of screens, and has to stay the same man in all of them.",
    did: [
      "Fixed the presenter face, suit and build in references first, then generated every location around him.",
      "Matched the camera height and the lens feel across the shots so the walk reads as one space.",
      "Composited the brand screens and the graphics on top rather than asking the model for readable text.",
      "Cut to the rhythm of the voice-over and ended on the logo wall."
    ]
  },

  {
    slug: "burger-spot", num: "42", kind: "ai",
    name: "Food spot: burger",
    sub: "Own concept · food",
    ratio: "16/9",
    poster: "media/posters/burger-spot.webp",
    file: "media/video/burger-spot.mp4",
    embed: null,
    tags: ["Food", "Smoke", "Close-up"],
    brief: "Food shot in the way food is always shot — dark background, steam, one hero angle — except nothing was cooked.",
    did: [
      "Prompted for the texture first: the crust, the melt and the char are what make it read as food.",
      "Kept the smoke moving slowly so the shot has life without looking generated.",
      "Held the camera close and still — wide moves break the illusion.",
      "Graded it warm against the dark background and cut on the steam."
    ]
  },

  {
    slug: "energy-drink-spot", num: "43", kind: "ai",
    name: "Energy drink spot",
    sub: "Own concept · product",
    ratio: "16/9",
    poster: "media/posters/energy-drink-spot.webp",
    file: "media/video/energy-drink-spot.mp4",
    embed: null,
    tags: ["Product", "VFX look", "Fast cut"],
    brief: "A can, ice and a swirl of light — the kind of spot that is normally a VFX job, done as generation plus an edit.",
    did: [
      "Built the shot around one move so the effect has a direction instead of just churning.",
      "Kept the can straight and readable while everything around it moves.",
      "Cut the energy up with a hard beat and a short tail.",
      "Matched the blue of the effect to the product so it looks lit, not pasted."
    ]
  },

  {
    slug: "ugc-kitchen-ad", num: "44", kind: "ai",
    name: "UGC-style ad",
    sub: "Own concept · spokesperson",
    ratio: "9/16",
    poster: "media/posters/ugc-kitchen-ad.webp",
    file: "media/video/ugc-kitchen-ad.mp4",
    embed: null,
    tags: ["Higgsfield", "Claude Code", "No shoot"],
    brief: "An ad that looks like a person filming themselves at home — with no person, no home and no camera. The test is whether it survives being watched twice.",
    did: [
      "Wrote the script in Claude Code so it sounds spoken, not written.",
      "Generated the presenter and the room, keeping the same face and lighting across every shot.",
      "Cut around the frames where the lip sync drifts — that is what gives these away.",
      "Finished it like real UGC: slightly handheld framing, room tone, captions."
    ]
  },

  {
    slug: "masked-podcast", num: "45", kind: "ai",
    name: "Masked podcast bit",
    sub: "AI-generated · talking characters",
    ratio: "16/9",
    poster: "media/posters/masked-podcast.webp",
    file: "media/video/masked-podcast.mp4",
    embed: null,
    tags: ["Characters", "Lip sync", "Two-shot"],
    brief: "Two characters talking to each other on camera — generated, which means they have to keep their faces, their clothes and their positions for the whole take.",
    did: [
      "Built both characters from fixed references so they stay the same people shot to shot.",
      "Generated the conversation in pieces and matched the gestures across the joins.",
      "Timed the voices so the two actually react to each other rather than take turns.",
      "Kept one background and one light setup to hold the scene together."
    ]
  },

  {
    slug: "action-bus-scene", num: "46", kind: "ai",
    name: "Action scene",
    sub: "AI-generated · fan edit",
    ratio: "16/9",
    poster: "media/posters/action-bus-scene.webp",
    file: "media/video/action-bus-scene.mp4",
    embed: null,
    tags: ["Storyboard", "Continuity", "Sound design"],
    brief: "A fight scene in a moving bus: several angles of the same confined space, which is exactly where generated video usually loses the plot.",
    did: [
      "Storyboarded the beats first so every shot knew what came before it.",
      "Kept the geography consistent — same bus, same people, same side of the frame.",
      "Cut on movement to carry the energy across shots that were generated separately.",
      "Built the sound from scratch: engine, impacts, room — that is most of what sells it."
    ]
  },

  {
    slug: "shaver-spot", num: "47", kind: "ai",
    name: "Product spot: shaver",
    sub: "AI-generated · Veo",
    ratio: "9/16",
    poster: "media/posters/shaver-spot.webp",
    file: "media/video/shaver-spot.mp4",
    embed: null,
    tags: ["Veo", "Product", "Studio look"],
    brief: "A studio product shot with no studio: stone plinth, controlled light, one slow move around the object.",
    did: [
      "Prompted for a single clean light setup rather than a dramatic one — product has to read.",
      "Kept the product shape and the screen detail stable through the whole move.",
      "Cut it to eight seconds, which is all a product turn needs.",
      "Added the sound of the device so the picture does not feel dead."
    ]
  },

  {
    slug: "lowrider-character", num: "48", kind: "ai",
    name: "Animated character",
    sub: "AI-generated · stylised",
    ratio: "9/16",
    poster: "media/posters/lowrider-character.webp",
    file: "media/video/lowrider-character.mp4",
    embed: null,
    tags: ["Character", "Stylised", "Music"],
    brief: "A stylised animated character driving, held together for half a minute — long by the standards of generated video.",
    did: [
      "Locked the character design first, then generated the shots around it.",
      "Kept one art direction — same palette, same light, same level of detail — across every cut.",
      "Matched the motion to the music so the loop feels intentional.",
      "Dropped every take where the face or the hands drifted."
    ]
  },

  {
    slug: "cinematic-stunt-scene", num: "49", kind: "ai",
    name: "Cinematic scene",
    sub: "AI-generated · comedy",
    ratio: "16/9",
    poster: "media/posters/cinematic-stunt-scene.webp",
    file: "media/video/cinematic-stunt-scene.mp4",
    embed: null,
    tags: ["Night interior", "Scale gag", "Sound design"],
    brief: "A night-time break-in played as a joke, with two characters at wildly different scales in the same frame — the shot generated video is worst at.",
    did: [
      "Storyboarded the gag so the scale difference reads instantly in every angle.",
      "Kept one house, one time of night and one key light across all the shots.",
      "Cut on impacts so the separately generated angles feel like one continuous scene.",
      "Built the sound — doors, debris, room — because the comedy lands on the timing of the hits."
    ]
  },

  {
    slug: "bathroom-ugc-talk", num: "50", kind: "ai",
    name: "Spokesperson cut",
    sub: "AI-generated · spokesperson",
    ratio: "9/16",
    poster: "media/posters/bathroom-ugc-talk.webp",
    file: "media/video/bathroom-ugc-talk.mp4",
    embed: null,
    tags: ["Avatar", "Lip sync", "Punch-ins"],
    brief: "A presenter talking to camera in a home bathroom — generated, then cut like a real selfie take so the performance does not feel even.",
    did: [
      "Built the avatar from fixed references so the face, hair and clothes hold for the whole take.",
      "Generated the speech in pieces and cut out the frames where the lip sync drifts.",
      "Hid the joins behind punch-ins, which is what makes a generated take read as one.",
      "Kept the room light and the mirror reflection consistent across every shot."
    ]
  },
];
