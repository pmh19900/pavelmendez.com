/* ------------------------------------------------------------------
   WORKS
   One block { ... } per work. The order here is the order on the site.
   To add a work: copy a whole block, paste it where it should appear,
   and change the values. Give it a new "id" (lowercase letters, digits, hyphens).

   Text in several languages: { "en": "...", "es": "...", "de": "..." }.
   A missing language falls back to English.

   Fields of a work
     cover        the image shown on the home page and at the top of the work page
     description  what the work is / what happens (list of paragraphs)
     statement    what it means (list of paragraphs)
     setup        optional: technical setup (list of paragraphs)
     videos       { "label": ..., "url": ... }  YouTube links also get a play button
     images       one image:   { "src": "images/<id>/01.jpg", "caption": "..." }
                  a group:     { "set": [ "...a.jpg", "...b.jpg" ], "layout": "row" | "grid" | "stack", "caption": "..." }
                  "blend": true lets a drawing on white take the page colour (use it with "ground": "light")
                  "ground": "light" puts a light image on the light page; without it, the image sits on black
     coverGround  "light" if the cover image is light
     shown        where the work was exhibited: [ "year", "text" ]
     downloads    { "label": "Dossier (PDF)", "url": "files/....pdf" }
     credits      [ "role", "names" ]
------------------------------------------------------------------- */
window.WORKS = [
  {
    "id": "room-of-a-thousand-voices",
    "title": "The Room of a Thousand Voices",
    "year": "2026",
    "medium": {
      "en": "Single-user mixed-reality installation",
      "es": "Instalación de realidad mixta para un solo participante",
      "de": "Mixed-Reality-Installation für eine Person"
    },
    "facts": {
      "en": [
        "Controller-free experience using physical furniture with embedded custom sensors",
        "Color",
        "Binaural sound",
        "Variable duration"
      ],
      "es": [
        "Experiencia sin mandos, con mobiliario físico equipado con sensores interactivos propios",
        "Color",
        "Sonido binaural",
        "Duración variable"
      ],
      "de": [
        "Erfahrung ohne Controller, mit realen Möbeln und eigens entwickelten Sensoren",
        "Farbe",
        "Binauraler Ton",
        "Variable Dauer"
      ]
    },
    "cover": "images/room-of-a-thousand-voices/00-still.jpg",
    "description": {
      "en": [
        "Wearing a mixed reality headset, the participant steps into a darkened room, navigating a 1:1 physical reconstruction of a Cuban household. The experience rests on the tension between sight and touch: the virtual layer reveals the room as it once was, while their hands encounter the material decay of the present. Moving without controllers, the participant relies on proximity, spatialized audio, and light cues to guide tactile exploration: touching a copper pot, holding a metal pitcher, or sifting through sand in a desk drawer.",
        "This continuous interaction compresses an entire domestic lifecycle into an accelerated daily loop. As minutes pass, the environment mutates across three chronological acts: the early vitality of 1980s couplehood, 1990s family life, and the accumulated solitude of old age. Masked by a layered urban soundscape and the gradual shifting of light, this historical evolution unfolds almost unnoticed until the room has fully transformed."
      ],
      "es": [
        "Con un visor de realidad mixta, el participante entra en una habitación en penumbra y recorre la reconstrucción física, a escala 1:1, de una casa cubana. La experiencia descansa en la tensión entre la vista y el tacto: la capa virtual muestra la habitación tal como fue, mientras las manos encuentran el deterioro material del presente. Sin mandos, el participante se guía por la proximidad, el audio espacializado y las señales de luz para explorar con el tacto: tocar una olla de cobre, sostener una jarra de metal o remover la arena en una gaveta del escritorio.",
        "Esta interacción continua comprime todo un ciclo de vida doméstica en un bucle diario acelerado. Con el paso de los minutos, el entorno muta a lo largo de tres actos cronológicos: la vitalidad inicial de la vida en pareja en los años ochenta, la vida familiar de los noventa y la soledad acumulada de la vejez. Oculta tras un paisaje sonoro urbano de varias capas y el cambio gradual de la luz, esta evolución histórica transcurre casi inadvertida hasta que la habitación se ha transformado por completo."
      ],
      "de": [
        "Mit einem Mixed-Reality-Headset betritt die teilnehmende Person einen abgedunkelten Raum und bewegt sich durch die physische Rekonstruktion eines kubanischen Haushalts im Maßstab 1:1. Die Erfahrung beruht auf der Spannung zwischen Sehen und Tasten: Die virtuelle Ebene zeigt den Raum, wie er einmal war, während die Hände auf den materiellen Verfall der Gegenwart treffen. Ohne Controller orientiert sich die Person an Nähe, räumlichem Klang und Lichtsignalen und erkundet den Raum mit den Händen: einen Kupfertopf berühren, einen Metallkrug halten oder Sand in einer Schreibtischschublade durch die Finger rinnen lassen.",
        "Diese fortlaufende Interaktion verdichtet einen ganzen häuslichen Lebenszyklus zu einer beschleunigten Tagesschleife. Im Lauf der Minuten verändert sich die Umgebung in drei chronologischen Akten: die frühe Lebendigkeit eines Paares in den 1980er-Jahren, das Familienleben der 1990er-Jahre und die angesammelte Einsamkeit des Alters. Überdeckt von einer vielschichtigen städtischen Klanglandschaft und dem allmählichen Wandel des Lichts vollzieht sich diese historische Entwicklung fast unbemerkt, bis sich der Raum vollständig verwandelt hat."
      ]
    },
    "statement": {
      "en": [
        "As contemporary culture becomes increasingly screen-bound, replacing belongings before they can absorb human history, this installation redirects immersive technology away from digital escapism and toward tangible reality. Rooted in the material conditions of Cuban daily life, where objects are mended and carried across generations rather than discarded, the project explores the home as an intimate archive.",
        "Through this lens, the work examines the primal connection between people and their living spaces, encouraging a rediscovery of richness in the ordinary and the beauty of tangible presence. Here, memory is no longer a passive image of the past. It reveals itself as a weight on the present: an active force encountered in the dust, the worn surfaces, and the physical decay of the space itself."
      ],
      "es": [
        "Mientras la cultura contemporánea se vuelve cada vez más dependiente de las pantallas y reemplaza las pertenencias antes de que puedan absorber historia humana, esta instalación aleja la tecnología inmersiva del escapismo digital y la dirige hacia la realidad tangible. Arraigado en las condiciones materiales de la vida cotidiana cubana, donde los objetos se reparan y pasan de una generación a otra en lugar de desecharse, el proyecto explora el hogar como un archivo íntimo.",
        "Desde esta mirada, la obra examina el vínculo primario entre las personas y los espacios que habitan, e invita a redescubrir la riqueza de lo ordinario y la belleza de la presencia tangible. Aquí la memoria deja de ser una imagen pasiva del pasado. Se revela como un peso sobre el presente: una fuerza activa que se encuentra en el polvo, en las superficies gastadas y en el deterioro físico del propio espacio."
      ],
      "de": [
        "Während die Gegenwartskultur immer stärker an Bildschirme gebunden ist und Dinge ersetzt, bevor sie menschliche Geschichte aufnehmen können, lenkt diese Installation immersive Technologie weg vom digitalen Eskapismus und hin zur greifbaren Wirklichkeit. Verwurzelt in den materiellen Bedingungen des kubanischen Alltags, in dem Gegenstände repariert und über Generationen weitergegeben statt weggeworfen werden, untersucht das Projekt das Zuhause als intimes Archiv.",
        "Aus dieser Perspektive betrachtet die Arbeit die ursprüngliche Verbindung zwischen Menschen und ihren Wohnräumen und lädt dazu ein, den Reichtum des Gewöhnlichen und die Schönheit greifbarer Gegenwart neu zu entdecken. Erinnerung ist hier kein passives Bild der Vergangenheit mehr. Sie zeigt sich als Gewicht auf der Gegenwart: als aktive Kraft, der man im Staub, in den abgenutzten Oberflächen und im physischen Verfall des Raumes selbst begegnet."
      ]
    },
    "videos": [
      {
        "label": {
          "en": "VR walkthrough",
          "es": "Recorrido en VR",
          "de": "VR-Rundgang"
        },
        "url": "https://drive.google.com/file/d/1Uw7086wnVyRs_goA2E5u5uRIQiDHa_sl/view"
      }
    ],
    "images": [
      {
        "src": "images/room-of-a-thousand-voices/02.jpg",
        "blend": true,
        "ground": "light",
        "caption": "Isometric comparison illustrating the 1:1 spatial alignment between the virtual environment (left) and the physical footprint (right)."
      },
      {
        "src": "images/room-of-a-thousand-voices/01.jpg",
        "caption": "Close-up of the desk area during Act 3 (Night / 2000s)."
      },
      {
        "src": "images/room-of-a-thousand-voices/03.jpg",
        "caption": "Overview of the virtual environment during Act 1 (Morning / 1980s)."
      },
      {
        "set": [
          "images/room-of-a-thousand-voices/04a.jpg",
          "images/room-of-a-thousand-voices/04b.jpg",
          "images/room-of-a-thousand-voices/04c.jpg"
        ],
        "layout": "row",
        "caption": "Evolution of the desk area. Left to right: Act 1 (Morning / 1980s), Act 2 (Afternoon / 1990s), and Act 3 (Night / 2000s)."
      },
      {
        "set": [
          "images/room-of-a-thousand-voices/05a.jpg",
          "images/room-of-a-thousand-voices/05b.jpg",
          "images/room-of-a-thousand-voices/05c.jpg",
          "images/room-of-a-thousand-voices/05d.jpg"
        ],
        "layout": "grid",
        "caption": "Infrared documentation of participant spatial navigation and tactile interaction with the physical interactive objects across the room. GLASMOOG – Projektraum (KHM), 2026."
      },
      {
        "src": "images/room-of-a-thousand-voices/06.jpg",
        "caption": "Close-up detail of interaction with mango leaves. GLASMOOG – Projektraum (KHM), 2026."
      },
      {
        "set": [
          "images/room-of-a-thousand-voices/07a.jpg",
          "images/room-of-a-thousand-voices/07b.jpg",
          "images/room-of-a-thousand-voices/07c.jpg",
          "images/room-of-a-thousand-voices/07d.jpg"
        ],
        "layout": "grid",
        "caption": "Temporal progression of the interactive Flower Pot sequence within the virtual environment."
      },
      {
        "src": "images/room-of-a-thousand-voices/08.jpg",
        "caption": "Overview of the virtual environment during Act 3 (Night / 2000s)."
      }
    ],
    "shown": [
      ["2026", "DOK Leipzig, DOK Neuland. Leipzig, Germany. October 2026 (festival world premiere)."],
      ["2026", "KHM Rundgang. Academy of Media Arts Cologne (KHM). Cologne, Germany. July 2026."],
      ["2026", "Diploma exhibition. GLASMOOG – Projektraum, Academy of Media Arts Cologne (KHM). Cologne, Germany. April 13–22, 2026."]
    ],
    "downloads": [],
    "credits": [
      ["Script / Direction / Production", "Pavel Méndez"],
      ["Production support", "Pelagia Gadallah, Aphra Taghizadeh, Ann Kraemer"],
      ["Environment design / 3D visualization", "Taimy Valdés"],
      ["Technical artist", "Shipeng Ouyang"],
      ["Sound design", "Saulo Fernández, Pedro Ramírez"],
      ["3D animation", "Nathan Schönewolf"],
      ["Interaction systems", "Peter Muthesius, Salvador Revelo, Christopher Theophanous"],
      ["Unreal Engine optimization", "Cristian Cuevas"],
      ["Set & installation consultant", "Néstor Álvarez"],
      ["Documentation", "Christo Ríos, Tom Delarge"]
    ]
  },
  {
    "id": "the-escapist",
    "title": "The Escapist",
    "year": "2020",
    "medium": {
      "en": "360° video installation",
      "es": "Videoinstalación 360°",
      "de": "360°-Videoinstallation"
    },
    "facts": {
      "en": [
        "Variable dimensions",
        "Color",
        "Surround sound 4.1",
        "15′39″"
      ],
      "es": [
        "Dimensiones variables",
        "Color",
        "Sonido envolvente 4.1",
        "15′39″"
      ],
      "de": [
        "Variable Maße",
        "Farbe",
        "Surround-Ton 4.1",
        "15′39″"
      ]
    },
    "cover": "images/the-escapist/04.jpg",
    "description": {
      "en": [
        "The audiovisual piece consists entirely of a subjective shot of the main character, an artist. His concrete experience of what seems to be an ordinary day is shown through a mental monologue, devoid of dialogue, voice-over and secondary characters. We observe the happy bubble of a lonely man who lives evading the environment around him: someone who transforms the most common characters of his routine into extraordinary experiences as an escape from a social reality that he finds unbearable. To achieve this, he filters the direct sound of the city through the music in his headphones.",
        "While on public transportation, the music unexpectedly stops and he is suddenly exposed to the social chaos he wants to avoid. He loses himself in an absurdity crowded with bodies, in a sensory paranoia that completely absorbs him. His martyrdom ends when he suddenly steps out of the bus, encountering a reality very different from his mental fantasy."
      ],
      "es": [
        "La pieza audiovisual consiste por completo en un plano subjetivo del personaje principal, un artista. Su experiencia concreta de lo que parece un día cualquiera se muestra a través de un monólogo mental, sin diálogos, voz en off ni personajes secundarios. Observamos la burbuja feliz de un hombre solitario que vive evadiendo su entorno: alguien que transforma los personajes más comunes de su rutina en experiencias extraordinarias, como escape de una realidad social que le resulta insoportable. Para lograrlo, filtra el sonido directo de la ciudad a través de la música de sus audífonos.",
        "En el transporte público, la música se detiene de forma inesperada y queda expuesto de golpe al caos social que quiere evitar. Se pierde en un absurdo atestado de cuerpos, en una paranoia sensorial que lo absorbe por completo. Su martirio termina cuando baja de pronto de la guagua y se encuentra con una realidad muy distinta de su fantasía mental."
      ],
      "de": [
        "Die audiovisuelle Arbeit besteht vollständig aus einer subjektiven Einstellung der Hauptfigur, eines Künstlers. Seine konkrete Erfahrung eines scheinbar gewöhnlichen Tages wird als innerer Monolog gezeigt, ohne Dialoge, Off-Stimme oder Nebenfiguren. Wir beobachten die glückliche Blase eines einsamen Mannes, der seiner Umgebung ausweicht: jemand, der die alltäglichsten Figuren seiner Routine in außergewöhnliche Erlebnisse verwandelt, als Flucht vor einer sozialen Wirklichkeit, die er unerträglich findet. Dafür filtert er den direkten Klang der Stadt durch die Musik in seinen Kopfhörern.",
        "In einem öffentlichen Verkehrsmittel bricht die Musik unerwartet ab, und er ist plötzlich dem sozialen Chaos ausgesetzt, das er meiden will. Er verliert sich in einer von Körpern überfüllten Absurdität, in einer sensorischen Paranoia, die ihn völlig vereinnahmt. Sein Martyrium endet, als er unvermittelt aus dem Bus steigt und auf eine Wirklichkeit trifft, die sich stark von seiner Fantasie unterscheidet."
      ]
    },
    "statement": {
      "en": [
        "The primary intention of The Escapist is to investigate the individual symbolic strategies used by Cubans to relate to a reality that seems to be hopelessly condemned to be avoided in order to be lived. At the same time, it is necessary to detect these contextual peculiarities in order to unveil their anthropological value as a symbol and symptom of a nation. I want the viewer to experience the sensorial dimension of this anthropological condition that is self-estrangement, and at the same time to perceive the evolution of its psychological time, its sense of confinement, fragmentation and isolation."
      ],
      "es": [
        "La intención principal de The Escapist es investigar las estrategias simbólicas individuales con que los cubanos se relacionan con una realidad que parece irremediablemente condenada a ser evadida para poder ser vivida. Al mismo tiempo, es necesario detectar estas peculiaridades del contexto para revelar su valor antropológico como símbolo y síntoma de una nación. Quiero que el espectador experimente la dimensión sensorial de esa condición antropológica que es el extrañamiento de sí, y que perciba a la vez la evolución de su tiempo psicológico, su sensación de encierro, fragmentación y aislamiento."
      ],
      "de": [
        "The Escapist untersucht in erster Linie die individuellen symbolischen Strategien, mit denen Kubanerinnen und Kubaner sich zu einer Wirklichkeit verhalten, die anscheinend unausweichlich gemieden werden muss, um gelebt werden zu können. Zugleich gilt es, diese Besonderheiten des Kontexts zu erkennen, um ihren anthropologischen Wert als Symbol und Symptom einer Nation freizulegen. Ich möchte, dass das Publikum die sinnliche Dimension dieser anthropologischen Verfassung, der Selbstentfremdung, erfährt und zugleich die Entwicklung ihrer psychologischen Zeit wahrnimmt, ihr Gefühl von Enge, Fragmentierung und Isolation."
      ]
    },
    "setup": {
      "en": [
        "The installation was created by placing screens between the columns of the museum’s inner courtyard to form a multi-channel back projection system. The screens were constructed from gray elastic fabric and covered an area of 128 meters by 3 meters. There were 12 video projectors, 6 computers, 2 Matrox triple-head cards, and a 4.1 surround sound system of 12 speakers positioned in alignment with the screens."
      ],
      "es": [
        "La instalación se creó colocando pantallas entre las columnas del patio interior del museo para formar un sistema de retroproyección multicanal. Las pantallas se construyeron con tela elástica gris y cubrían una superficie de 128 por 3 metros. Se emplearon 12 proyectores de video, 6 computadoras, 2 tarjetas Matrox triple-head y un sistema de sonido envolvente 4.1 de 12 altavoces alineados con las pantallas."
      ],
      "de": [
        "Für die Installation wurden Leinwände zwischen die Säulen des Innenhofs des Museums gespannt, die ein mehrkanaliges Rückprojektionssystem bildeten. Die Leinwände bestanden aus grauem elastischem Stoff und bedeckten eine Fläche von 128 mal 3 Metern. Eingesetzt wurden 12 Videoprojektoren, 6 Computer, 2 Matrox-Triple-Head-Karten und ein 4.1-Surround-System aus 12 Lautsprechern, die entlang der Leinwände ausgerichtet waren."
      ]
    },
    "videos": [
      {
        "label": {
          "en": "Video installation",
          "es": "Videoinstalación",
          "de": "Videoinstallation"
        },
        "url": "https://youtu.be/gRqExMF7MdA"
      },
      {
        "label": {
          "en": "360° video",
          "es": "Video 360°",
          "de": "360°-Video"
        },
        "url": "https://youtu.be/ifkps8TElAs"
      }
    ],
    "images": [
      {
        "src": "images/the-escapist/01.jpg",
        "ground": "light",
        "caption": "Cuban Art Building of the National Museum of Fine Arts of Cuba."
      },
      {
        "src": "images/the-escapist/02.jpg",
        "blend": true,
        "ground": "light",
        "caption": "Top views of the projection cones (left) and of the screen surface (right). National Museum of Fine Arts of Cuba. Havana, 2020."
      },
      {
        "src": "images/the-escapist/04.jpg",
        "caption": "General view of The Escapist. National Museum of Fine Arts of Cuba. Havana, 2020."
      },
      {
        "set": [
          "images/the-escapist/05a.jpg",
          "images/the-escapist/05b.jpg",
          "images/the-escapist/05c.jpg",
          "images/the-escapist/05d.jpg"
        ],
        "layout": "stack",
        "caption": "Video stills, 15′39″. Each image is a fragment with an aspect ratio of 320:49 of the total occupied by the original 1920:73 screen."
      },
      {
        "src": "images/the-escapist/06.jpg",
        "caption": "View of The Escapist. National Museum of Fine Arts of Cuba. Havana, 2020."
      },
      {
        "set": [
          "images/the-escapist/07a.jpg",
          "images/the-escapist/07b.jpg",
          "images/the-escapist/07c.jpg",
          "images/the-escapist/07d.jpg"
        ],
        "layout": "stack",
        "caption": "Video stills, 15′39″. Each image is a fragment with an aspect ratio of 320:49 of the total occupied by the original 1920:73 screen."
      },
      {
        "src": "images/the-escapist/08.jpg",
        "caption": "The Escapist, detail. National Museum of Fine Arts of Cuba. Havana, 2020."
      }
    ],
    "shown": [
      [
        "2020",
        "Solo exhibition. National Museum of Fine Arts of Cuba. Havana, Cuba."
      ]
    ],
    "downloads": [],
    "credits": [
      [
        "Script and direction / Photography / Editing / Visual effects",
        "Pavel Méndez"
      ],
      [
        "Producers",
        "Oderay Ponce de León / Yoander Ballester"
      ],
      [
        "Associate producer",
        "AXIS Visual Lab"
      ],
      [
        "Field producer",
        "Carlos Darío Sarmiento"
      ],
      [
        "Production assistant",
        "Vivian Sera"
      ],
      [
        "Soundtrack design",
        "Ayrton Paul Bianco"
      ],
      [
        "Soundtrack assistant",
        "Jaime Osvaldo Rivera"
      ],
      [
        "Direct sound",
        "Ayrton Paul Bianco / Oderay Ponce de León"
      ],
      [
        "Original music",
        "Ricardo Martínez"
      ],
      [
        "Color correction",
        "Nancy Angulo"
      ],
      [
        "Art direction",
        "Niurka Moreno"
      ],
      [
        "Curatorship",
        "AXIS Visual Lab / Pavel Méndez"
      ],
      [
        "Video mapping",
        "AXIS Visual Lab"
      ],
      [
        "Graphic designers",
        "Giselle Marrero / Néstor Álvarez"
      ],
      [
        "Promotion",
        "AXIS Visual Lab / Pavel Méndez"
      ],
      [
        "Documentation",
        "Denisse Muiños / Juliette Nina Valentin / Luiza Calagian / Xuan Lihn"
      ],
      [
        "Assembly direction",
        "Néstor Álvarez"
      ],
      [
        "Assembly team",
        "AXIS Visual Lab / Bárbaro Guerra / Daniel Medell / Nicolás Sánchez / Niurka Moreno / Sandy Cabello"
      ],
      [
        "Sound engineers (MNBA)",
        "Joel Cabrera / Manuel Antonio Hurtado / Yanniel Camejo"
      ],
      [
        "Electrician",
        "Daniel Medell"
      ]
    ]
  },
  {
    "id": "palimpsest",
    "title": "Palimpsest",
    "year": "2016",
    "medium": {
      "en": "Stop motion animation",
      "es": "Animación stop motion",
      "de": "Stop-Motion-Animation"
    },
    "facts": {
      "en": [
        "4:3",
        "Color",
        "Stereo sound",
        "01′15″"
      ],
      "es": [
        "4:3",
        "Color",
        "Sonido estéreo",
        "01′15″"
      ],
      "de": [
        "4:3",
        "Farbe",
        "Stereoton",
        "01′15″"
      ]
    },
    "cover": "images/palimpsest/00-cover.jpg",
    "coverGround": "light",
    "description": {
      "en": [
        "On top of a book, a deep hole emerges, and its source is not specified. The tunnel extends in the unending excavation of the pages until layers of handwritten text sprout from its interior as if they were water."
      ],
      "es": [
        "Sobre un libro surge un agujero profundo cuyo origen no se especifica. El túnel se extiende en la excavación interminable de las páginas hasta que de su interior brotan capas de texto manuscrito, como si fueran agua."
      ],
      "de": [
        "Auf einem Buch entsteht ein tiefes Loch, dessen Ursprung offen bleibt. Der Tunnel setzt sich in der endlosen Aushöhlung der Seiten fort, bis aus seinem Inneren Schichten handgeschriebenen Textes hervorquellen, als wären sie Wasser."
      ]
    },
    "statement": {
      "en": [
        "Palimpsest symbolizes the search for the original essence of the being, lost in the undifferentiated accumulation of concepts. It delves into the cognitive complexities of the so-called authentic as an individual human attribute."
      ],
      "es": [
        "Palimpsest simboliza la búsqueda de la esencia original del ser, perdida en la acumulación indiferenciada de conceptos. Indaga en las complejidades cognitivas de lo llamado auténtico como atributo humano individual."
      ],
      "de": [
        "Palimpsest steht für die Suche nach dem ursprünglichen Wesen des Seins, das in der unterschiedslosen Anhäufung von Begriffen verloren gegangen ist. Die Arbeit befasst sich mit den kognitiven Verwicklungen des sogenannten Authentischen als individueller menschlicher Eigenschaft."
      ]
    },
    "videos": [
      {
        "label": {
          "en": "Video",
          "es": "Video",
          "de": "Video"
        },
        "url": "https://youtu.be/TO3XjfR1zaw"
      }
    ],
    "images": [
      {
        "src": "images/palimpsest/01.jpg",
        "caption": "Details of the book used in the animation."
      },
      {
        "src": "images/palimpsest/02.jpg",
        "caption": "View of Palimpsest as part of the personal exhibition Me. Gallery of the University of Arts (ISA). Havana, 2018."
      },
      {
        "set": [
          "images/palimpsest/03a.jpg",
          "images/palimpsest/03b.jpg",
          "images/palimpsest/03c.jpg",
          "images/palimpsest/03d.jpg"
        ],
        "layout": "grid",
        "ground": "light",
        "caption": "Video stills, 01′15″."
      },
      {
        "set": [
          "images/palimpsest/04a.jpg",
          "images/palimpsest/04b.jpg",
          "images/palimpsest/04c.jpg",
          "images/palimpsest/04d.jpg"
        ],
        "layout": "grid",
        "ground": "light",
        "caption": "Video stills, 01′15″."
      }
    ],
    "shown": [
      [
        "2018",
        "Me, solo exhibition. Gallery of the University of the Arts (ISA). Havana, Cuba."
      ],
      [
        "2017",
        "7th Camagüey International Video Art Festival (FIVAC), Special Recognition. Camagüey, Cuba."
      ]
    ],
    "downloads": [],
    "credits": []
  },
  {
    "id": "beehive",
    "title": "Beehive",
    "year": "2016",
    "medium": {
      "en": "Single-channel video",
      "es": "Video monocanal",
      "de": "Einkanal-Video"
    },
    "facts": {
      "en": [
        "16:9",
        "Black and white",
        "No sound",
        "03′39″"
      ],
      "es": [
        "16:9",
        "Blanco y negro",
        "Sin sonido",
        "03′39″"
      ],
      "de": [
        "16:9",
        "Schwarz-Weiß",
        "Ohne Ton",
        "03′39″"
      ]
    },
    "cover": "images/beehive/03.jpg",
    "description": {
      "en": [
        "For this work, the traffic of a public Wi-Fi zone in the park at Línea and L Street in Vedado, Havana, was monitored for 24 hours. With that record, the number of users and their connection time were inspected. The data was used to calculate the approximate monetary income obtained in that Wi-Fi zone.",
        "The screen shows someone unknown using a hypothetical software called Beehive to monitor consumption in all the public Wi-Fi hotspots of Cuba. It accesses Havana, the Línea and L park, and activates it. Then there is a kind of earthen honeycomb with 5-cent coins (CUC) emerging inside its holes. The lower bar of the screen displays the number of users, the money collected, and the time of day, running at an accelerated pace. The reviewer closely monitors the entire area of the hive and, through a zoom-back movement, the whole space is revealed."
      ],
      "es": [
        "Para esta obra se monitoreó durante 24 horas el tráfico de una zona wifi pública en el parque de Línea y L, en el Vedado, La Habana. Con ese registro se examinaron la cantidad de usuarios y su tiempo de conexión. Los datos se emplearon para calcular el ingreso monetario aproximado obtenido en esa zona wifi.",
        "La pantalla muestra a alguien desconocido que utiliza un software hipotético llamado Beehive para monitorear el consumo en todos los puntos wifi públicos de Cuba. Accede a La Habana, al parque de Línea y L, y lo activa. Aparece entonces una especie de panal de tierra con monedas de 5 centavos (CUC) que emergen dentro de sus celdas. La barra inferior de la pantalla muestra la cantidad de usuarios, la recaudación y la hora del día, que corre a ritmo acelerado. El observador examina de cerca toda el área del panal y, mediante un zoom hacia atrás, se descubre el espacio completo."
      ],
      "de": [
        "Für diese Arbeit wurde der Datenverkehr einer öffentlichen WLAN-Zone im Park an der Ecke Línea und L im Stadtteil Vedado in Havanna 24 Stunden lang beobachtet. Anhand dieser Aufzeichnung wurden die Zahl der Nutzerinnen und Nutzer und ihre Verbindungsdauer untersucht. Aus den Daten wurden die ungefähren Einnahmen dieser WLAN-Zone berechnet.",
        "Der Bildschirm zeigt eine unbekannte Person, die mit einer hypothetischen Software namens Beehive den Verbrauch an allen öffentlichen WLAN-Hotspots Kubas überwacht. Sie ruft Havanna auf, den Park an Línea und L, und aktiviert ihn. Dann erscheint eine Art Wabe aus Erde, in deren Löchern 5-Centavo-Münzen (CUC) auftauchen. Die untere Leiste des Bildschirms zeigt die Zahl der Nutzer, die Einnahmen und die Tageszeit, die beschleunigt abläuft. Die Person prüft die gesamte Fläche des Bienenstocks, und durch eine Rückwärtsbewegung der Kamera wird der ganze Raum sichtbar."
      ]
    },
    "statement": {
      "en": [
        "Beehive is a work of sharp social content. In Cuba in 2015, a series of Wi-Fi zones started to be created around parks to provide internet connectivity to the population, which until then had very few public access routes to it. The government publicized that initiative as a generous gesture to improve the living conditions of citizens through access to the benefits of the web. However, the costs were extremely high and unsustainable for the average standard of living in Cuba. Beehive tries to unveil the unfair hidden economic matrix of this project, using as evidence the visualization of the revenues of one of the parks created."
      ],
      "es": [
        "Beehive es una obra de agudo contenido social. En Cuba, en 2015, comenzó a crearse una serie de zonas wifi en parques para dar conectividad a internet a la población, que hasta entonces tenía muy pocas vías públicas de acceso. El gobierno difundió esa iniciativa como un gesto generoso para mejorar las condiciones de vida de los ciudadanos mediante el acceso a los beneficios de la web. Sin embargo, los costos eran extremadamente altos e insostenibles para el nivel de vida promedio en Cuba. Beehive intenta revelar la injusta matriz económica oculta de este proyecto, usando como evidencia la visualización de los ingresos de uno de los parques creados."
      ],
      "de": [
        "Beehive ist eine Arbeit mit scharfem sozialem Gehalt. 2015 wurden in Kuba in Parks WLAN-Zonen eingerichtet, um der Bevölkerung Internetzugang zu geben; bis dahin gab es dafür nur sehr wenige öffentliche Wege. Die Regierung stellte die Initiative als großzügige Geste dar, die die Lebensbedingungen der Bürgerinnen und Bürger durch Zugang zu den Vorteilen des Netzes verbessern sollte. Die Kosten waren jedoch extrem hoch und für den durchschnittlichen Lebensstandard in Kuba nicht tragbar. Beehive versucht, die ungerechte verborgene ökonomische Matrix dieses Projekts offenzulegen, und nutzt als Beleg die Visualisierung der Einnahmen eines dieser Parks."
      ]
    },
    "videos": [],
    "images": [
      {
        "src": "images/beehive/01.jpg",
        "blend": true,
        "ground": "light",
        "caption": "Real-time monitoring of users connected to the public hotspot at the park at Línea and L Street in Vedado, Havana."
      },
      {
        "src": "images/beehive/02.jpg",
        "caption": "General view of Beehive as part of the collective exhibition Irrational history of a zero set of measures. Center for the Development of Visual Arts. Havana, 2016."
      },
      {
        "src": "images/beehive/03.jpg",
        "caption": "Video still, 03′39″."
      },
      {
        "set": [
          "images/beehive/04a.jpg",
          "images/beehive/04b.jpg",
          "images/beehive/04c.jpg",
          "images/beehive/04d.jpg"
        ],
        "layout": "grid",
        "caption": "Video stills, 03′39″."
      }
    ],
    "shown": [
      [
        "2016",
        "Irrational history of a zero set of measures. Center for the Development of Visual Arts. Havana, Cuba."
      ]
    ],
    "downloads": [],
    "credits": []
  },
  {
    "id": "the-poets-mortification",
    "title": "The Poet’s Mortification",
    "year": "2014",
    "medium": {
      "en": "Single-channel video",
      "es": "Video monocanal",
      "de": "Einkanal-Video"
    },
    "facts": {
      "en": [
        "16:9",
        "Color",
        "No sound",
        "02′20″"
      ],
      "es": [
        "16:9",
        "Color",
        "Sin sonido",
        "02′20″"
      ],
      "de": [
        "16:9",
        "Farbe",
        "Ohne Ton",
        "02′20″"
      ]
    },
    "cover": "images/the-poets-mortification/03a.jpg",
    "description": {
      "en": [
        "An individual produces random movements and gestures. Around him, ghostly and frozen images of himself can be distinguished, anticipating the trajectories of the possible paths he is about to take."
      ],
      "es": [
        "Un individuo produce movimientos y gestos aleatorios. A su alrededor se distinguen imágenes fantasmales y congeladas de sí mismo, que anticipan las trayectorias de los posibles caminos que está a punto de tomar."
      ],
      "de": [
        "Ein Mensch führt zufällige Bewegungen und Gesten aus. Um ihn herum sind geisterhafte, erstarrte Bilder seiner selbst zu erkennen, die die Bahnen der möglichen Wege vorwegnehmen, die er gleich einschlagen wird."
      ]
    },
    "statement": {
      "en": [
        "The Poet’s Mortification symbolizes the frontiers of human capacity, the invisible limits that structure our behavior. It alludes to the poet’s eternal struggle to violate the edges of his perception, with the utopia of accessing an authentic experience of reality."
      ],
      "es": [
        "The Poet’s Mortification simboliza las fronteras de la capacidad humana, los límites invisibles que estructuran nuestra conducta. Alude a la eterna lucha del poeta por violentar los bordes de su percepción, con la utopía de acceder a una experiencia auténtica de la realidad."
      ],
      "de": [
        "The Poet’s Mortification steht für die Grenzen menschlicher Fähigkeit, die unsichtbaren Schranken, die unser Verhalten strukturieren. Die Arbeit verweist auf den ewigen Kampf des Dichters, die Ränder seiner Wahrnehmung zu überschreiten, mit der Utopie, zu einer authentischen Erfahrung der Wirklichkeit zu gelangen."
      ]
    },
    "videos": [
      {
        "label": {
          "en": "Video",
          "es": "Video",
          "de": "Video"
        },
        "url": "https://youtu.be/Lf3jprXjeqs"
      }
    ],
    "images": [
      {
        "src": "images/the-poets-mortification/01.jpg",
        "caption": "Motion capture chronophotography (1883) by Étienne-Jules Marey."
      },
      {
        "src": "images/the-poets-mortification/02.jpg",
        "caption": "General view of The Poet’s Mortification as part of the personal exhibition Me. Gallery of the University of Arts (ISA). Havana, 2018."
      },
      {
        "set": [
          "images/the-poets-mortification/03a.jpg",
          "images/the-poets-mortification/03b.jpg",
          "images/the-poets-mortification/03c.jpg",
          "images/the-poets-mortification/03d.jpg"
        ],
        "layout": "grid",
        "caption": "Video stills."
      },
      {
        "set": [
          "images/the-poets-mortification/04a.jpg",
          "images/the-poets-mortification/04b.jpg",
          "images/the-poets-mortification/04c.jpg",
          "images/the-poets-mortification/04d.jpg"
        ],
        "layout": "grid",
        "caption": "Video stills."
      }
    ],
    "shown": [
      [
        "2018",
        "Me, solo exhibition. Gallery of the University of the Arts (ISA). Havana, Cuba."
      ]
    ],
    "downloads": [],
    "credits": []
  }
];
