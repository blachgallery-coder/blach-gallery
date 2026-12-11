// Blog Fluxus — billets humour Fluxus, FR + EN (25/11/2026).
// Règle : faits issus des sources fournies par Maxime (presse, interviews). Rien d'inventé.
import type { BlogArticle } from "@/lib/blog-articles";

export type BlogArticleContent = Omit<BlogArticle, "slug" | "publishedAt" | "updatedAt">;
export type BilingualArticle = BlogArticle & { en: BlogArticleContent };

const SHOP = "https://shop.blachgallery.com";

export const fluxusArticles: BilingualArticle[] = [
  {
    slug: "tagueur73-max-le-tagueur-blach-debuts",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-11",
    title: "De Tagueur73 à BLACH® : tout a commencé avec quinze gamins sans trousse",
    description:
      "Les débuts de Maxime Blachère : surveillant au collège Marlioz d'Aix-les-Bains, BlogStar Skyrock 2009 sous le blaze Tagueur73, puis Max le Tagueur et BLACH®. Trois blazes, une histoire.",
    intro:
      "Avant BLACH®, avant les galeries de Hong Kong et les certificats d'authenticité, il y avait une salle de permanence, quinze gamins, zéro trousse et beaucoup trop d'énergie. Voici comment Tagueur73 est devenu Max le Tagueur, puis BLACH®. Trois blazes, une même histoire. Enfin presque : la toute première vente date de 1992, sur une feuille à carreaux.",
    sections: [
      {
        heading: "1992, collège Côte Rousse : 20 centimes la feuille à carreaux",
        paragraphs: [
          "Où tout a-t-il commencé ? Au collège Côte Rousse, à Chambéry-le-Haut, en 1992. Je vends mes dessins 20 centimes pièce, sur des feuilles à carreaux arrachées au cahier de maths. Pas de certificat d'authenticité, pas de facture, pas de TVA : le marché de l'art dans sa forme la plus pure.",
          "Merci à Damien, mon premier client, collectionneur visionnaire avant l'heure, et à Claire, qui m'a appris à graffer. Sans eux, pas de Tagueur73, pas de Max le Tagueur, pas de BLACH®. Juste un élève qui dessine dans la marge."
        ]
      },
      {
        heading: "Collège Marlioz, Aix-les-Bains : la permanence la plus créative de Savoie",
        paragraphs: [
          "Tout commence au collège Marlioz, à Aix-les-Bains, à la fin des années 2000. Je suis surveillant. Chaque soir, je me retrouve en permanence avec une quinzaine de petits délinquants juvéniles qui attendent leur éducateur jusqu'à 18 heures.",
          "Pas de sac, pas de trousse, pas de devoirs… mais une imagination débordante pour foutre le bordel. Je décide alors d'organiser des ateliers de dessin et de graffiti. La CPE n'était pas franchement favorable à l'idée. Mais bon, donnez-moi quinze gamins sans matériel scolaire et expliquez-moi comment les occuper !",
          "J'en profite pour perfectionner ma technique de graffiti digital, dessiné sur papier puis colorisé à l'ordinateur, et pour réaliser des bandes dessinées."
        ]
      },
      {
        heading: "2009 : Tagueur73 devient BlogStar Skyrock",
        paragraphs: [
          "Pour partager nos créations, je lance un Skyblog consacré à la BD et au graffiti, sous le pseudonyme Tagueur73. Le 73, c'est la Savoie. Contre toute attente, je suis élu BlogStar Skyrock en 2009."
        ],
        bullets: [
          "Plus de 40 000 visites en une semaine",
          "400 commentaires",
          "Des commandes venues de toute la francophonie : France, Suisse, Belgique, Canada…"
        ],
        video: {
          youtubeId: "uv25PmLAwSU",
          title: "Tag « Joyeuses Pâques » by Tagueur73 (2010)",
          caption: "Archive : « Joyeuses Pâques », tag dessiné sur papier et colorisé sous GIMP, publié par Tagueur73 en mars 2010."
        }
      },
      {
        heading: "Parmi les premiers à vendre du graffiti numérique",
        paragraphs: [
          "Je commence à vendre des graffitis numériques et des dessins personnalisés. À ma connaissance, je faisais partie des tout premiers à vendre du graffiti digital sur Internet, après MindGem, le créateur suédois de The Graffiti Creator.",
          "À l'époque, un prénom en graffiti envoyé par mail, c'était presque de la science-fiction. Aujourd'hui, ça s'appelle un business model."
        ]
      },
      {
        heading: "2014 : naissance de maxletagueur.com",
        paragraphs: [
          "Entre-temps, je poursuis une carrière de professeur d'EPS et d'entraîneur de volley-ball. En 2014, je crée moi-même mon premier site Internet, maxletagueur.com. Les commandes se multiplient et l'aventure artistique prend peu à peu le dessus sur l'enseignement."
        ]
      },
      {
        heading: "2016 : adieu l'Éducation nationale, bonjour la vie d'artiste",
        paragraphs: [
          "Je quitte l'enseignement pour me consacrer entièrement à mon activité artistique. Après seulement neuf ans et demi de carrière : sept CDD, un faux CDI de prof remplaçant précaire, et un projet jugé « pas sérieux » par le rectorat. Six mois de plus et j'atteignais les dix ans, avec la prime qui va avec. Un vrai geste Fluxus : partir juste avant la récompense.",
          "Pour signer mes tableaux, j'adopte un nouveau pseudonyme : BLACH®. Encore un blaze de plus à mon palmarès. L'artiste « pas sérieux » dépose même sa marque : difficile de faire plus sérieux.",
          "C'est le début de la vie Fluxus de Maxime Blachère, entre street art, détournements, expérimentations, humour et liberté créative. Comme quoi, quinze gamins sans trousse auront fini par changer le cours de ma vie."
        ]
      },
      {
        heading: "Big up",
        paragraphs: [
          "Big up à tous mes anciens petits morveux du collège Marlioz, à la Tranche, au quartier Lafin, au quartier Marlioz et, évidemment, aux Gitans, aux gamins de foyer, au boulevard Lepic, au Secteur S et à Sonnaz West Coast. Les anciens de Skyrock se souviendront…"
        ]
      }
    ],
    faq: [
      {
        q: "Qui est Tagueur73 ?",
        a: "Tagueur73 est le premier pseudonyme de Maxime Blachère, sous lequel il a tenu un Skyblog de BD et de graffiti, élu BlogStar Skyrock en 2009."
      },
      {
        q: "Quelle est la différence entre Max le Tagueur et BLACH® ?",
        a: "Ce sont deux signatures du même artiste, Maxime Blachère : Max le Tagueur pour le graffiti personnalisé, les fresques et les commandes (maxletagueur.com, créé en 2014), BLACH® pour les tableaux et les œuvres d'art depuis 2016."
      },
      {
        q: "Où tout a-t-il commencé ?",
        a: "Au collège Côte Rousse, à Chambéry-le-Haut, en 1992 : Maxime Blachère y vendait ses dessins 20 centimes sur des feuilles à carreaux. Le graffiti est ensuite devenu un projet à la fin des années 2000, au collège Marlioz d'Aix-les-Bains, lors d'ateliers organisés en salle de permanence."
      }
    ],
    links: [
      { href: "https://www.maxletagueur.com", label: "maxletagueur.com — fresques et graffiti personnalisé", external: true },
      { href: "/blog/interview-moscou-dessert-report-blach", label: "Moscou m'a interviewé : la phobie du pinceau" },
      { href: "/artistes/blach", label: "Page artiste BLACH®" }
    ],
    en: {
      title: "From Tagueur73 to BLACH®: it all started with fifteen kids without a pencil case",
      description:
        "Maxime Blachère's beginnings: school supervisor at Collège Marlioz in Aix-les-Bains, Skyrock BlogStar in 2009 as Tagueur73, then Max le Tagueur and BLACH®. Three tags, one story.",
      intro:
        "Before BLACH®, before the Hong Kong galleries and the certificates of authenticity, there was a study room, fifteen kids, zero pencil cases and far too much energy. This is how Tagueur73 became Max le Tagueur, then BLACH®. Three tags, one story. Well, almost: the very first sale dates back to 1992, on a sheet of squared paper.",
      sections: [
        {
          heading: "1992, Collège Côte Rousse: 20 centimes a sheet of squared paper",
          paragraphs: [
            "Where did it all begin? At Collège Côte Rousse, in Chambéry-le-Haut, in 1992. I sell my drawings for 20 centimes each, on squared paper torn out of my maths exercise book. No certificate of authenticity, no invoice, no VAT: the art market in its purest form.",
            "Thanks to Damien, my first client and a visionary collector ahead of his time, and to Claire, who taught me how to do graffiti. Without them, no Tagueur73, no Max le Tagueur, no BLACH®. Just a pupil drawing in the margin."
          ]
        },
        {
          heading: "Collège Marlioz, Aix-les-Bains: the most creative study room in Savoie",
          paragraphs: [
            "It all starts at Collège Marlioz, a secondary school in Aix-les-Bains, France, in the late 2000s. I am a school supervisor. Every evening I am in the study room with about fifteen young troublemakers waiting for their social worker until 6 pm.",
            "No bag, no pencil case, no homework… but boundless imagination for causing chaos. So I decide to run drawing and graffiti workshops. The head of student life was not exactly keen. But hey, give me fifteen kids with no school supplies and tell me how to keep them busy!",
            "I use the time to perfect my digital graffiti technique, drawn on paper then coloured on the computer, and to make comic strips."
          ]
        },
        {
          heading: "2009: Tagueur73 becomes a Skyrock BlogStar",
          paragraphs: [
            "To share our creations I launch a Skyblog about comics and graffiti under the name Tagueur73. The 73 is the Savoie département number. Against all odds, I am elected Skyrock BlogStar in 2009."
          ],
          bullets: [
            "Over 40,000 visits in one week",
            "400 comments",
            "Orders from across the French-speaking world: France, Switzerland, Belgium, Canada…"
          ],
          video: {
            youtubeId: "uv25PmLAwSU",
            title: "Tag “Joyeuses Pâques” by Tagueur73 (2010)",
            caption: "Archive: “Joyeuses Pâques” (Happy Easter), a tag drawn on paper and coloured in GIMP, posted by Tagueur73 in March 2010."
          }
        },
        {
          heading: "Among the first to sell digital graffiti",
          paragraphs: [
            "I start selling digital graffiti and personalised drawings. As far as I know, I was among the very first to sell digital graffiti online, after MindGem, the Swedish creator of The Graffiti Creator.",
            "Back then, a name in graffiti sent by email was almost science fiction. Today it's called a business model."
          ]
        },
        {
          heading: "2014: maxletagueur.com is born",
          paragraphs: [
            "Meanwhile I continue my career as a PE teacher and volleyball coach. In 2014 I build my first website myself, maxletagueur.com. Orders multiply and the art adventure gradually takes over from teaching."
          ]
        },
        {
          heading: "2016: goodbye national education, hello artist's life",
          paragraphs: [
            "I leave teaching to devote myself entirely to art. After only nine and a half years: seven fixed-term contracts, one fake permanent contract as an insecure supply teacher, and a project the education authority deemed “not serious”. Six more months and I would have reached ten years, bonus included. A true Fluxus gesture: leaving just before the reward.",
            "To sign my paintings I adopt a new name: BLACH®. One more tag for the collection. The “not serious” artist even registers it as a trademark: hard to get more serious than that.",
            "It is the start of Maxime Blachère's Fluxus life, between street art, subversion, experiments, humour and creative freedom. Who knew fifteen kids without pencil cases would end up changing the course of my life?"
          ]
        },
        {
          heading: "Big up",
          paragraphs: [
            "Big up to all my former little rascals from Collège Marlioz, to la Tranche, the Lafin and Marlioz neighbourhoods and, of course, to the Gitans, the kids from the children's homes, boulevard Lepic, Secteur S and Sonnaz West Coast. Old-school Skyrock fans will remember…"
          ]
        }
      ],
      faq: [
        {
          q: "Who is Tagueur73?",
          a: "Tagueur73 is Maxime Blachère's first artist name, under which he ran a comics and graffiti Skyblog elected Skyrock BlogStar in 2009."
        },
        {
          q: "What is the difference between Max le Tagueur and BLACH®?",
          a: "They are two signatures of the same artist, Maxime Blachère: Max le Tagueur for personalised graffiti, murals and commissions (maxletagueur.com, created in 2014), and BLACH® for paintings and artworks since 2016."
        },
        {
          q: "Where did it all begin?",
          a: "At Collège Côte Rousse in Chambéry-le-Haut, Savoie, France, in 1992, where Maxime Blachère sold his drawings for 20 centimes on squared paper. Graffiti became a real project in the late 2000s at Collège Marlioz in Aix-les-Bains, during workshops held in the school study room."
        }
      ],
      links: [
        { href: "https://www.maxletagueur.com", label: "maxletagueur.com — murals and personalised graffiti", external: true },
        { href: "/en/blog/interview-moscou-dessert-report-blach", label: "Moscow interviewed me: brush phobia" },
        { href: "/en/artists/blach", label: "BLACH® artist page" }
      ]
    }
  },
  {
    slug: "cassoulet-en-spray-topito",
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-25",
    title: "Cassoulet en spray : comment mon œuvre est devenue une invention de l'ère spatiale (selon Topito)",
    description:
      "Le Cassoulet en spray de BLACH® (Maxime Blachère) repris par Topito parmi les inventions extraordinaires depuis le voyage sur la Lune. Pop art, Fluxus et bombe de cassoulet.",
    intro:
      "L'humanité a marché sur la Lune, inventé Internet, la voiture qui conduit toute seule et l'homme volant à réaction. Et puis il y a eu le Cassoulet en spray. Ce n'est pas moi qui le dis : c'est Topito, qui a glissé mon œuvre dans sa liste des inventions extraordinaires apparues depuis notre voyage sur la Lune. Entre la conquête spatiale et la gastronomie du Sud-Ouest, il n'y avait qu'un pschitt.",
    sections: [
      {
        heading: "Le contexte : une liste très sérieuse",
        paragraphs: [
          "Le visuel de Topito s'intitule « Ces inventions extraordinaires qui existent depuis notre voyage sur la Lune ». Quatre cases : les voitures automatiques, Internet, les combinaisons volantes… et une bombe aérosol étiquetée « Maxime Blachère — Cassoulet en spray — Authentique cassoulet de Castelnaudary ».",
          "Être classé entre Internet et l'homme-fusée, c'est sans doute la plus belle reconnaissance scientifique de ma carrière. Je n'ai jamais rêvé du Nobel. Je n'en ai plus besoin."
        ],
        image: {
          src: "/images/blog/Capture.Topito-inventions-voyage-Lune.Cassoulet-en-spray.2026.webp",
          alt: "Visuel Topito « Ces inventions extraordinaires qui existent depuis notre voyage sur la Lune » avec le Cassoulet en spray de BLACH®",
          caption: "Le visuel de Topito : voitures automatiques, Internet, combinaisons volantes… et Cassoulet en spray. © Topito",
          width: 599,
          height: 597
        }
      },
      {
        heading: "Mais c'est quoi, un cassoulet en spray ?",
        paragraphs: [
          "C'est une œuvre. Pas une conserve. Je le précise pour les gourmands qui m'écrivent pour savoir si ça passe au micro-ondes : non, ça passe au mur.",
          "Le graffeur vit avec sa bombe à la main. Un jour, je me suis demandé ce qu'il y aurait dedans si elle contenait ce que j'aime vraiment. La réponse était évidente : du cassoulet. Le détournement fait le reste : l'objet le plus « vandale » du street art devient un produit du terroir, avec sa belle étiquette crème et son lettrage à l'ancienne."
        ],
        image: {
          src: "https://cdn.shopify.com/s/files/1/1020/5193/8687/files/il_fullxfull.5663636710_eb4p.jpg?v=1785508568&width=1200",
          alt: "Cassoulet en Spray, œuvre pop art de BLACH® (Maxime Blachère)",
          caption: "Cassoulet en Spray, art by BLACH®. Ne pas secouer avant de regarder.",
          width: 1200,
          height: 848
        }
      },
      {
        heading: "Pourquoi c'est du Fluxus (et pas juste une blague)",
        paragraphs: [
          "Fluxus aime les objets du quotidien détournés, l'humour et les fausses évidences. Andy Warhol a peint des boîtes de soupe Campbell ; moi, j'ai mis le Sud-Ouest sous pression. La blague est le point d'entrée, et derrière, une vraie question : à quel moment un objet de consommation devient-il un objet d'art, et inversement ?",
          "La meilleure preuve que ça marche, c'est qu'un média d'humour très suivi en France l'a pris pour une invention réelle, ou a fait semblant. Dans les deux cas, l'œuvre a fait son travail."
        ]
      },
      {
        heading: "La gamme s'est agrandie",
        paragraphs: [
          "Le cassoulet n'est pas resté seul longtemps dans le placard. La série compte aujourd'hui le Big Mac en Spray, la Blanquette de Veau à l'ancienne en Bombe, la Paëlla en Bombe et la Choucroute en Bombe. Un menu complet, garanti sans calories, disponible en éditions limitées, signées et numérotées.",
          "Et pour les amateurs de sensations fortes, il existe aussi une œuvre intitulée Flatulence de Street Artist. Logique : après un cassoulet, il fallait bien une suite."
        ]
      }
    ],
    faq: [
      {
        q: "Le Cassoulet en spray existe-t-il vraiment ?",
        a: "Oui, comme œuvre d'art : une édition limitée signée et numérotée de BLACH®, imprimée sur papier, avec certificat d'authenticité. Ce n'est pas un produit alimentaire."
      },
      {
        q: "Où le Cassoulet en spray a-t-il été publié ?",
        a: "Topito l'a repris dans son visuel « Ces inventions extraordinaires qui existent depuis notre voyage sur la Lune »."
      },
      {
        q: "Où acheter le Cassoulet en spray ?",
        a: "Sur la boutique en ligne de BLACH GALLERY, shop.blachgallery.com, et à la galerie de Dardilly près de Lyon."
      }
    ],
    links: [
      { href: `${SHOP}/products/cassoulet-en-spray-art-by-blach`, label: "Cassoulet en Spray sur le shop", external: true },
      { href: "/blog/graffiti-invisible-bus-a-chevres", label: "Graffiti invisible : le bus à chèvres à 1 €" },
      { href: "/artistes/blach", label: "Page artiste BLACH®" }
    ],
    en: {
      title: "Spray-can cassoulet: how my artwork became a space-age invention (according to Topito)",
      description:
        "BLACH®'s (Maxime Blachère) Cassoulet en Spray featured by Topito among the extraordinary inventions since the Moon landing. Pop art, Fluxus and a spray can of cassoulet.",
      intro:
        "Mankind walked on the Moon and invented the internet, the self-driving car and the jet-powered flying man. And then came Spray-Can Cassoulet. I'm not the one saying it: Topito, the hugely popular French humour website, slipped my artwork into its list of extraordinary inventions since the Moon landing. Between the space race and south-west French cuisine, there was only one pssst.",
      sections: [
        {
          heading: "The context: a very serious list",
          paragraphs: [
            "Topito's visual is titled “Extraordinary inventions that have existed since our trip to the Moon”. Four boxes: self-driving cars, the internet, flying suits… and a spray can labelled “Maxime Blachère — Cassoulet en spray — Authentic cassoulet from Castelnaudary”.",
            "Being ranked between the internet and the rocket man is probably the finest scientific recognition of my career. I never dreamed of a Nobel Prize. I no longer need one."
          ],
          image: {
            src: "/images/blog/Capture.Topito-inventions-voyage-Lune.Cassoulet-en-spray.2026.webp",
            alt: "Topito visual “Extraordinary inventions that have existed since our trip to the Moon” featuring BLACH®'s Cassoulet en spray",
            caption: "Topito's visual: self-driving cars, the internet, flying suits… and spray-can cassoulet. © Topito",
            width: 599,
            height: 597
          }
        },
        {
          heading: "So what is spray-can cassoulet?",
          paragraphs: [
            "It is an artwork. Not a tin. I say this for the foodies who write to ask whether it goes in the microwave: no, it goes on the wall.",
            "A graffiti artist lives with a spray can in hand. One day I wondered what would be inside if it held what I really love. The answer was obvious: cassoulet, the slow-cooked bean stew of south-west France. Subversion does the rest: street art's most “vandal” object becomes a regional delicacy, with a cream label and old-fashioned lettering."
          ],
          image: {
            src: "https://cdn.shopify.com/s/files/1/1020/5193/8687/files/il_fullxfull.5663636710_eb4p.jpg?v=1785508568&width=1200",
            alt: "Cassoulet en Spray, pop art artwork by BLACH® (Maxime Blachère)",
            caption: "Cassoulet en Spray, art by BLACH®. Do not shake before viewing.",
            width: 1200,
            height: 848
          }
        },
        {
          heading: "Why it's Fluxus (and not just a joke)",
          paragraphs: [
            "Fluxus loves hijacked everyday objects, humour and false obviousness. Andy Warhol painted Campbell's soup cans; I put south-west France under pressure. The joke is the way in, and behind it lies a real question: when does a consumer product become an art object, and vice versa?",
            "The best proof that it works is that one of France's most-followed humour outlets treated it as a real invention, or pretended to. Either way, the artwork did its job."
          ]
        },
        {
          heading: "The range has grown",
          paragraphs: [
            "The cassoulet did not stay alone in the cupboard for long. The series now includes Big Mac en Spray, old-fashioned Blanquette de Veau in a spray can, Paëlla in a spray can and Choucroute (sauerkraut) in a spray can. A full menu, guaranteed calorie-free, available as signed and numbered limited editions.",
            "And for thrill-seekers there is also a piece called Flatulence de Street Artist. Logical: after a cassoulet, there had to be a sequel."
          ]
        }
      ],
      faq: [
        {
          q: "Does spray-can cassoulet really exist?",
          a: "Yes, as an artwork: a signed, numbered limited edition by BLACH®, printed on paper, with a certificate of authenticity. It is not a food product."
        },
        {
          q: "Where was the Cassoulet en Spray featured?",
          a: "Topito included it in its visual “Extraordinary inventions that have existed since our trip to the Moon”."
        },
        {
          q: "Where can I buy the Cassoulet en Spray?",
          a: "In the BLACH GALLERY online shop, shop.blachgallery.com, and at the gallery in Dardilly near Lyon, France."
        }
      ],
      links: [
        { href: `${SHOP}/en/products/cassoulet-en-spray-art-by-blach`, label: "Cassoulet en Spray in the shop", external: true },
        { href: "/en/blog/graffiti-invisible-bus-a-chevres", label: "Invisible graffiti: the €1 goat bus" },
        { href: "/en/artists/blach", label: "BLACH® artist page" }
      ]
    }
  },
  {
    slug: "graffiti-invisible-bus-a-chevres",
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-25",
    title: "Graffiti invisible : comment j'ai transformé un bus à chèvres en œuvre d'art pour 1 €",
    description:
      "Le Graffiti invisible de BLACH® (Maxime Blachère) : un bus Saviem abri de chèvres à Senantes devenu œuvre d'art certifiée Fluxus 2.0, vu sur France 3 et France 5.",
    intro:
      "Il y a des artistes qui recouvrent des murs entiers. Moi, un jour, j'ai recouvert un bus de 11,3 mètres avec… rien. Strictement rien. Une œuvre totalement invisible, un certificat d'authenticité parfaitement visible, et une facture de 1 €. C'est l'histoire du Graffiti invisible sur bus à chèvres, la pièce la plus légère jamais signée par BLACH®.",
    sections: [
      {
        heading: "Au commencement était un bus. Et des chèvres.",
        paragraphs: [
          "À Senantes, en Eure-et-Loir, une habitante a installé dans son terrain un vieux bus Saviem des années 1980 qui ne roule plus sur les routes. Sa mission : servir d'abri à des chèvres, des chèvres angora initialement promises à l'abattoir et reconverties en tondeuses écologiques. Le bus avait même un nom sur Facebook : Le Cabribus.",
          "Problème : l'administration n'a pas apprécié ce mobilier rural et a demandé que le véhicule soit retiré du terrain. Un bus, c'est un véhicule. Une œuvre d'art, en revanche…"
        ]
      },
      {
        heading: "La solution : un graffiti que personne ne peut voir",
        paragraphs: [
          "La propriétaire a appelé un graffeur. Le graffeur, c'était moi. Ma proposition : un graffiti invisible. Pas une goutte de peinture, pas un tag, pas une bombe ouverte. J'ai simplement signé le bus et rédigé son certificat d'authenticité. Le bus restait le même. Son statut, lui, changeait : il devenait une œuvre.",
          "C'est du pur Fluxus : l'œuvre n'est pas dans la matière, elle est dans le geste, l'idée et le document. Marcel Duchamp avait son urinoir, Yves Klein vendait du vide. J'ai mon bus à chèvres."
        ],
        image: {
          src: "/images/blog/Photo.Bus-a-chevres-certificat.Graffiti-invisible.2022.webp",
          alt: "Bus à chèvres de Senantes et certificat d'authenticité du Graffiti invisible signé BLACH®",
          caption: "Le bus, les chèvres (hors champ) et le certificat. L'œuvre est bien là, vous ne la voyez juste pas.",
          width: 900,
          height: 1200
        }
      },
      {
        heading: "La fiche technique la plus honnête de l'histoire de l'art",
        paragraphs: ["Voici ce qui figure sur le certificat, au mot près :"],
        bullets: [
          "Œuvre : Graffiti invisible sur bus à chèvres — original, pièce unique",
          "Technique : mixte",
          "Dimensions : 11,3 × 2,5 m",
          "Support : bus",
          "Année de création : 2022",
          "Signature : BLACH®",
          "Style : FLUXUS 2.0"
        ]
      },
      {
        heading: "Prix : 1 €. Frais de port : offerts.",
        paragraphs: [
          "La facture BLACH GALLERY du 20 décembre 2022 indique : « Graffiti Invisible sur bus à Chèvre », quantité 1, 1,00 €, frais de port offerts, paiement en liquide. Il fallait un vrai prix pour une vraie vente. Et il fallait que ce prix reste à la hauteur de la quantité de peinture utilisée.",
          "Côté rentabilité, c'est ma meilleure marge : coût des matériaux 0 €. Côté transport, aucun risque de casse : l'œuvre est déjà sur place, et elle pèse le poids d'un bus."
        ],
        image: {
          src: "/images/blog/Certificat.Graffiti-invisible.Graffiti-invisible.2022.webp",
          alt: "Modèle de certificat d'authenticité BLACH GALLERY pour un Graffiti invisible",
          caption: "Le modèle de certificat : « Coller ici la photo de votre œuvre avec le graffiti invisible dessus ».",
          width: 899,
          height: 1200
        }
      },
      {
        heading: "Quand les chèvres passent à la télé",
        paragraphs: [
          "L'histoire a d'abord circulé sur la page Facebook du Cabribus, puis France 3 Centre-Val de Loire l'a racontée le 27 février 2023 sous le titre « INSOLITE. Un graffiti \"invisible\" pour que ses chèvres puissent garder leur bus », en se demandant s'il s'agissait d'une première mondiale. Le lendemain, 28 février 2023, l'émission « C à vous la suite » sur France 5 en a parlé en direct, avec Julien Courbet et Jean-Albert Lièvre sur le plateau, dans une séquence sur la cause animale.",
          "Le bus a ensuite fait le tour des réseaux, jusqu'au Portugal, où il est devenu « o autocarro das cabras ». Pas mal pour une œuvre que personne n'a jamais vue."
        ],
        video: {
          src: "/videos/blog/Video.C-a-vous-la-suite.Graffiti-invisible.2023.mp4",
          poster: "/videos/blog/Poster.C-a-vous-la-suite.Graffiti-invisible.2023.webp",
          width: 1280,
          height: 720,
          title: "Le Graffiti invisible dans « C à vous la suite » (France 5, 28 février 2023)",
          caption: "Extrait : le Graffiti invisible sur bus à chèvres évoqué dans « C à vous la suite », France 5, 28 février 2023."
        }
      },
      {
        heading: "Alors, ai-je sauvé une chèvre ?",
        paragraphs: [
          "Disons que j'ai donné à leur abri un argument de plus : on ne déplace pas une œuvre d'art comme on déplace une épave. À l'époque, la propriétaire expliquait que les discussions avec l'administration se poursuivaient. Je n'ai pas de jugement administratif à afficher, mais j'ai un certificat, une facture et des chèvres qui ruminent dans une installation Fluxus. Pour un artiste, c'est déjà une victoire.",
          "Le Graffiti invisible pose une vraie question, sérieusement drôle : qu'est-ce qui fait une œuvre ? La peinture, la signature, le regard, ou le papier qui l'accompagne ? Chez BLACH GALLERY, on pense que l'humour est une forme de réponse."
        ]
      },
      {
        heading: "Vous aussi, vous voulez votre graffiti invisible ?",
        paragraphs: [
          "Le principe est simple : un objet, une histoire, une signature, un certificat. Le résultat est garanti 100 % sans coulure. Écrivez à la galerie à Dardilly : on étudie toutes les surfaces, même celles qui ont des cornes."
        ]
      }
    ],
    faq: [
      {
        q: "Qu'est-ce que le Graffiti invisible de BLACH® ?",
        a: "Une œuvre conceptuelle de 2022 : BLACH® a signé un bus servant d'abri à des chèvres à Senantes (Eure-et-Loir) et lui a délivré un certificat d'authenticité, sans y ajouter de peinture. Style : Fluxus 2.0."
      },
      {
        q: "Combien a coûté le Graffiti invisible ?",
        a: "1 € selon la facture BLACH GALLERY du 20 décembre 2022, frais de port offerts."
      },
      {
        q: "Quels médias en ont parlé ?",
        a: "France 3 Centre-Val de Loire (27 février 2023) et l'émission « C à vous la suite » sur France 5 le 28 février 2023, puis des relais sur les réseaux sociaux, notamment au Portugal."
      }
    ],
    links: [
      { href: "/blog/interview-moscou-dessert-report-blach", label: "Moscou m'a interviewé : la phobie du pinceau" },
      { href: "/artistes/blach", label: "Page artiste BLACH®" },
      { href: "/bio-contact", label: "Contacter la galerie" }
    ],
    en: {
      title: "Invisible graffiti: how I turned a goat bus into a work of art for €1",
      description:
        "BLACH®'s (Maxime Blachère) Invisible Graffiti: a Saviem bus sheltering goats in Senantes, France, became a certified Fluxus 2.0 artwork, as seen on France 3 and France 5.",
      intro:
        "Some artists cover entire walls. One day I covered an 11.3-metre bus with… nothing. Absolutely nothing. A completely invisible artwork, a perfectly visible certificate of authenticity, and an invoice for €1. This is the story of the Invisible Graffiti on a goat bus, the lightest piece BLACH® has ever signed.",
      sections: [
        {
          heading: "In the beginning there was a bus. And goats.",
          paragraphs: [
            "In Senantes, Eure-et-Loir, a local resident parked an old 1980s Saviem bus, no longer on the road, on her land. Its mission: to shelter goats, angora goats originally destined for the slaughterhouse and recycled as eco-friendly lawnmowers. The bus even had a Facebook name: Le Cabribus.",
            "The problem: the authorities did not appreciate this rural furniture and asked for the vehicle to be removed. A bus is a vehicle. A work of art, on the other hand…"
          ]
        },
        {
          heading: "The solution: graffiti nobody can see",
          paragraphs: [
            "The owner called a graffiti artist. The graffiti artist was me. My proposal: invisible graffiti. Not a drop of paint, not a tag, not a single spray can opened. I simply signed the bus and wrote its certificate of authenticity. The bus stayed the same. Its status changed: it became an artwork.",
            "That is pure Fluxus: the work is not in the material, it is in the gesture, the idea and the document. Marcel Duchamp had his urinal, Yves Klein sold the void. I have my goat bus."
          ],
          image: {
            src: "/images/blog/Photo.Bus-a-chevres-certificat.Graffiti-invisible.2022.webp",
            alt: "Goat bus in Senantes and the BLACH® certificate of authenticity for the Invisible Graffiti",
            caption: "The bus, the goats (off camera) and the certificate. The artwork is there, you just can't see it.",
            width: 900,
            height: 1200
          }
        },
        {
          heading: "The most honest spec sheet in art history",
          paragraphs: ["Here is what the certificate says, word for word:"],
          bullets: [
            "Work: Invisible Graffiti on a goat bus — original, unique piece",
            "Technique: mixed media",
            "Dimensions: 11.3 × 2.5 m",
            "Support: bus",
            "Year of creation: 2022",
            "Signature: BLACH®",
            "Style: FLUXUS 2.0"
          ]
        },
        {
          heading: "Price: €1. Shipping: free.",
          paragraphs: [
            "The BLACH GALLERY invoice dated 20 December 2022 reads: “Invisible Graffiti on goat bus”, quantity 1, €1.00, free shipping, paid in cash. A real sale needed a real price. And the price had to match the amount of paint used.",
            "In terms of profit, it is my best margin ever: material cost €0. In terms of shipping, zero risk of breakage: the artwork is already on site, and it weighs as much as a bus."
          ],
          image: {
            src: "/images/blog/Certificat.Graffiti-invisible.Graffiti-invisible.2022.webp",
            alt: "BLACH GALLERY certificate of authenticity template for an Invisible Graffiti",
            caption: "The certificate template: “Stick here the photo of your artwork with the invisible graffiti on it”.",
            width: 899,
            height: 1200
          }
        },
        {
          heading: "When goats go on TV",
          paragraphs: [
            "The story first spread on Le Cabribus Facebook page, then France 3 Centre-Val de Loire covered it on 27 February 2023 under the headline “UNUSUAL. An ‘invisible’ graffiti so her goats can keep their bus”, wondering whether it was a world first. The next day, 28 February 2023, France 5's live show “C à vous la suite” talked about it, with Julien Courbet and Jean-Albert Lièvre on set, in a segment about animal welfare.",
            "The bus then travelled across social media all the way to Portugal, where it became “o autocarro das cabras”. Not bad for an artwork nobody has ever seen."
          ],
          video: {
            src: "/videos/blog/Video.C-a-vous-la-suite.Graffiti-invisible.2023.mp4",
            poster: "/videos/blog/Poster.C-a-vous-la-suite.Graffiti-invisible.2023.webp",
            width: 1280,
            height: 720,
            title: "The Invisible Graffiti on “C à vous la suite” (France 5, 28 February 2023)",
            caption: "Clip: the Invisible Graffiti on a goat bus discussed on “C à vous la suite”, France 5, 28 February 2023."
          }
        },
        {
          heading: "So, did I save a goat?",
          paragraphs: [
            "Let's say I gave their shelter one more argument: you don't remove an artwork the way you remove a wreck. At the time, the owner explained that discussions with the authorities were still ongoing. I have no official ruling to show, but I do have a certificate, an invoice and goats chewing inside a Fluxus installation. For an artist, that is already a win.",
            "The Invisible Graffiti asks a real, seriously funny question: what makes an artwork? The paint, the signature, the gaze, or the paper that comes with it? At BLACH GALLERY we think humour is one kind of answer."
          ]
        },
        {
          heading: "Want your own invisible graffiti?",
          paragraphs: [
            "The principle is simple: an object, a story, a signature, a certificate. Guaranteed 100% drip-free. Write to the gallery in Dardilly, near Lyon: we consider every surface, even the ones with horns."
          ]
        }
      ],
      faq: [
        {
          q: "What is BLACH®'s Invisible Graffiti?",
          a: "A 2022 conceptual artwork: BLACH® signed a bus used as a goat shelter in Senantes (Eure-et-Loir, France) and issued it a certificate of authenticity, without adding any paint. Style: Fluxus 2.0."
        },
        {
          q: "How much did the Invisible Graffiti cost?",
          a: "€1 according to the BLACH GALLERY invoice of 20 December 2022, shipping included."
        },
        {
          q: "Which media covered it?",
          a: "France 3 Centre-Val de Loire (27 February 2023) and France 5's show “C à vous la suite” on 28 February 2023, then social media, including in Portugal."
        }
      ],
      links: [
        { href: "/en/blog/interview-moscou-dessert-report-blach", label: "Moscow interviewed me: brush phobia" },
        { href: "/en/artists/blach", label: "BLACH® artist page" },
        { href: "/en", label: "BLACH GALLERY — English home" }
      ]
    }
  },
  {
    slug: "interview-moscou-dessert-report-blach",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-04",
    title: "Moscou m'a interviewé : phobie du pinceau, Vénus en baskets et 30 exemplaires maximum",
    description:
      "BLACH® (Maxime Blachère) interviewé par Alexandre Lesnikov, rédacteur en chef du magazine russe Dessert Report : Fluxus, Vandal Is Color, Vénus de Blachicelli et projets 2026.",
    intro:
      "Un jour, un client et ami russe m'écrit : « Je veux t'interviewer pour mon magazine. » Je réponds oui avant de réaliser que mes réponses allaient être traduites en cyrillique, une langue où même mon nom devient une œuvre d'art : Максим Блашер. Voici ce que j'ai raconté à Alexandre Lesnikov, rédacteur en chef de Dessert Report, sans pinceau et presque sans mentir.",
    sections: [
      {
        heading: "Maxime, du latin Maximus : « le plus grand » (rien que ça)",
        image: {
          src: "/images/blog/Presse.Dessert-Report-p1.Interview-Moscou.2026.webp",
          alt: "Page 32 du magazine russe Dessert Report : interview de Maxime Blachère (BLACH®), artiste Fluxus, par Alexandre Lesnikov",
          caption: "Dessert Report, p. 32 : « Максим Блашер, célèbre artiste français dans l'esprit Fluxus ». Oui, en cyrillique, ça claque.",
          width: 1147,
          height: 1600
        },
        paragraphs: [
          "Première question : savais-je que Maxime existe aussi en russe, comme Maxime Gorki ? Oui. Mais comme artiste, on me connaît surtout sous la signature BLACH®. Dans l'art, on reconnaît souvent un artiste à sa signature plus qu'à son prénom.",
          "Maximus veut dire « le plus grand » en latin. Pour un artiste, c'est assez drôle : il faut parfois un ego énorme pour oser créer, exposer, vendre et défendre son univers. Chez moi, cet ego cohabite avec le doute, l'autodérision et un solide complexe d'infériorité. C'est peut-être ce mélange bizarre qui fait l'artiste."
        ]
      },
      {
        heading: "Prof de sport, coach de volley, puis Skyrock",
        paragraphs: [
          "Je dessine depuis l'âge de trois ans. Grand-père qui dessinait un peu, parents qui m'emmenaient au musée, bac scientifique option arts plastiques : j'aimais les maths et la physique autant que la musique et l'art. Pour moi, tout est lié : rythme, composition, équilibre, couleur, structure.",
          "Avant de devenir artiste à plein temps, j'ai été une dizaine d'années professeur d'EPS et quinze ans entraîneur de volley, avec une spécialisation en ski alpin et en volley. J'ai commencé à travailler professionnellement vers 2009, après avoir été repéré par la radio Skyrock. En 2016, à 36 ans, j'ai décidé de me consacrer entièrement à l'art."
        ]
      },
      {
        heading: "La Vénus de Blachicelli : Botticelli avec un smartphone",
        image: {
          src: "/images/blog/Presse.Dessert-Report-p2.Interview-Moscou.2026.webp",
          alt: "Page 33 de Dessert Report : la Vénus de Blachicelli de BLACH®, série Vandal Is Color",
          caption: "Dessert Report, p. 33 : les trois fragments de la « Vénus de Blachicelli », version cyrillique.",
          width: 1101,
          height: 1600
        },
        paragraphs: [
          "Alexandre possède la sérigraphie « Vénus de Blachicelli ». L'idée vient de ma série Vandal Is Color, où je revisite, transforme et « vandalise » visuellement des images existantes : photographies, architectures, icônes populaires, chefs-d'œuvre de l'histoire de l'art.",
          "Botticelli a créé une Vénus nue, audacieuse pour son époque. Je lui ai ajouté un collier clouté, un smartphone et une casquette à ses voisins. Certains y voient encore une provocation. Pour moi, c'est précisément le rôle de l'art : poser des questions, transmettre, parfois provoquer, mais toujours défendre la liberté, la culture et l'histoire."
        ]
      },
      {
        heading: "Fluxus, c'est quoi ?",
        paragraphs: [
          "Fluxus veut dire « flux, mouvement ». C'est un courant né dans les années 1960 qui mélange art, musique, poésie, écriture, humour, performance et vie quotidienne. Je me sens proche de cette idée d'un art libre, vivant, accessible, qui sort du cadre trop sérieux des galeries. Oui, je dis ça en tenant une galerie. C'est aussi ça, Fluxus."
        ]
      },
      {
        heading: "Des villes repeintes au marqueur",
        image: {
          src: "/images/blog/Presse.Dessert-Report-p3.Interview-Moscou.2026.webp",
          alt: "Page 34 de Dessert Report : BLACH® dans son atelier de la BLACH GALLERY à Dardilly, au marqueur sur une ville grand format",
          caption: "Dessert Report, p. 34 : l'atelier de Dardilly, pieds sur la table et marqueurs en l'air. Méthode de travail très sérieuse.",
          width: 1232,
          height: 1600
        },
        paragraphs: [
          "Tout est parti presque par instinct : j'ai imprimé la photo d'une ville et je l'ai recouverte de graffitis, de signes, de couleurs et de personnages. Le public a réagi tout de suite. Depuis, Paris, Lyon, New York, Dubaï, Hong Kong, Berlin, Amsterdam, Genève, Annecy, Bruxelles, Sète et le Mont-Saint-Michel y sont passés.",
          "Chaque ville devient un portrait vivant : son architecture, mais aussi ses artistes, ses sportifs, ses savants, ses monuments et ses symboles populaires. Prochaines cibles : Moscou, et de grands formats autour de New York."
        ]
      },
      {
        heading: "La phobie du pinceau",
        paragraphs: [
          "Je travaille surtout au marqueur acrylique, aux crayons de couleur, au pastel, avec des fixatifs, parfois du vernis ou de la résine époxy. Je n'utilise presque jamais de pinceau : je dis souvent que j'ai une « phobie du pinceau ». Mon geste vient du graffiti, du dessin, du trait rapide.",
          "Le processus : une photo libre de droits, une photo dont j'achète les droits de reproduction et de modification, ou une composition créée pour le projet. Je l'imprime en grand sur une toile polyester très résistante, puis je retravaille tout à la main."
        ]
      },
      {
        heading: "30 exemplaires, pas un de plus",
        image: {
          src: "/images/blog/Presse.Dessert-Report-p4.Interview-Moscou.2026.webp",
          alt: "Page 35 de Dessert Report : tour Eiffel graffée par BLACH® et interview sur les éditions limitées à 30 exemplaires",
          caption: "Dessert Report, p. 35 : Paris vandalisée au marqueur, et la règle des 30 exemplaires expliquée aux lecteurs russes.",
          width: 1209,
          height: 1600
        },
        paragraphs: [
          "Mes éditions ne sont pas de simples reproductions décoratives. Elles sont signées, numérotées, limitées à 30 exemplaires maximum et accompagnées d'un certificat d'authenticité. En France, cette limite de 30 exemplaires signés et numérotés compte aussi sur le plan juridique et fiscal : elle distingue l'œuvre d'artiste de la reproduction industrielle.",
          "Quand une série marche très bien et que les 30 exemplaires sont partis, je peux créer une nouvelle version, mais elle doit être différente. C'est arrivé avec Octopus : une version 2, puis une version retournée."
        ]
      },
      {
        heading: "Les projets",
        paragraphs: [
          "Une collaboration avec Art Generation Paris, galerie du Marais, autour de ma série Vintage Posters : les grandes villes européennes revues façon vieilles affiches touristiques, puis vandalisées à la main. Une exposition à Singapour avec la galerie Artaflo, qui développe déjà mon travail à Hong Kong et Singapour. Et BLACH GALLERY à Dardilly, près de Lyon, comme laboratoire vivant : expositions, rencontres, artistes invités, musique, performances.",
          "Le but ne change pas : faire circuler l'art, mélanger les cultures et ajouter de la couleur au monde, avec sérieux, humour et liberté."
        ]
      },
      {
        heading: "Merci Alexandre (et lisez Dessert Report)",
        paragraphs: [
          "Alexandre Lesnikov est rédacteur en chef du magazine russe Dessert Report, et aussi collectionneur : la sérigraphie « Vénus de Blachicelli » est sa pièce préférée de sa collection. Il m'a offert quatre pages, de la page 32 à la page 35, rubrique « Персона ». Quatre pages pour un artiste qui a la phobie du pinceau, c'est beaucoup d'encre.",
          "Merci à lui pour cet entretien exclusif. Si vous lisez le russe, ou si vous aimez simplement voir votre nom en cyrillique, Dessert Report mérite le détour : suivez-le sur Instagram, @dessert.russia."
        ]
      }
    ],
    faq: [
      {
        q: "Qui a interviewé BLACH® pour la Russie ?",
        a: "Alexandre Lesnikov, rédacteur en chef du magazine russe Dessert Report, dans un entretien exclusif."
      },
      {
        q: "Quelle est la technique de BLACH® ?",
        a: "Une image imprimée en grand format, retravaillée à la main au marqueur acrylique, au crayon de couleur et au pastel, parfois vernie ou résinée. Presque jamais de pinceau."
      },
      {
        q: "Combien d'exemplaires dans une édition limitée BLACH® ?",
        a: "30 au maximum, signés, numérotés et accompagnés d'un certificat d'authenticité."
      }
    ],
    links: [
      { href: "/artistes/blach", label: "Page artiste BLACH®" },
      { href: `${SHOP}/collections/originaux-blach`, label: "Originaux BLACH® sur le shop", external: true },
      { href: "/blog/blach-fluxus-moderne", label: "BLACH® : le Fluxus moderne qui casse les codes" },
      { href: "https://www.instagram.com/dessert.russia/", label: "Dessert Report sur Instagram (@dessert.russia)", external: true }
    ],
    en: {
      title: "Moscow interviewed me: brush phobia, Venus in sneakers and 30 copies max",
      description:
        "BLACH® (Maxime Blachère) interviewed by Alexander Lesnikov, editor-in-chief of Russian magazine Dessert Report: Fluxus, Vandal Is Color, the Venus of Blachicelli and 2026 projects.",
      intro:
        "One day a Russian client and friend writes: “I want to interview you for my magazine.” I said yes before realising my answers would be translated into Cyrillic, a script in which even my name becomes an artwork: Максим Блашер. Here is what I told Alexander Lesnikov, editor-in-chief of Dessert Report, without a brush and almost without lying.",
      sections: [
        {
          heading: "Maxime, from the Latin Maximus: “the greatest” (no pressure)",
          image: {
            src: "/images/blog/Presse.Dessert-Report-p1.Interview-Moscou.2026.webp",
            alt: "Page 32 of Russian magazine Dessert Report: interview of Maxime Blachère (BLACH®), Fluxus artist, by Alexander Lesnikov",
            caption: "Dessert Report, p. 32: “Максим Блашер, famous French artist in the spirit of Fluxus”. It looks great in Cyrillic.",
            width: 1147,
            height: 1600
          },
          paragraphs: [
            "First question: did I know Maxime also exists in Russian, like Maxim Gorky? Yes. But as an artist I am mostly known by my signature, BLACH®. In art, people often recognise an artist by the signature rather than the first name.",
            "Maximus means “the greatest” in Latin. For an artist that is quite funny: sometimes you need a huge ego to dare to create, exhibit, sell and defend your universe. In my case that ego lives with doubt, self-mockery and a solid inferiority complex. Maybe that strange mix is what makes an artist."
          ]
        },
        {
          heading: "PE teacher, volleyball coach, then Skyrock",
          paragraphs: [
            "I have been drawing since I was three. A grandfather who drew a little, parents who took me to museums, a science baccalaureate with a visual-arts option: I loved maths and physics as much as music and art. To me it is all connected: rhythm, composition, balance, colour, structure.",
            "Before becoming a full-time artist I was a PE teacher for about ten years and a volleyball coach for fifteen, specialising in alpine skiing and volleyball. I started working professionally around 2009, after being spotted by the French national radio station Skyrock. In 2016, at 36, I decided to devote myself entirely to art."
          ]
        },
        {
          heading: "The Venus of Blachicelli: Botticelli with a smartphone",
          image: {
            src: "/images/blog/Presse.Dessert-Report-p2.Interview-Moscou.2026.webp",
            alt: "Page 33 of Dessert Report: the Venus of Blachicelli by BLACH®, Vandal Is Color series",
            caption: "Dessert Report, p. 33: the three fragments of the “Venus of Blachicelli”, Cyrillic edition.",
            width: 1101,
            height: 1600
          },
          paragraphs: [
            "Alexander owns the screen print “Venus of Blachicelli”. The idea comes from my Vandal Is Color series, in which I revisit, transform and visually “vandalise” existing images: photographs, architecture, pop icons and masterpieces of art history.",
            "Botticelli painted a naked Venus, bold for her time. I gave her a studded choker, a smartphone, and caps for her neighbours. Some people still see it as provocation. For me that is exactly the role of art: to ask questions, pass on knowledge, sometimes provoke, but always defend freedom, culture and history."
          ]
        },
        {
          heading: "What is Fluxus?",
          paragraphs: [
            "Fluxus means “flow, movement”. It is an art movement born in the 1960s that mixes art, music, poetry, writing, humour, performance and everyday life. I feel close to that idea of free, living, accessible art that steps outside the overly serious frame of galleries. Yes, I say that while running a gallery. That is Fluxus too."
          ]
        },
        {
          heading: "Cities repainted with markers",
          image: {
            src: "/images/blog/Presse.Dessert-Report-p3.Interview-Moscou.2026.webp",
            alt: "Page 34 of Dessert Report: BLACH® in his BLACH GALLERY studio in Dardilly, working with markers on a large city piece",
            caption: "Dessert Report, p. 34: the Dardilly studio, feet on the table, markers in the air. A very serious working method.",
            width: 1232,
            height: 1600
          },
          paragraphs: [
            "It started almost by instinct: I printed a photo of a city and covered it with graffiti, signs, colours and characters. The public reacted immediately. Since then Paris, Lyon, New York, Dubai, Hong Kong, Berlin, Amsterdam, Geneva, Annecy, Brussels, Sète and Mont-Saint-Michel have all been through it.",
            "Each city becomes a living portrait: its architecture, but also its artists, athletes, scientists, monuments and popular symbols. Next targets: Moscow, and large formats around New York."
          ]
        },
        {
          heading: "Brush phobia",
          paragraphs: [
            "I work mainly with acrylic markers, coloured pencils and pastel, with fixatives and sometimes varnish or epoxy resin. I almost never use a brush: I often joke that I have “brush phobia”. My gesture comes from graffiti, drawing and the fast line.",
            "The process: a royalty-free photo, a photo whose reproduction and modification rights I buy, or a composition created for the project. I print it large on a very strong polyester canvas, then rework everything by hand."
          ]
        },
        {
          heading: "30 copies, not one more",
          image: {
            src: "/images/blog/Presse.Dessert-Report-p4.Interview-Moscou.2026.webp",
            alt: "Page 35 of Dessert Report: Eiffel Tower graffitied by BLACH® and interview on editions limited to 30 copies",
            caption: "Dessert Report, p. 35: Paris vandalised with markers, and the 30-copy rule explained to Russian readers.",
            width: 1209,
            height: 1600
          },
          paragraphs: [
            "My editions are not mere decorative reproductions. They are signed, numbered, limited to 30 copies maximum and come with a certificate of authenticity. In France, that limit of 30 signed and numbered copies also matters legally and for tax purposes: it distinguishes an artist's edition from industrial reproduction.",
            "When a series sells out its 30 copies, I can create a new version, but it has to be different. That happened with Octopus: a version 2, then an upside-down version."
          ]
        },
        {
          heading: "What's next",
          paragraphs: [
            "A collaboration with Art Generation Paris, a gallery in the Marais, around my Vintage Posters series: major European cities seen as old travel posters, then vandalised by hand. An exhibition in Singapore with Artaflo gallery, which already represents my work in Hong Kong and Singapore. And BLACH GALLERY in Dardilly, near Lyon, as a living lab: exhibitions, meetings, guest artists, music and performances.",
            "The goal stays the same: keep art moving, mix cultures and add colour to the world, with seriousness, humour and freedom."
          ]
        },
        {
          heading: "Thank you Alexander (and read Dessert Report)",
          paragraphs: [
            "Alexander Lesnikov is editor-in-chief of the Russian magazine Dessert Report, and a collector too: the “Venus of Blachicelli” screen print is his favourite piece in his collection. He gave me four pages, 32 to 35, in the “Персона” section. Four pages for an artist with brush phobia is a lot of ink.",
            "Thanks to him for this exclusive interview. If you read Russian, or simply enjoy seeing your name in Cyrillic, Dessert Report is well worth a look: follow it on Instagram, @dessert.russia."
          ]
        }
      ],
      faq: [
        {
          q: "Who interviewed BLACH® for Russia?",
          a: "Alexander Lesnikov, editor-in-chief of the Russian magazine Dessert Report, in an exclusive interview."
        },
        {
          q: "What is BLACH®'s technique?",
          a: "A large-format printed image reworked by hand with acrylic markers, coloured pencils and pastel, sometimes varnished or resined. Almost never a brush."
        },
        {
          q: "How many copies are in a BLACH® limited edition?",
          a: "30 at most, signed, numbered and accompanied by a certificate of authenticity."
        }
      ],
      links: [
        { href: "/en/artists/blach", label: "BLACH® artist page" },
        { href: `${SHOP}/en/collections/originaux-blach`, label: "BLACH® originals in the shop", external: true },
        { href: "/en", label: "BLACH GALLERY — English home" },
        { href: "https://www.instagram.com/dessert.russia/", label: "Dessert Report on Instagram (@dessert.russia)", external: true }
      ]
    }
  }
];

export const getFluxusArticle = (slug: string) => fluxusArticles.find((a) => a.slug === slug);
