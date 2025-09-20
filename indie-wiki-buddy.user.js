// ==UserScript==
// @name         Indie Wiki Buddy
// @namespace    https://getindie.wiki/
// @version      1.0.0
// @description  Redirects you from corporate wiki farms to independent wikis
// @match        *://*.fandom.com/*
// @match        *://*.neoseeker.com/*
// @match        *://*.nixos.wiki/*
// @match        *://*.wiki.fextralife.com/*
// @grant        GM.setValue
// @grant        GM.getValue
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
  "use strict";

  const SITES_DATA = {
  "tokipona.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikipesija.org",
      "destination_main_page": "lipu_open",
      "origin_main_page": "lipu_lawa"
    }
  },
  "minecraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/lzh": {
        "destination_base_url": "lzh.minecraft.wiki",
        "destination_main_page": "\u7926\u85dd\u5927\u5178",
        "origin_main_page": "\u7926\u85dd\u5927\u5178"
      },
      "/es": {
        "destination_base_url": "es.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/th": {
        "destination_base_url": "th.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/fr": {
        "destination_base_url": "fr.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/ko": {
        "destination_base_url": "ko.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/de": {
        "destination_base_url": "de.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/uk": {
        "destination_base_url": "uk.minecraft.wiki",
        "destination_main_page": "\u0413\u043e\u043b\u043e\u0432\u043d\u0430_\u0441\u0442\u043e\u0440\u0456\u043d\u043a\u0430",
        "origin_main_page": "\u0413\u043e\u043b\u043e\u0432\u043d\u0430_\u0441\u0442\u043e\u0440\u0456\u043d\u043a\u0430"
      },
      "/pl": {
        "destination_base_url": "minewiki.pl",
        "destination_main_page": "Strona_g\u0142\u00f3wna",
        "origin_main_page": "Strona_g\u0142\u00f3wna",
        "destination_search_path": "/index.php",
        "destination_content_path": "/"
      },
      "/ru": {
        "destination_base_url": "ru.minecraft.wiki",
        "destination_main_page": "\u0417\u0430\u0433\u043b\u0430\u0432\u043d\u0430\u044f_\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430",
        "origin_main_page": "\u0417\u0430\u0433\u043b\u0430\u0432\u043d\u0430\u044f_\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430"
      },
      "/pt": {
        "destination_base_url": "pt.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/it": {
        "destination_base_url": "it.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/zh": {
        "destination_base_url": "zh.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/nl": {
        "destination_base_url": "nl.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      },
      "/ja": {
        "destination_base_url": "ja.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      }
    },
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft_Wiki"
    }
  },
  "amiibo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "es.amiibopedia.com",
        "destination_main_page": "Amiibopedia",
        "origin_main_page": "Amiibopedia"
      }
    },
    "default": null
  },
  "animalcrossing.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "animalcrossing.wikidex.net",
        "destination_main_page": "Portada",
        "origin_main_page": "Portada"
      },
      "/de": {
        "destination_base_url": "animalcrossingwiki.de",
        "destination_main_page": "start",
        "origin_main_page": "Animal_Crossing_Wiki",
        "destination_platform": "dokuwiki",
        "destination_search_path": "/doku.php",
        "destination_content_path": "/"
      }
    },
    "default": {
      "destination_base_url": "nookipedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Animal_Crossing_Wiki",
      "destination_search_path": "/w/index.php"
    }
  },
  "ark.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "ark.wiki.gg/es",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/th": {
        "destination_base_url": "ark.wiki.gg/th",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/fr": {
        "destination_base_url": "ark.wiki.gg/fr",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/de": {
        "destination_base_url": "ark.wiki.gg/de",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/pl": {
        "destination_base_url": "ark.wiki.gg/pl",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/ru": {
        "destination_base_url": "ark.wiki.gg/ru",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/pt-br": {
        "destination_base_url": "ark.wiki.gg/pt-br",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/it": {
        "destination_base_url": "ark.wiki.gg/it",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      },
      "/ja": {
        "destination_base_url": "ark.wiki.gg/ja",
        "destination_main_page": "ARK_Wiki",
        "origin_main_page": "ARK_Survival_Evolved_Wiki"
      }
    },
    "default": {
      "destination_base_url": "ark.wiki.gg",
      "destination_main_page": "ARK_Wiki",
      "origin_main_page": "ARK_Survival_Evolved_Wiki"
    }
  },
  "calamitymod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "calamitymod.wiki.gg/es",
        "destination_main_page": "Wiki_Calamity_Mod_en_Espa\u00f1ol",
        "origin_main_page": "Wiki_Calamity_Mod"
      }
    },
    "default": {
      "destination_base_url": "calamitymod.wiki.gg",
      "destination_main_page": "Calamity_Mod_Wiki",
      "origin_main_page": "Calamity_Mod_Wiki"
    }
  },
  "clashofclans.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "clashofclans.wiki.gg/es",
        "destination_main_page": "Wiki_Clash_of_Clans_en_Espa\u00f1ol",
        "origin_main_page": "Wiki_Clash_of_Clans_en_Espa\u00f1ol"
      },
      "/fr": {
        "destination_base_url": "wiki.clashofclans.fr",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_Clash_of_Clans"
      }
    },
    "default": null
  },
  "coromon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "coromon.wiki.gg/es",
        "destination_main_page": "Coromon_Wiki",
        "origin_main_page": "Coromon_Wiki"
      }
    },
    "default": {
      "destination_base_url": "coromon.wiki.gg",
      "destination_main_page": "Coromon_Wiki",
      "origin_main_page": "Coromon_Wiki"
    }
  },
  "deeprockgalactic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "deeprockgalactic.wiki.gg/es",
        "destination_main_page": "Deep_Rock_Galactic_Wiki",
        "origin_main_page": "Deep_Rock_Galactic_Wiki"
      }
    },
    "default": {
      "destination_base_url": "deeprockgalactic.wiki.gg",
      "destination_main_page": "Deep_Rock_Galactic_Wiki",
      "origin_main_page": "Deep_Rock_Galactic_Wiki"
    }
  },
  "deltarune.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "es.deltarune.wiki",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Wikia_Deltarune"
      },
      "/zh": {
        "destination_base_url": "zh.deltarune.wiki",
        "destination_main_page": "Deltarune_Wiki",
        "origin_main_page": "Deltarune_Wiki"
      }
    },
    "default": {
      "destination_base_url": "deltarune.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "halflife.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "combineoverwiki.net",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Portada"
      },
      "/ru": {
        "destination_base_url": "combineoverwiki.net",
        "destination_main_page": "Main_Page",
        "origin_main_page": "\u0417\u0430\u0433\u043b\u0430\u0432\u043d\u0430\u044f_\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430"
      }
    },
    "default": null
  },
  "pokemon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "www.wikidex.net",
        "destination_main_page": "WikiDex",
        "origin_main_page": "Pok\u00e9mon_Wiki"
      },
      "/fr": {
        "destination_base_url": "www.pokepedia.fr",
        "destination_main_page": "Portail:Accueil",
        "origin_main_page": "Wiki_Pok\u00e9mon",
        "destination_content_path": "/"
      },
      "/de": {
        "destination_base_url": "www.pokewiki.de",
        "destination_main_page": "Hauptseite",
        "origin_main_page": "Pok\u00e9mon_Wiki",
        "destination_content_path": "/"
      },
      "/it": {
        "destination_base_url": "wiki.pokemoncentral.it",
        "destination_main_page": "Home",
        "origin_main_page": "Analisi_Pok\u00e9mon_Wiki",
        "destination_content_path": "/"
      },
      "/zh": {
        "destination_base_url": "wiki.52poke.com",
        "destination_main_page": "\u4e3b\u9875",
        "origin_main_page": "Pokemon"
      },
      "/zh-hk": {
        "destination_base_url": "wiki.52poke.com",
        "destination_main_page": "\u4e3b\u9875",
        "origin_main_page": "\u5bf5\u7269\u5c0f\u7cbe\u9748\u767e\u79d1"
      },
      "/ja": {
        "destination_base_url": "wiki.\u30dd\u30b1\u30e2\u30f3.com",
        "destination_main_page": "\u30e1\u30a4\u30f3\u30da\u30fc\u30b8",
        "origin_main_page": "\u30dd\u30b1\u30c3\u30c8\u30e2\u30f3\u30b9\u30bf\u30fc_Wiki",
        "destination_search_path": "/w/index.php"
      }
    },
    "default": {
      "destination_base_url": "bulbapedia.bulbagarden.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Pok\u00e9mon_Wiki",
      "destination_search_path": "/w/index.php"
    }
  },
  "southpark.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "southpark.wiki.gg/es",
        "destination_main_page": "South_Park_Wiki",
        "origin_main_page": "South_Park_Wiki"
      },
      "/de": {
        "destination_base_url": "southpark.wiki.gg/de",
        "destination_main_page": "South_Park_Wiki",
        "origin_main_page": "South_Park_Wiki"
      }
    },
    "default": {
      "destination_base_url": "southpark.wiki.gg",
      "destination_main_page": "South_Park_Archives",
      "origin_main_page": "South_Park_Archives"
    }
  },
  "splatoon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "es.splatoonwiki.org",
        "destination_main_page": "P\u00e1gina_principal",
        "origin_main_page": "Splatoon_Wiki"
      },
      "/fr": {
        "destination_base_url": "fr.splatoonwiki.org",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_Splatoon"
      }
    },
    "default": {
      "destination_base_url": "splatoonwiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Splatoon_Wiki"
    }
  },
  "stardewvalley.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "es.stardewvalleywiki.com",
        "destination_main_page": "Stardew_Valley_Wiki",
        "origin_main_page": "Wikia_Stardew_Valley"
      },
      "/de": {
        "destination_base_url": "de.stardewvalleywiki.com",
        "destination_main_page": "Stardew_Valley_Wiki",
        "origin_main_page": "Stardew_Valley_Wiki"
      }
    },
    "default": {
      "destination_base_url": "stardewvalleywiki.com",
      "destination_main_page": "Stardew_Valley_Wiki",
      "origin_main_page": "Stardew_Valley_Wiki"
    }
  },
  "supersmashbros.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "es.ssbwiki.com",
        "destination_main_page": "SmashPedia",
        "origin_main_page": "Smashpedia"
      }
    },
    "default": {
      "destination_base_url": "www.ssbwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Smashpedia",
      "destination_content_path": "/"
    }
  },
  "team-fortress.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "wiki.teamfortress.com",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Wiki_Team_Fortress"
      },
      "/pt-br": {
        "destination_base_url": "wiki.teamfortress.com",
        "destination_main_page": "Main_Page",
        "origin_main_page": "P\u00e1gina_principal"
      }
    },
    "default": null
  },
  "terraria.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "terraria.wiki.gg/es",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Wiki_Terraria"
      },
      "/fr": {
        "destination_base_url": "terraria.wiki.gg/fr",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/ko": {
        "destination_base_url": "terraria.wiki.gg/ko",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/de": {
        "destination_base_url": "terraria.wiki.gg/de",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/uk": {
        "destination_base_url": "terraria.wiki.gg/uk",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/pl": {
        "destination_base_url": "terraria.wiki.gg/pl",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/ru": {
        "destination_base_url": "terraria.wiki.gg/ru",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/pt": {
        "destination_base_url": "terraria.wiki.gg/pt",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/zh": {
        "destination_base_url": "terraria.wiki.gg/zh",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      },
      "/hu": {
        "destination_base_url": "terraria.wiki.gg/hu",
        "destination_main_page": "Terraria_Wiki",
        "origin_main_page": "Terraria_Wiki"
      }
    },
    "default": {
      "destination_base_url": "terraria.wiki.gg",
      "destination_main_page": "Terraria_Wiki",
      "origin_main_page": "Terraria_Wiki"
    }
  },
  "touhou.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/es": {
        "destination_base_url": "es.touhouwiki.net",
        "destination_main_page": "Touhou_Wiki",
        "origin_main_page": "P\u00e1gina_principal"
      },
      "/fr": {
        "destination_base_url": "fr.touhouwiki.net",
        "destination_main_page": "Touhou_Wiki",
        "origin_main_page": "Touhou_Wiki"
      },
      "/de": {
        "destination_base_url": "de.touhouwiki.net",
        "destination_main_page": "Touhou_Wiki",
        "origin_main_page": "Touhou_Wiki"
      },
      "/pl": {
        "destination_base_url": "pl.touhouwiki.net",
        "destination_main_page": "Touhou_Wiki",
        "origin_main_page": "Touhou_Wiki"
      },
      "/ru": {
        "destination_base_url": "ru.touhouwiki.net",
        "destination_main_page": "\u0417\u0430\u0433\u043b\u0430\u0432\u043d\u0430\u044f_\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430",
        "origin_main_page": "\u0417\u0430\u0433\u043b\u0430\u0432\u043d\u0430\u044f_\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430"
      },
      "/zh": {
        "destination_base_url": "zh.touhouwiki.net",
        "destination_main_page": "\u6771\u65b9\u7dad\u57fa",
        "origin_main_page": "\u4e1c\u65b9Project_Wiki"
      }
    },
    "default": {
      "destination_base_url": "en.touhouwiki.net",
      "destination_main_page": "Touhou_Wiki",
      "origin_main_page": "Touhou_Wiki"
    }
  },
  "simpsons.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/sv": {
        "destination_base_url": "sv.simpsonswiki.com",
        "destination_main_page": "Huvudsida",
        "origin_main_page": "Wikisimpsons"
      },
      "/de": {
        "destination_base_url": "simpsonspedia.net",
        "destination_main_page": "Simpsonspedia",
        "origin_main_page": "Simpsons-Wiki",
        "destination_search_path": "/index.php",
        "destination_content_path": "/"
      }
    },
    "default": {
      "destination_base_url": "simpsonswiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Simpsons_Wiki"
    }
  },
  "wiki-arcane.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "arcanefr.miraheze.org",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_Wiki_Arcane"
      }
    },
    "default": null
  },
  "galactica.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fr.battlestarwiki.ddns.net",
        "destination_main_page": "Accueil",
        "origin_main_page": "Accueil"
      }
    },
    "default": {
      "destination_base_url": "en.battlestarwiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Battlestar_Galactica_Wiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/"
    }
  },
  "bindingofisaacrebirth.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "bindingofisaacrebirth.wiki.gg/fr",
        "destination_main_page": "Binding_of_Isaac:_Rebirth_Wiki",
        "origin_main_page": "Binding_of_Isaac:_Rebirth_Wiki"
      }
    },
    "default": {
      "destination_base_url": "bindingofisaacrebirth.wiki.gg",
      "destination_main_page": "Binding_of_Isaac:_Rebirth_Wiki",
      "origin_main_page": "Binding_of_Isaac:_Rebirth_Wiki"
    }
  },
  "deadbydaylight.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "deadbydaylight.wiki.gg/fr",
        "destination_main_page": "Wiki_Dead_by_Daylight",
        "origin_main_page": "Wiki_Dead_by_Daylight"
      }
    },
    "default": {
      "destination_base_url": "deadbydaylight.wiki.gg",
      "destination_main_page": "Dead_by_Daylight_Wiki",
      "origin_main_page": "Dead_by_Daylight_Wiki"
    }
  },
  "dofuswiki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wiki-dofus.eu",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_Dofus"
      }
    },
    "default": null
  },
  "dont-starve.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "dontstarve.wiki.gg/fr",
        "destination_main_page": "Wiki_Don't_starve",
        "origin_main_page": "Wiki_Don't_starve"
      }
    },
    "default": null
  },
  "dragonquest.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wikidragonquest.fr",
        "destination_main_page": "Wiki_Dragon_Quest",
        "origin_main_page": "Wiki_Dragon_Quest"
      }
    },
    "default": null
  },
  "evangelion.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "shinwikievangelionfr.miraheze.org",
        "destination_main_page": "Wiki_Evangelion",
        "origin_main_page": "Wiki_Evangelion"
      }
    },
    "default": {
      "destination_base_url": "wiki.evageeks.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page",
      "destination_content_path": "/"
    }
  },
  "fallout.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fallout-wiki.com",
        "destination_main_page": "Accueil",
        "origin_main_page": "Accueil"
      }
    },
    "default": {
      "destination_base_url": "fallout.wiki",
      "destination_main_page": "Fallout_Wiki",
      "origin_main_page": "Fallout_Wiki",
      "destination_content_path": "/wiki/"
    }
  },
  "forgeofempires.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fr.wiki.forgeofempires.com",
        "destination_main_page": "Accueil",
        "origin_main_page": "Forge_of_Empires_Wiki"
      }
    },
    "default": null
  },
  "gameofthrones.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "www.lagardedenuit.com/wiki",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_Game_of_Thrones"
      },
      "/pt-br": {
        "destination_base_url": "wiki.geloefogo.com",
        "destination_main_page": "P\u00e1gina_principal",
        "origin_main_page": "Game_of_Thrones_Wiki",
        "destination_content_path": "/index.php/"
      }
    },
    "default": null
  },
  "grepolis.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wiki.fr.grepolis.com",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_Grepolis"
      }
    },
    "default": null
  },
  "guildwars.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "www.gwiki.fr",
        "destination_main_page": "Accueil",
        "origin_main_page": "Guild_Wars_Wikia"
      }
    },
    "default": null
  },
  "gundam.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "gundamfr.miraheze.org",
        "destination_main_page": "Wiki_Gundam_FR",
        "origin_main_page": "Wiki_Gundam"
      }
    },
    "default": null
  },
  "halo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wiki.halo.fr",
        "destination_main_page": "Accueil",
        "origin_main_page": "Halo_Nation"
      }
    },
    "default": {
      "destination_base_url": "www.halopedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Halo_Alpha"
    }
  },
  "kerbalspaceprogram.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wiki.kerbalspaceprogram.com",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Wiki_KerbalSpaceProgram"
      }
    },
    "default": {
      "destination_base_url": "wiki.kerbalspaceprogram.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Kerbal_Space_Program_Wiki"
    }
  },
  "kirby.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wiki-kirby.fr",
        "destination_main_page": "Accueil",
        "origin_main_page": "Kirby_Wiki"
      }
    },
    "default": {
      "destination_base_url": "wikirby.com",
      "destination_main_page": "Kirby_Wiki",
      "origin_main_page": "Kirby_Wiki",
      "destination_search_path": "/w/index.php"
    }
  },
  "la-roue-du-temps.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "encyclo.rouedutemps.fr",
        "destination_main_page": "Accueil",
        "origin_main_page": "Wiki_La_Roue_du_Temps"
      }
    },
    "default": null
  },
  "lethal-company.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "lethal.miraheze.org",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Wiki_Lethal_Company"
      },
      "/de": {
        "destination_base_url": "lethal.miraheze.org",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Lethal_Company_Wiki"
      },
      "/ru": {
        "destination_base_url": "lethal.miraheze.org",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Lethal_Company_Wiki"
      }
    },
    "default": {
      "destination_base_url": "lethal.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Lethal_Company_Wiki"
    }
  },
  "mario.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wikimario.fr",
        "destination_main_page": "Wiki_Mario",
        "origin_main_page": "Wiki_Mario"
      },
      "/it": {
        "destination_base_url": "www.mariowiki.it",
        "destination_main_page": "Pagina_principale",
        "origin_main_page": "Mario_Wiki"
      }
    },
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Mario_Wiki"
    }
  },
  "metin2.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fr-wiki.metin2.gameforge.com",
        "destination_main_page": "Accueil",
        "origin_main_page": "Accueil"
      }
    },
    "default": null
  },
  "minecraft-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fr.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Wiki_Minecraft"
      },
      "/zh": {
        "destination_base_url": "zh.minecraft.wiki",
        "destination_main_page": "Minecraft_Wiki",
        "origin_main_page": "Minecraft_Wiki"
      }
    },
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft_Wiki"
    }
  },
  "satisfactory.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "satisfactory.wiki.gg/fr",
        "destination_main_page": "Satisfactory_Wiki",
        "origin_main_page": "Satisfactory_Wiki"
      }
    },
    "default": {
      "destination_base_url": "satisfactory.wiki.gg",
      "destination_main_page": "Satisfactory_Wiki",
      "origin_main_page": "Satisfactory_Wiki"
    }
  },
  "stardew-valley-fr.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fr.stardewvalleywiki.com",
        "destination_main_page": "Stardew_Valley_Wiki",
        "origin_main_page": "Home"
      }
    },
    "default": null
  },
  "temtem.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "temtem.wiki.gg/fr",
        "destination_main_page": "Temtem_Wiki",
        "origin_main_page": "Temtem_Wiki"
      }
    },
    "default": {
      "destination_base_url": "temtem.wiki.gg",
      "destination_main_page": "Temtem_Wiki",
      "origin_main_page": "Temtem_Wiki"
    }
  },
  "warhammer40k.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "wh40k-fr.lexicanum.com",
        "destination_main_page": "Accueil",
        "origin_main_page": "Accueil"
      }
    },
    "default": {
      "destination_base_url": "wh40k.lexicanum.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Warhammer_40k_Wiki"
    }
  },
  "zelda.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fr": {
        "destination_base_url": "fr.zeldawiki.wiki",
        "destination_main_page": "Zelda_Wiki",
        "origin_main_page": "ZeldaWiki"
      },
      "/de": {
        "destination_base_url": "www.zeldapendium.de",
        "destination_main_page": "Zeldapendium:Hauptseite",
        "origin_main_page": "Zeldapedia:Hauptseite"
      }
    },
    "default": {
      "destination_base_url": "zeldawiki.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "portal.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fi": {
        "destination_base_url": "theportalwiki.com",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Portal_Wiki"
      },
      "/ru": {
        "destination_base_url": "theportalwiki.com",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Portal_\u0432\u0438\u043a\u0438"
      }
    },
    "default": null
  },
  "starwars.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fi": {
        "destination_base_url": "www.jedipedia.fi",
        "destination_main_page": "Etusivu",
        "origin_main_page": "Etusivu"
      },
      "/tr": {
        "destination_base_url": "starwarsturkiye.com",
        "destination_main_page": "Anasayfa",
        "origin_main_page": "Ana_sayfa",
        "destination_search_path": "/wiki/index.php"
      }
    },
    "default": null
  },
  "junapedia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/fi": {
        "destination_base_url": "junat.shoutwiki.com",
        "destination_main_page": "Etusivu",
        "origin_main_page": "Juna_Wikia"
      }
    },
    "default": null
  },
  "detektivconan.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "conanwiki.org",
      "destination_main_page": "Hauptseite",
      "origin_main_page": "Detektiv_Conan_Wiki"
    }
  },
  "gronkh.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/de": {
        "destination_base_url": "gronkh-wiki.de",
        "destination_main_page": "Hauptseite",
        "origin_main_page": "Gronkh_Wiki"
      }
    },
    "default": null
  },
  "starcitizen.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/de": {
        "destination_base_url": "star-citizen.wiki",
        "destination_main_page": "Star_Citizen_Wiki",
        "origin_main_page": "Star_Citizen_Wiki"
      }
    },
    "default": {
      "destination_base_url": "starcitizen.tools",
      "destination_main_page": "Star_Citizen_Wiki",
      "origin_main_page": "Star_Citizen_Wiki"
    }
  },
  "tombraider.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/de": {
        "destination_base_url": "www.wikiraider.de",
        "destination_main_page": "Hauptseite",
        "origin_main_page": "Tomb_Raider_Wiki"
      }
    },
    "default": {
      "destination_base_url": "www.wikiraider.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Tomb_Raider_Wiki"
    }
  },
  "half-life.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pl": {
        "destination_base_url": "combineoverwiki.net",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Half-Life_Wiki"
      }
    },
    "default": {
      "destination_base_url": "combineoverwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "rayman.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/script-pl/index.php",
      "destination_content_path": "/wiki/pl/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pl": {
        "destination_base_url": "raymanpc.com",
        "destination_main_page": "Strona_g\u0142\u00f3wna",
        "origin_main_page": "Rayman_Wiki"
      }
    },
    "default": {
      "destination_base_url": "raymanpc.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Special:LanguageWikisIndex",
      "destination_search_path": "/wiki/script-en/index.php",
      "destination_content_path": "/wiki/en/"
    }
  },
  "teamfortress.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pl": {
        "destination_base_url": "wiki.teamfortress.com",
        "destination_main_page": "Main_Page",
        "origin_main_page": "Team_Fortress_Wiki"
      }
    },
    "default": {
      "destination_base_url": "wiki.teamfortress.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Team_Fortress_Wiki"
    }
  },
  "terraria-calamity-mod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/ru": {
        "destination_base_url": "calamitymod.wiki.gg/ru",
        "destination_main_page": "Calamity_Mod_Wiki",
        "origin_main_page": "Terraria_Calamity_Mod_\u0432\u0438\u043a\u0438"
      },
      "/zh": {
        "destination_base_url": "calamitymod.wiki.gg/zh",
        "destination_main_page": "Calamity_Mod_Wiki",
        "origin_main_page": "Terraria_Calamity_Mod_\u4e2d\u6587_Wiki"
      }
    },
    "default": null
  },
  "rainworld.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/ru": {
        "destination_base_url": "rainworld.miraheze.org",
        "destination_main_page": "Rain_World_Wiki",
        "origin_main_page": "Rain_World_Wiki_Rus"
      }
    },
    "default": null
  },
  "scp-secret-laboratory.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/ru": {
        "destination_base_url": "ru.scpslgame.com",
        "destination_main_page": "\u0417\u0430\u0433\u043b\u0430\u0432\u043d\u0430\u044f_\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430",
        "origin_main_page": "SCP:_Secret_Laboratory_\u0432\u0438\u043a\u0438"
      }
    },
    "default": {
      "destination_base_url": "en.scpslgame.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "SCP:_Secret_Laboratory_Official_Wiki"
    }
  },
  "1000xresist.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "1000xresist.wiki.gg",
      "destination_main_page": "1000xRESIST_Wiki",
      "origin_main_page": "1000xRESIST_Wiki"
    }
  },
  "100orangejuice.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "orangejuice.wiki",
      "destination_main_page": "100%_Orange_Juice_Wiki",
      "origin_main_page": "100%_Orange_Juice_Wiki"
    }
  },
  "onehundredpercentorangejuice-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "orangejuice.wiki",
      "destination_main_page": "100%_Orange_Juice_Wiki",
      "origin_main_page": "100%_Orange_Juice_Wiki"
    }
  },
  "18trip.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.18t.rip",
      "destination_main_page": "18TRIP_Wiki",
      "origin_main_page": "18_TRIP_Wiki"
    }
  },
  "2xko.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mw/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "2xko.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "2XKO_Wiki"
    }
  },
  "7daystodie.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "7daystodie.wiki.gg",
      "destination_main_page": "7_Days_to_Die_Wiki",
      "origin_main_page": "7_Days_to_Die_Wiki"
    }
  },
  "abiotic-factor.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "abioticfactor.wiki.gg",
      "destination_main_page": "Abiotic_Factor_Wiki",
      "origin_main_page": "Abiotic_Factor_Wiki"
    }
  },
  "acecombat.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pt-br": {
        "destination_base_url": "acecombat.wiki.gg/pt-br",
        "destination_main_page": "P\u00e1gina_principal",
        "origin_main_page": "P\u00e1gina_principal"
      },
      "/zh": {
        "destination_base_url": "acecombat.wiki.gg/zh",
        "destination_main_page": "Ace_Combat_\u4e2d\u6587_Wiki",
        "origin_main_page": "\u9996\u9801"
      },
      "/ja": {
        "destination_base_url": "acecombat.wiki.gg/ja",
        "destination_main_page": "ACES_WIKI",
        "origin_main_page": "ACES_WIKI"
      }
    },
    "default": {
      "destination_base_url": "acecombat.wiki.gg",
      "destination_main_page": "Ace_Combat_Wiki",
      "origin_main_page": "Acepedia"
    }
  },
  "advancewars.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "warswiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Advance_Wars_Wiki"
    }
  },
  "advancewars.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "warswiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "theadventurezone.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "adventurezonewiki.miraheze.org",
      "destination_main_page": "The_Adventure_Zone_Wiki",
      "origin_main_page": "The_Adventure_Zone_Wiki"
    }
  },
  "after-inc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "afterinc.wiki.gg",
      "destination_main_page": "After_Inc._Wiki",
      "origin_main_page": "After_Inc._Wiki"
    }
  },
  "against-the-storm.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Against_the_Storm",
      "destination_main_page": "Against_the_Storm_Official_Wiki",
      "origin_main_page": "Against_the_Storm_Wiki"
    }
  },
  "aground.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "aground.wiki.gg",
      "destination_main_page": "Aground_Wiki",
      "origin_main_page": "Aground_Wiki"
    }
  },
  "ahatintime.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ahatintime.wiki.gg",
      "destination_main_page": "A_Hat_in_Time_Wiki",
      "origin_main_page": "A_Hat_in_Time_Wiki"
    }
  },
  "aibo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "aibo.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "AIBO_Wiki"
    }
  },
  "akudamadrive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "akudamadrive.miraheze.org",
      "destination_main_page": "Akudama_Drive_Wiki",
      "origin_main_page": "Akudama_Drive_Wiki"
    }
  },
  "alphaver.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "alphaver.miraheze.org",
      "destination_main_page": "AlphaVer_Wiki",
      "origin_main_page": "AlphaVer_Wiki"
    }
  },
  "altverz.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "altverz.wiki.gg",
      "destination_main_page": "Plants_vs._Zombies_2:_Alternate_UniverZ_Wiki",
      "origin_main_page": "Plants_vs._Zombies_2:_Alternate_UniverZ_Wiki"
    }
  },
  "android.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "androidwiki.info",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Android_Wiki"
    }
  },
  "acnl.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nookipedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Animal_Crossing:_New_Leaf_Wiki"
    }
  },
  "acnewleaf.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nookipedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Animal_Crossing_New_Leaf_Wiki"
    }
  },
  "acwikipeaia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nookipedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Animal_Crossing_Wikipeada_Wiki"
    }
  },
  "animalcrossing.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nookipedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "animalcrossingpocketcamp.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "animalcrossingpocketcamp.wiki.gg",
      "destination_main_page": "Animal_Crossing:_Pocket_Camp_Wiki",
      "origin_main_page": "Animal_Crossing:_Pocket_Camp_Wiki"
    }
  },
  "animalroyale.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.animalroyale.com",
      "destination_main_page": "Super_Animal_Royale_Wiki",
      "origin_main_page": "Super_Animal_Royale_Wiki"
    }
  },
  "animal-well.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "animalwell.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Animal_Well_Wiki"
    }
  },
  "anothereden.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "anothereden.wiki",
      "destination_main_page": "Another_Eden_Wiki",
      "origin_main_page": "Another_Eden_Wiki"
    }
  },
  "answeredprayers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Answered_Prayers_Wiki",
      "origin_main_page": "Answered_Prayers_Wiki"
    }
  },
  "aitg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "aitg.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Anti-Idle:_The_Game_Wikia"
    }
  },
  "antonblastpedia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "summitpedia.miraheze.org",
      "destination_main_page": "Summitpedia:Main_Page",
      "origin_main_page": "AntonBlast_Wiki"
    }
  },
  "antonball.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "summitpedia.miraheze.org",
      "destination_main_page": "Summitpedia:Main_Page",
      "origin_main_page": "Antonball_Wiki"
    }
  },
  "anvil-empires.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "anvilempires.wiki.gg",
      "destination_main_page": "Anvil_Empires_Wiki",
      "origin_main_page": "Anvil_Empires_Wiki"
    }
  },
  "apexlegends.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "apexlegends.wiki.gg",
      "destination_main_page": "Apex_Legends_Wiki",
      "origin_main_page": "Apex_Legends_Wiki"
    }
  },
  "apex--legends-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "apexlegends.wiki.gg",
      "destination_main_page": "Apex_Legends_Wiki",
      "origin_main_page": "Apexlegends_Wiki"
    }
  },
  "apico.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.apico.buzz",
      "destination_main_page": "Welcome_to_the_APICO_Wiki!",
      "origin_main_page": "Apico_Wiki"
    }
  },
  "ark-survival-evolved-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ark.wiki.gg",
      "destination_main_page": "ARK_Wiki",
      "origin_main_page": "ARK_Survival_Evolved_Wiki"
    }
  },
  "arknights.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "arknights.wiki.gg",
      "destination_main_page": "Arknights_Terra_Wiki",
      "origin_main_page": "Arknights_Wiki"
    }
  },
  "arms.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "armswiki.org",
      "destination_main_page": "Home",
      "origin_main_page": "ARMS_Wiki"
    }
  },
  "artonelico.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "exapico.wiki.gg",
      "destination_main_page": "The_EXA_PICO_Universe_Wiki",
      "origin_main_page": "The_EXA_PICO_Universe_Wiki"
    }
  },
  "ashesofcreation.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ashesofcreation.wiki",
      "destination_main_page": "Ashes_of_Creation_Wiki",
      "origin_main_page": "Ashes_of_Creation_Wiki"
    }
  },
  "ashesofcreation-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ashesofcreation.wiki",
      "destination_main_page": "Ashes_of_Creation_Wiki",
      "origin_main_page": "Ashes_of_Creation_Wiki"
    }
  },
  "ashestown.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ashestown.wiki.gg",
      "destination_main_page": "Ashes.town_Wiki",
      "origin_main_page": "Ashes.town_Wiki"
    }
  },
  "assault-android-cactus.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "assaultandroidcactus.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Assault_Android_Cactus_Wiki"
    }
  },
  "assaultlily.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "assaultlily.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Assault_Lily_Bouquet_Wiki"
    }
  },
  "assault-lily-anime.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "assaultlily.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Assault_Lily_Anime_Wiki"
    }
  },
  "astrea-sso.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "astrea.wiki.gg",
      "destination_main_page": "Astrea_Wiki",
      "origin_main_page": "Astrea:_Six-Sided_Oracles_Wiki"
    }
  },
  "astroneer.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "astroneer.wiki.gg",
      "destination_main_page": "Astroneer_Wiki",
      "origin_main_page": "Astroneer_Wiki"
    }
  },
  "atelier.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "atelier.wiki.gg",
      "destination_main_page": "Atelier_Wiki",
      "origin_main_page": "Atelier_Wiki"
    }
  },
  "atlyss.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "atlyss.wiki.gg",
      "destination_main_page": "ATLYSS_Wiki",
      "origin_main_page": "Atlyss_Wiki"
    }
  },
  "closinglogogroup.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.avid.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Closing_Logo_Group"
    }
  },
  "blhx.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "azurlane.koumakan.jp",
      "destination_main_page": "Azur_Lane_Wiki",
      "origin_main_page": "Azur_Lane_Wiki"
    }
  },
  "azur-lane.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "azurlane.koumakan.jp",
      "destination_main_page": "Azur_Lane_Wiki",
      "origin_main_page": "Azur_Lane_Wiki"
    }
  },
  "backpack-battles.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "backpackbattles.wiki.gg",
      "destination_main_page": "Backpack_Battles_Wiki",
      "origin_main_page": "Backpack_Battles_Wiki"
    }
  },
  "backpack-hero.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "backpackhero.wiki.gg",
      "destination_main_page": "Backpack_Hero_Wiki",
      "origin_main_page": "Backpack_Hero_Wiki"
    }
  },
  "bakugan.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bakugan.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Bakugan_Wiki"
    }
  },
  "baldis-basics-in-education-and-learning.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "baldisbasics.miraheze.org",
      "destination_main_page": "Baldi%27s_Basics_Wiki",
      "origin_main_page": "Baldi%27s_Basics_Wiki"
    }
  },
  "balatrogame.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "balatrowiki.org",
      "destination_main_page": "",
      "origin_main_page": "Balatro_Wiki"
    }
  },
  "baldursgate3.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bg3.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Baldur's Gate 3 Wiki"
    }
  },
  "baldurs-gate-3-guide.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bg3.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Baldur's_Gate_3_Guide_Wiki"
    }
  },
  "ballisticng.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ballisticng.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "BallisticNG_Wiki"
    }
  },
  "bandori.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bandori.miraheze.org",
      "destination_main_page": "BanG_Dream!_Wiki",
      "origin_main_page": "BanG_Dream!_Wikia"
    }
  },
  "banjokazooie.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "banjokazooiewiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Banjo-Kazooie_Wiki"
    }
  },
  "banjokazooie.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "banjokazooiewiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "barotrauma.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/baro-wiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "barotraumagame.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Barotrauma_Wiki"
    }
  },
  "battlebit.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "battlebit.wiki.gg",
      "destination_main_page": "BattleBit_Wiki",
      "origin_main_page": "BattleBit_Wiki"
    }
  },
  "battle-cats.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "battlecats.miraheze.org",
      "destination_main_page": "Battle_Cats_Wiki",
      "origin_main_page": "Battle_Cats_Wiki"
    }
  },
  "thebellasara.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bellasara.wiki.gg",
      "destination_main_page": "The_Bella_Sara_Wiki",
      "origin_main_page": "The_Bella_Sara_Wiki"
    }
  },
  "beatmania.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Beatmania_Wiki"
    }
  },
  "dancedancerevolution.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dance_Dance_Revolution_(DDR)_Wiki"
    }
  },
  "jubeat.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Jubeat_Wiki"
    }
  },
  "bemani.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "tboirevelations.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tboirevelations.wiki.gg",
      "destination_main_page": "The_Binding_of_Isaac:_Revelations_Wiki",
      "origin_main_page": "The_Binding_of_Isaac:_Revelations_Wiki"
    }
  },
  "bionicle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "biosector01.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "The_Bionicle_Wiki"
    }
  },
  "bitcraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bitcraft.wiki.gg",
      "destination_main_page": "BitCraft_Wiki",
      "origin_main_page": "BitCraft_Wiki"
    }
  },
  "blazblue.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "blazblue.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "BlazBlue_Wiki"
    }
  },
  "bleed-game.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bleed.wiki.gg",
      "destination_main_page": "Bleed_Wiki",
      "origin_main_page": "Bleed_Wiki"
    }
  },
  "blockfrontmc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "blockfront.wiki.gg",
      "destination_main_page": "BlockFront_Wiki",
      "origin_main_page": "BlockFrontMC_Wikia"
    }
  },
  "blood-1997.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "blood-wiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Bloodpedia"
    }
  },
  "bloons.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.bloonswiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Bloons_Wiki"
    }
  },
  "bluearchive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bluearchive.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Blue_Archive_Wiki"
    }
  },
  "boardgame-online.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bgo.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Board_Game_Online_Wiki"
    }
  },
  "bookoftravels.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bookoftravels.wiki.gg",
      "destination_main_page": "Book_of_Travels_Wiki",
      "origin_main_page": "Book_of_Travels_Wiki"
    }
  },
  "boxboy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mw/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "boxboy.wiki",
      "destination_main_page": "BOXBOY_WIKI!",
      "origin_main_page": "BOXBOY_WIKI!"
    }
  },
  "braingirl.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Braingirl_Wiki",
      "origin_main_page": "Braingirl_Wiki"
    }
  },
  "stormlightarchive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "coppermind.net",
      "destination_main_page": "Coppermind:Welcome",
      "origin_main_page": "Stormlight_Archive_Wiki"
    }
  },
  "mistborn.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "coppermind.net",
      "destination_main_page": "Coppermind:Welcome",
      "origin_main_page": "Mistborn_Wiki"
    }
  },
  "brawlhalla.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "brawlhalla.wiki.gg",
      "destination_main_page": "Brawlhalla_Wiki",
      "origin_main_page": "Brawlhalla_Wiki"
    }
  },
  "brighter-shores.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "brightershoreswiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Brighter_Shores_Wiki"
    }
  },
  "brightershores.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "brightershoreswiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Brighter_Shores_Wiki"
    }
  },
  "brotato.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "brotato.wiki.spellsandguns.com",
      "destination_main_page": "Brotato_Wiki",
      "origin_main_page": "Brotato_Wiki"
    }
  },
  "hbbrutalorchestra.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "brutalorchestra.wiki.gg",
      "destination_main_page": "Brutal_Orchestra_Wiki",
      "origin_main_page": "Brutal_Orchestra_Wiki"
    }
  },
  "bubsy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bubsypedia.miraheze.org",
      "destination_main_page": "Bubsypedia",
      "origin_main_page": "Bubsy_Bobcat_Wiki"
    }
  },
  "bugfables.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bugfables.miraheze.org",
      "destination_main_page": "Bug_Fables_Wiki",
      "origin_main_page": "Bug_Fables_Wiki"
    }
  },
  "buildabear.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "buildabearwiki.info",
      "destination_main_page": "Home",
      "origin_main_page": "Build-a-Bear_Workshop_Wiki"
    }
  },
  "bzrockcom.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.bzwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Bz-rock.com_Wiki"
    }
  },
  "capoeirista.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "capoeirawiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Capoeira_Wiki"
    }
  },
  "carrion.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "carrion.wiki.gg",
      "destination_main_page": "Carrion_Wiki",
      "origin_main_page": "Carrion_Wiki"
    }
  },
  "catacomb.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "catacomb.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Catacomb_Wiki"
    }
  },
  "celestegame.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "celeste.ink",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Celeste_Wiki"
    }
  },
  "cerasus.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Cerasus_Wiki",
      "origin_main_page": "Cerasus_Wiki"
    }
  },
  "chef-rpg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "chefrpg.wiki.gg",
      "destination_main_page": "Chef_RPG_Wiki",
      "origin_main_page": "Chef_RPG_Wiki"
    }
  },
  "cherry-forest.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "cherryforest.wiki.gg",
      "destination_main_page": "Cherry_Forest_Wiki",
      "origin_main_page": "Cherry_Forest_Wiki"
    }
  },
  "chibi-robo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "chibi-robo.wiki",
      "destination_main_page": "Chibi-Robo_Wiki",
      "origin_main_page": "Chibi-Robo_Wiki"
    }
  },
  "chicory-a-colorful-tale.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.chicory.pizza",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Chicory:_A_Colorful_Tale_Wiki"
    }
  },
  "chinafake.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "chinafake.wiki",
      "destination_main_page": "Chinafake_Wiki:Home",
      "origin_main_page": "Chinafake_Wiki:Home"
    }
  },
  "chipschallenge.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.bitbusters.club",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Chip's_Challenge_Wiki"
    }
  },
  "chrono.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.chronowiki.org",
      "destination_main_page": "Chrono_Wiki",
      "origin_main_page": "Chronopedia"
    }
  },
  "chrono.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.chronowiki.org",
      "destination_main_page": "Chrono_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "skylines.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "skylines.paradoxwikis.com",
      "destination_main_page": "Cities:_Skylines_Wiki",
      "origin_main_page": "Skylines_Wikia"
    }
  },
  "cities-skylines-ii.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "cs2.paradoxwikis.com",
      "destination_main_page": "Cities_Skylines_II_Wiki",
      "origin_main_page": "Cities:_Skylines_II_Wiki"
    }
  },
  "cityofheroes.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "archive.paragonwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "City_of_Heroes_Wiki"
    }
  },
  "cobalt-core.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "cobaltcore.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Cobalt_Core_Wiki"
    }
  },
  "commander-keen.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "keenwiki.shikadi.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Commander_Keen_Wiki"
    }
  },
  "commodore64.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.c64-wiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Commodore_64_Wiki"
    }
  },
  "content-warning.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "contentwarning.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Content_Warning_Wiki"
    }
  },
  "content-warning-landfall.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "contentwarning.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Content_Warning_Wiki"
    }
  },
  "conways-game-of-life.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "conwaylife.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Conway's_Game_of_Life_Wiki"
    }
  },
  "cookieclicker.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "cookieclicker.wiki.gg",
      "destination_main_page": "Cookie_Clicker_Wiki",
      "origin_main_page": "Cookie_Clicker_Wiki"
    }
  },
  "cosmicreach.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "cosmicreach.wiki.gg",
      "destination_main_page": "Cosmic_Reach_Wiki",
      "origin_main_page": "Cosmic_Reach_Wiki"
    }
  },
  "cosmoteer.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "cosmoteer.wiki.gg",
      "destination_main_page": "Cosmoteer_Wiki",
      "origin_main_page": "Cosmoteer_Wiki"
    }
  },
  "crabchampions.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "crabchampions.wiki.gg",
      "destination_main_page": "Crab_Champions_Wiki",
      "origin_main_page": "Crab_Champions_Wiki"
    }
  },
  "creatures.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "creatures.wiki",
      "destination_main_page": "Creatures_Wiki_Homepage",
      "origin_main_page": "Creatures_Wikia_Homepage"
    }
  },
  "criticalrole.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "criticalrole.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Critical_Role_Wiki"
    }
  },
  "d2mc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "d2mc.wiki.gg",
      "destination_main_page": "Destiny_2_Minecraft_Edition_Wiki",
      "origin_main_page": "D2MC_Wiki"
    }
  },
  "daria.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dariawiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "darkage-bizarre.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "darkgardenstudios.wiki.gg",
      "destination_main_page": "DarkGarden_Studios_Wiki",
      "origin_main_page": "DarkAge_Bizarre_Wiki"
    }
  },
  "dark-and-darker.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "darkanddarker.wiki.spellsandguns.com",
      "destination_main_page": "Dark_and_Darker_Wiki",
      "origin_main_page": "Dark_and_Darker_Wiki"
    }
  },
  "darkestdungeon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "darkestdungeon.wiki.gg",
      "destination_main_page": "Darkest_Dungeon_Wiki",
      "origin_main_page": "Darkest_Dungeon_Wiki"
    }
  },
  "darkestdungeon2.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "darkestdungeon.wiki.gg",
      "destination_main_page": "Darkest_Dungeon_Wiki",
      "origin_main_page": "Darkest Dungeon 2 Wiki"
    }
  },
  "deadcells.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deadcells.wiki.gg",
      "destination_main_page": "Dead_Cells_Wiki",
      "origin_main_page": "Dead_Cells_Wiki"
    }
  },
  "deadestate.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deadestate.wiki.gg",
      "destination_main_page": "Dead_Estate_Wiki",
      "origin_main_page": "Dead_Estate_Wiki"
    }
  },
  "playdeadlock.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deadlock.wiki",
      "destination_main_page": "Deadlock_Wiki",
      "origin_main_page": "Deadlock_Wiki"
    }
  },
  "deadmau5.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deadmau5.miraheze.org",
      "destination_main_page": "Deadmau5_Wiki",
      "origin_main_page": "Deadmau5_Wiki"
    }
  },
  "deadpoly.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deadpoly.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Deadpoly_(Rebuild)_Wiki"
    }
  },
  "deadpolygame.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deadpoly.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Deadpoly_Wiki"
    }
  },
  "deathbattle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deathbattle.miraheze.org",
      "destination_main_page": "DEATH_BATTLE!_Wiki",
      "origin_main_page": "DEATH_BATTLE!_Wiki"
    }
  },
  "deltarune-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "deltarune.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Deltarune_Wiki"
    }
  },
  "destiny.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.destinypedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Destiny_Wiki"
    }
  },
  "destiny.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.destinypedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "destiny.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.destinypedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Destiny Wiki"
    }
  },
  "destiny2.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.destinypedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Destiny 2 Wiki"
    }
  },
  "detectiveconan.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.detectiveconanworld.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Detective_Conan_Wiki"
    }
  },
  "dfo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.dfo.world",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dungeon_Fighter_Online_Wiki"
    }
  },
  "digimon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikimon.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Digimon_Wiki"
    }
  },
  "digimon.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikimon.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "tardis.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/zh": {
        "destination_base_url": "zh.tardis.wiki",
        "destination_main_page": "Tardis\u767e\u79d1",
        "origin_main_page": "Tardis",
        "destination_search_path": "/index.php",
        "destination_content_path": "/"
      }
    },
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Doctor_Who_Wiki"
    }
  },
  "torchwood-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Torchwood_Archive_Wiki"
    }
  },
  "doctorwho.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "thesarahjaneadventures.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "The_Sarah_Jane_Adventures_Wiki"
    }
  },
  "doctorwhotv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Doctor_Who_Wiki"
    }
  },
  "doctorwhothetimetravlingtardis.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Doctor_Who"
    }
  },
  "k9tv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "K9tv_Wiki"
    }
  },
  "whoniverse.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Doctor_Who_Wiki"
    }
  },
  "daleksrus.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tardis.wiki",
      "destination_main_page": "Doctor_Who_Wiki",
      "origin_main_page": "Dr._Who_Wiki"
    }
  },
  "dogcraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dogcraft.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Cyberdog_Nation_Server_Wiki"
    }
  },
  "dome-keeper.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "domekeeper.wiki.gg",
      "destination_main_page": "Dome_Keeper_Wiki",
      "origin_main_page": "Dome_Keeper_Wiki"
    }
  },
  "dominioncg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.dominionstrategy.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dominion_Card_Game"
    }
  },
  "dominionstrategy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.dominionstrategy.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "dontstarve.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dontstarve.wiki.gg",
      "destination_main_page": "Don't_Starve_Wiki",
      "origin_main_page": "Don't_Starve_Wiki"
    }
  },
  "doom.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "doomwiki.org",
      "destination_main_page": "Entryway",
      "origin_main_page": "Doom_Wiki"
    }
  },
  "doom.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "doomwiki.org",
      "destination_main_page": "Entryway",
      "origin_main_page": "Main_Page"
    }
  },
  "dota2.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "liquipedia.net/dota2",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dota_2_Wiki"
    }
  },
  "dotage-game.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dotage.wiki.gg",
      "destination_main_page": "DotAGE_Wiki",
      "origin_main_page": "DotAGE_Wiki"
    }
  },
  "dotflow.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Dotflow_Wiki",
      "origin_main_page": ".flow_Wiki"
    }
  },
  "dovedale.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dovedale.wiki",
      "destination_main_page": "Dovedale_Wiki",
      "origin_main_page": "Dovedale_Railway_Wiki"
    }
  },
  "dragalialost.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dragalialost.wiki",
      "destination_main_page": "Dragalia_Lost_Wiki",
      "origin_main_page": "Dragalia_Lost_Wiki"
    }
  },
  "dragon-village-series.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dragonvillageseries.wiki.gg",
      "destination_main_page": "Dragon_Village_Series_Wiki",
      "origin_main_page": "Dragon_Village_Series_Wiki"
    }
  },
  "drawntolife.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/en/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "drawntolife.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Drawn_to_Life_Wiki"
    }
  },
  "disneydreamlightvalley.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dreamlightvalleywiki.com",
      "destination_main_page": "Dreamlight_Valley_Wiki",
      "origin_main_page": "Disney_Dreamlight_Valley_Wiki"
    }
  },
  "disney-dreamlight-valley.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dreamlightvalleywiki.com",
      "destination_main_page": "Dreamlight_Valley_Wiki",
      "origin_main_page": "Disney_Dreamlight_Valley_Wiki"
    }
  },
  "dreamsphere.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dreamsphere.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dreamsphere_Wiki"
    }
  },
  "dredge.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dredge.wiki.gg",
      "destination_main_page": "DREDGE_Wiki",
      "origin_main_page": "DREDGE_Wiki"
    }
  },
  "dungeondefenders2.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.dungeondefenders2.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dungeon_Defenders_II_Wiki"
    }
  },
  "dungeonrampage.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dungeonrampage.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dungeon_Rampage_Wiki"
    }
  },
  "dungeons-and-degenerate-gamblers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "degenerategamblers.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dungeons_and_Degenerate_Gamblers_Wiki"
    }
  },
  "dungeons.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dnd-wiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "dwarffortress.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dwarffortresswiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dwarf_Fortress_Wiki"
    }
  },
  "dyinglight.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dyinglight.wiki.gg",
      "destination_main_page": "Dying_Light_Wiki",
      "origin_main_page": "Dying_Light_Wiki"
    }
  },
  "dyson-sphere-program.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "dsp-wiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Dyson_Sphere_Program_Wiki"
    }
  },
  "earthbound.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/it": {
        "destination_base_url": "it.wikibound.info",
        "destination_main_page": "Pagina_principale",
        "origin_main_page": "EarthBound_Wiki"
      }
    },
    "default": {
      "destination_base_url": "wikibound.info",
      "destination_main_page": "WikiBound",
      "origin_main_page": "Main_Page"
    }
  },
  "mother.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikibound.info",
      "destination_main_page": "WikiBound",
      "origin_main_page": "Main_Page"
    }
  },
  "eastscarp.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eastscarp.wiki.gg",
      "destination_main_page": "East_Scarp_Wiki",
      "origin_main_page": "East_Scarp_Wiki"
    }
  },
  "eastward.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eastwardwiki.com",
      "destination_main_page": "Eastward_Wiki",
      "origin_main_page": "Eastward_Wiki"
    }
  },
  "echoes-of-the-plum-grove.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "echoesoftheplumgrove.wiki.gg",
      "destination_main_page": "Echoes_of_the_Plum_Grove_Wiki",
      "origin_main_page": "Echoes_of_the_Plum_Grove_Wiki"
    }
  },
  "eiyuden-chronicle-hundred-heroes.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eiyuden.wiki.gg",
      "destination_main_page": "Eiyuden_Chronicle_Wiki",
      "origin_main_page": "Eiyuden_Chronicle:_Hundred_Heroes_Wiki"
    }
  },
  "eldenring.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eldenring.wiki.gg",
      "destination_main_page": "Eldenpedia",
      "origin_main_page": "Elden_Ring_Wiki"
    }
  },
  "eldenring.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eldenring.wiki.gg",
      "destination_main_page": "Eldenpedia",
      "origin_main_page": "Elden Ring Wiki"
    }
  },
  "elderscrolls.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pt": {
        "destination_base_url": "pt.uesp.net",
        "destination_main_page": "P\u00e1gina_Principal",
        "origin_main_page": "P\u00e1gina_principal"
      }
    },
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "The_Elder_Scrolls_Wiki"
    }
  },
  "the-elder-scrolls.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Elder_Scrolls_Wiki"
    }
  },
  "skyrim.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Skyrim_Wiki"
    }
  },
  "elderscrollslegends.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Elder Scrolls Legends Wiki"
    }
  },
  "elderscrollsonline.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Elder Scrolls Online Wiki"
    }
  },
  "skyrim.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Skyrim Wiki"
    }
  },
  "elderscrolls.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "skyrim.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "oblivionremastered.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.uesp.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Oblivion+Wiki"
    }
  },
  "ember-knights-game.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "emberknights.wiki.gg",
      "destination_main_page": "Ember_Knights_-_Game_Wiki",
      "origin_main_page": "Ember_Knights_-_Game_Wiki"
    }
  },
  "empireofsin.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eos.paradoxwikis.com",
      "destination_main_page": "Empire_of_Sin_Wiki",
      "origin_main_page": "EmpireOfSin_Wiki"
    }
  },
  "empires-of-the-undergrowth.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Empires_of_the_Undergrowth",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Empires_of_the_Undergrowth_Wiki"
    }
  },
  "enajoelg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ena.wiki.gg",
      "destination_main_page": "ENA_Wiki",
      "origin_main_page": "ENA_Wiki"
    }
  },
  "enshrouded.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "enshrouded.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Enshrouded_Wiki"
    }
  },
  "enterthegungeon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "enterthegungeon.wiki.gg",
      "destination_main_page": "Enter_the_Gungeon_Wiki",
      "origin_main_page": "Enter_the_Gungeon_Wiki"
    }
  },
  "epicbattlefantasy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "epicbattlefantasy.wiki.gg",
      "destination_main_page": "Epic_Battle_Fantasy_Wiki",
      "origin_main_page": "Epic_Battle_Fantasy_Wiki"
    }
  },
  "epithet-erased.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "epitheterasedwiki.com",
      "destination_main_page": "Epithet_Erased_Wiki",
      "origin_main_page": "Epithet_Erased_Wiki"
    }
  },
  "erepublik.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.erepublik.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "essentialsdocs.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "essentialsengine.miraheze.org",
      "destination_main_page": "Essentials_Engine_wiki",
      "origin_main_page": "Essentials_Docs_Wiki"
    }
  },
  "evangelion.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.evageeks.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "eve.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.eveuniversity.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "everything-upgrade-tree.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "eutwiki.com",
      "destination_main_page": "",
      "origin_main_page": "Everything_Upgrade_Tree_Wiki"
    }
  },
  "evil-prince-and-the-puppet.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "akuaya.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Evil_Prince_and_the_Puppet_Wiki"
    }
  },
  "factorio.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.factorio.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "kiseki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "falcom.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": ""
    }
  },
  "isu.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "falcom.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Ys_Wiki"
    }
  },
  "tokyoxanadu.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "falcom.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Tokyo_Xanadu_Wikia"
    }
  },
  "gagharv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "falcom.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Gagharv_Wiki"
    }
  },
  "fallen-aces.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fallenaces.wiki.gg",
      "destination_main_page": "Fallen_Aces_Wiki",
      "origin_main_page": "Fallen_Aces_Wiki"
    }
  },
  "fallout-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fallout.wiki",
      "destination_main_page": "Fallout_Wiki",
      "origin_main_page": "The_Vault_Fallout_Wiki"
    }
  },
  "fallout.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fallout.wiki",
      "destination_main_page": "Fallout_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "fallout4.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fallout.wiki",
      "destination_main_page": "Fallout_Wiki",
      "origin_main_page": "Fallout 4 Wiki"
    }
  },
  "fallout76.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fallout.wiki",
      "destination_main_page": "Fallout_Wiki",
      "origin_main_page": "Fallout 76 Wiki"
    }
  },
  "famicom.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "famiwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Famicom_Wiki"
    }
  },
  "farmingsimulator.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "farmingsimulator.wiki.gg",
      "destination_main_page": "Farming_Simulator_Wiki",
      "origin_main_page": "Farming_Simulator_Wiki"
    }
  },
  "farthest-frontier.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "farthestfrontier.wiki",
      "destination_main_page": "Farthest_Frontier_Community_Wiki",
      "origin_main_page": "Farthest_Frontier_Wiki"
    }
  },
  "fatalframe.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.thelostvillage.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Fatal_Frame_Wiki"
    }
  },
  "fearandhunger.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fearandhunger.wiki.gg",
      "destination_main_page": "\"Fear_and_Hunger:_the_Tormentpedia\"_Wiki",
      "origin_main_page": "\"Fear_and_Hunger:_the_Tormentpedia\"_Wiki"
    }
  },
  "ffxiv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ffxiv.consolegameswiki.com",
      "destination_main_page": "FF14_Wiki",
      "origin_main_page": "Final_Fantasy_XIV:_A_Realm_Reborn_Wiki"
    }
  },
  "fields-of-mistria.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fieldsofmistria.wiki.gg",
      "destination_main_page": "Fields_of_Mistria_Wiki",
      "origin_main_page": "Fields_of_Mistria_Wiki"
    }
  },
  "find-everything-rbx.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "findeverything.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Find_Everything_Wiki"
    }
  },
  "fireemblem.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fireemblemwiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Fire_Emblem_Wiki"
    }
  },
  "fireemblem.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fireemblemwiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "fisch.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fischipedia.org",
      "destination_main_page": "Fisch_Wiki",
      "origin_main_page": "Fisch_Wiki"
    }
  },
  "foxhole.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "foxhole.wiki.gg",
      "destination_main_page": "Foxhole_Wiki",
      "origin_main_page": "Foxhole_Wiki"
    }
  },
  "frackinuniverse.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "frackinuniverse.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "FrackinUniverse_Wiki"
    }
  },
  "freespace.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.hard-light.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "FreeSpace_Reference"
    }
  },
  "fridaynightfunkin.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/zh": {
        "destination_base_url": "fridaynightfunkin.wiki.gg/zh",
        "destination_main_page": "Friday_Night_Funkin'_Wiki",
        "origin_main_page": "Friday_Night_Funkin'_Wiki"
      },
      "/ja": {
        "destination_base_url": "fridaynightfunkin.wiki.gg/ja",
        "destination_main_page": "Friday_Night_Funkin'_Wiki",
        "origin_main_page": "Friday_Night_Funkin'_Wiki"
      }
    },
    "default": {
      "destination_base_url": "fridaynightfunkin.wiki.gg",
      "destination_main_page": "Friday_Night_Funkin'_Wiki",
      "origin_main_page": "Friday_Night_Funkin'_Wiki"
    }
  },
  "friendsatthetable.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Friends_at_the_Table_Wikia"
    }
  },
  "thenewarchives.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "The_New_Archives_Wikia"
    }
  },
  "counterweight.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "COUNTER/Weight_Wikia"
    }
  },
  "twilightmirage.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Twilight_Mirage_Wiki"
    }
  },
  "partizan.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "PARTIZAN_Wiki"
    }
  },
  "sangfielle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Sangfielle_Wiki"
    }
  },
  "visit-bluff-city.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "fatt.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Bluff_City_Wiki"
    }
  },
  "argo-bdp.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "argobdp.miraheze.org",
      "destination_main_page": "from_ARGONAVIS_Wiki",
      "origin_main_page": "ARGONAVIS_from_BanG_Dream!_Wiki"
    }
  },
  "ftlmultiverse.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ftlmultiverse.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "FTL:_Multiverse_Wiki"
    }
  },
  "futurama.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "theinfosphere.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Futurama_Wiki"
    }
  },
  "futurama.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "theinfosphere.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "fzero.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mutecity.org",
      "destination_main_page": "F-Zero_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "fzero.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mutecity.org",
      "destination_main_page": "F-Zero_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "galaxylife.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "galaxylife.wiki.gg",
      "destination_main_page": "Galaxy_Life_Wiki",
      "origin_main_page": "Galaxy_Life_Wiki"
    }
  },
  "galaxyonfire.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "galaxyonfire.wiki.gg",
      "destination_main_page": "Galaxy_on_Fire_Wiki",
      "origin_main_page": "Galaxy_on_Fire_Wiki"
    }
  },
  "iceandfire.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "awoiaf.westeros.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "A_Song_of_Ice_and_Fire_Wiki"
    }
  },
  "garn47.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "garn47.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Garn47_Wiki"
    }
  },
  "gttod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gttod.wiki.gg",
      "destination_main_page": "Get_To_The_Orange_Door_Wiki",
      "origin_main_page": "Get_To_The_Orange_Door_Wiki"
    }
  },
  "gex.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gexpedia.miraheze.org",
      "destination_main_page": "Gexpedia",
      "origin_main_page": "Gex_wiki"
    }
  },
  "gigantic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gogigantic.wiki",
      "destination_main_page": "Gigantic_Wiki:Main_Page",
      "origin_main_page": "Gigantic_Wiki"
    }
  },
  "gigantic-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gogigantic.wiki",
      "destination_main_page": "Gigantic_Wiki:Main_Page",
      "origin_main_page": "Gigantic_Wiki"
    }
  },
  "gimkit.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gimkit.wiki",
      "destination_main_page": "Gimkit_Wiki",
      "origin_main_page": "Gimkit_Wiki"
    }
  },
  "girls-frontline.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "iopwiki.com",
      "destination_main_page": "IOP_Wiki",
      "origin_main_page": "GFL_Universe_Wiki"
    }
  },
  "girls-last-tour.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "girlslasttour.miraheze.org",
      "destination_main_page": "Girls'_Last_Tour_Wiki",
      "origin_main_page": "Girls_Last_Tour_Wiki"
    }
  },
  "gnorp-apologue.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gnorp.wiki.gg",
      "destination_main_page": "(the)_Gnorp_Apologue_Wiki",
      "origin_main_page": "(the)_Gnorp_Apologue_Wiki"
    }
  },
  "godzilla.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikizilla.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "goldensun.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "goldensunwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Golden_Sun_Wiki"
    }
  },
  "goldensun.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "goldensunwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "gothic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gothic.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Gothic_Wiki"
    }
  },
  "graalmilitary.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.graalmilitary.com",
      "destination_main_page": "GraalMilitary_Wiki",
      "origin_main_page": "GraalMilitary_Wiki"
    }
  },
  "granblue.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gbf.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Granblue_Fantasy_Wiki"
    }
  },
  "greenday.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "greenday.shoutwiki.com",
      "destination_main_page": "Green_Day_Wiki",
      "origin_main_page": "Green_Day_Wiki"
    }
  },
  "grounded.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "grounded.wiki.gg",
      "destination_main_page": "Grounded_Wiki",
      "origin_main_page": "Grounded_Wiki"
    }
  },
  "gtfo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gtfo.wiki.gg",
      "destination_main_page": "GTFO_Wiki",
      "origin_main_page": "GTFO_Wiki"
    }
  },
  "guildwiki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.guildwars.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "guiltygear.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "guiltygear.wiki.gg",
      "destination_main_page": "Guilty_Gear_Wiki",
      "origin_main_page": "Guilty_Gear_Wiki"
    }
  },
  "habbo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "habboxwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Habbo_Wiki"
    }
  },
  "halflife.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "combineoverwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "halo.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.halopedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "hanna-barbera.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hanna-barberawiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Hanna-Barbera_Wiki"
    }
  },
  "hearthstone.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hearthstone.wiki.gg",
      "destination_main_page": "Hearthstone_Wiki",
      "origin_main_page": "Hearthstone_Wiki"
    }
  },
  "hearthstone.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hearthstone.wiki.gg",
      "destination_main_page": "Hearthstone_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "helldivers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "helldivers.wiki.gg",
      "destination_main_page": "Helldivers_Wiki",
      "origin_main_page": "Helldivers_Wiki"
    }
  },
  "hellmet-roblox.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hellmet.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "HELLMET_Fandom"
    }
  },
  "hello-neighbor.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "helloneighbor.wiki.gg",
      "destination_main_page": "Hello_Neighbor_Wiki",
      "origin_main_page": "Hello_Neighbor_Wiki"
    }
  },
  "hollowknight.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mw/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hollowknight.wiki",
      "destination_main_page": "Hollow_Knight_Wiki",
      "origin_main_page": "Hollow_Knight_Wiki"
    }
  },
  "hollowknight.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mw/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hollowknight.wiki",
      "destination_main_page": "Hollow_Knight_Wiki",
      "origin_main_page": "Hollow Knight Wiki"
    }
  },
  "hollowknightsilksong.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mw/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hollowknight.wiki",
      "destination_main_page": "Hollow_Knight_Wiki",
      "origin_main_page": "Hollow Knight Silksong Wiki"
    }
  },
  "holocure.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "holocure.wiki.gg",
      "destination_main_page": "HoloCure_Wiki",
      "origin_main_page": "HoloCure_Wiki"
    }
  },
  "hololivevtuber.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hololive.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Hololive_Wiki"
    }
  },
  "homm.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "heroes.thelazy.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "honeyworks-premium-live.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hanipre.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "HoneyWorks_Premium_Live_Wiki"
    }
  },
  "horizonxi.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "horizonffxi.wiki",
      "destination_main_page": "HorizonXI_Wiki",
      "origin_main_page": "HorizonXI_Wiki"
    }
  },
  "horticular.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "horticular.wiki.gg",
      "destination_main_page": "Horticular_Wiki",
      "origin_main_page": "Horticular_Wiki"
    }
  },
  "houkai2nd.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "houkai2nd.miraheze.org",
      "destination_main_page": "Houkai_Gakuen_2_Wiki",
      "origin_main_page": "Houkai_Gakuen_2_Wiki"
    }
  },
  "hybridanimals.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hybridanimals.wiki.gg",
      "destination_main_page": "Hybrid_Animals_Wiki",
      "origin_main_page": "Hybrid_Animals_Wiki"
    }
  },
  "hyperrogue.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hyperrogue.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Hyperrogue_Wiki"
    }
  },
  "hypnospace.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hypnospace.wiki.gg",
      "destination_main_page": "Hypnospace_Outlaw_Wiki",
      "origin_main_page": "Hypnospace_Outlaw_Wiki"
    }
  },
  "idle-wizard.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "idlewizard.wiki.gg",
      "destination_main_page": "Idle_Wizard_Wiki",
      "origin_main_page": "Idle_Wizard_Wiki"
    }
  },
  "idling-to-rule-the-gods.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "itrtg.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Idling_to_Rule_the_Gods_Wiki"
    }
  },
  "idolish7.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "idolish7.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "IDOLiSH7_Wiki"
    }
  },
  "idolmaster.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "project-imas.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "IDOLM@STER_Wiki"
    }
  },
  "illusion-carnival.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "illusioncarnival.wiki.gg",
      "destination_main_page": "Illusion_Carnival_Wiki",
      "origin_main_page": "Illusion_Carnival_Wiki"
    }
  },
  "immortal-life.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "immortallife.wiki.gg",
      "destination_main_page": "Immortal_Life_Wiki",
      "origin_main_page": "Immortal_Life_Wiki"
    }
  },
  "industrialist.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "industrialist.miraheze.org",
      "destination_main_page": "Industrialist_Wiki",
      "origin_main_page": "Industrialist_Wiki"
    }
  },
  "inmost.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "inmostwiki.com",
      "destination_main_page": "INMOST_Wiki",
      "origin_main_page": "Inmost_Wiki"
    }
  },
  "in-stars-and-time.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "instarsandtime.wiki.gg",
      "destination_main_page": "In_Stars_and_Time_Wiki",
      "origin_main_page": "In_Stars_and_Time_Wiki"
    }
  },
  "jordanb.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "whenobjectsworks.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "island-adventures.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "islandadventures.wiki.gg",
      "destination_main_page": "Island_Adventures_Wiki",
      "origin_main_page": "Island_Adventures_Wiki"
    }
  },
  "item-asylum-wiki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "jbcstudios.miraheze.org",
      "destination_main_page": "JBC_Studios_Wiki",
      "origin_main_page": "Item_Asylum_Wiki"
    }
  },
  "iwannalockpick.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "iwannalockpickwiki.miraheze.org",
      "destination_main_page": "I_Wanna_Lockpick_Wiki",
      "origin_main_page": "I_Wanna_Lockpick_Wiki"
    }
  },
  "jojo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "jojowiki.com",
      "destination_main_page": "JoJo_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "junkjack.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "junkjack.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Junk_Jack_Wiki"
    }
  },
  "kairosoft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "kairosoft.wiki.gg",
      "destination_main_page": "Kairosoft_Wiki",
      "origin_main_page": "Kairosoft_Wiki"
    }
  },
  "kancolle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.kancollewiki.net",
      "destination_main_page": "Kancolle_Wiki",
      "origin_main_page": "KanColle_Wiki"
    }
  },
  "katamari.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "katamaripedia.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "katana-zero.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "katanazero.wiki.gg",
      "destination_main_page": "Katana_Zero_Wiki",
      "origin_main_page": "Katana_Zero_Wiki"
    }
  },
  "katawashoujo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.fhs.sh",
      "destination_main_page": "Katawa_Shoujo_Wiki",
      "origin_main_page": "Katawa_Shoujo_Wiki"
    }
  },
  "kemono-friends.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "japari-library.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Japari_Library_Wiki"
    }
  },
  "kentucky-route-zero.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/~donald/zero/index.php",
      "destination_content_path": "/~donald/zero/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "consolidatedpower.co",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Kentucky_Route_Zero_Wiki"
    }
  },
  "kingdomhearts.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.khwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Kingdom_Hearts_Wiki:Main_Page"
    }
  },
  "kingdomhearts.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.khwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "unchainedx.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.khuxwiki.com",
      "destination_main_page": "KHUX_Wiki",
      "origin_main_page": "Kingdom_Hearts_Unchained_X_Wiki"
    }
  },
  "kirby.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikirby.com",
      "destination_main_page": "Kirby_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "knighthood.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "knighthood.wiki.gg",
      "destination_main_page": "Knighthood_Wiki",
      "origin_main_page": "Knighthood_Wiki"
    }
  },
  "knucklecracker.fandom.com": {
    "base": {
      "destination_platform": "dokuwiki",
      "destination_search_path": "/wiki/doku.php",
      "destination_content_path": "/wiki/doku.php?id=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "knucklecracker.com",
      "destination_main_page": "start",
      "origin_main_page": "Knuckle_Cracker_Wiki"
    }
  },
  "koei.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "koeitecmo.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "kuroshitsuji.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "kuroshitsuji.wiki.gg",
      "destination_main_page": "Kuroshitsuji_Wiki",
      "origin_main_page": "Kuroshitsuji_Wiki"
    }
  },
  "kynseed.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.kynseed.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Kynseed_Wiki"
    }
  },
  "omninet.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lancer.wiki.gg",
      "destination_main_page": "LANCER_Wiki",
      "origin_main_page": "LANCER_Wiki"
    }
  },
  "lastorigin.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lastorigin.wiki.gg",
      "destination_main_page": "Last_Origin_Wiki",
      "origin_main_page": "Last_Origin_Wiki"
    }
  },
  "leaf-blower-revolution.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "leafblowerrevolution.wiki.gg",
      "destination_main_page": "Leaf_Blower_Revolution_Wiki",
      "origin_main_page": "Leaf_Blower_Revolution_Wiki"
    }
  },
  "leagueoflegends.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/en-us/",
      "destination_content_path": "/en-us/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.leagueoflegends.com",
      "destination_main_page": "League_of_Legends_Wiki",
      "origin_main_page": "League_of_Legends_Wiki"
    }
  },
  "leagueoflegends.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/en-us/",
      "destination_content_path": "/en-us/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.leagueoflegends.com",
      "destination_main_page": "League_of_Legends_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "left4dead.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "left4dead.miraheze.org",
      "destination_main_page": "Left_4_Dead_Wiki",
      "origin_main_page": "Left_4_Dead_Wiki"
    }
  },
  "legendofthegalacticheroes.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gineipaedia.com",
      "destination_main_page": "Portal:Main",
      "origin_main_page": "Legend_of_Galactic_Heroes_Wiki"
    }
  },
  "lenen.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lenen.shoutwiki.com",
      "destination_main_page": "Len'en_Wiki",
      "origin_main_page": "Len'en_Wiki"
    }
  },
  "leviathan-myth.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "leviathanmyth.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Leviathan_Myth_Wiki"
    }
  },
  "lexington-and-concord.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lexingtonandconcord.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Lexington_&_Concord_Wiki"
    }
  },
  "library-of-ruina.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "libraryofruina.wiki.gg",
      "destination_main_page": "Library_of_Ruina_Wiki",
      "origin_main_page": "Library_Of_Ruina_Wiki"
    }
  },
  "limbuscompany.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "limbuscompany.wiki.gg",
      "destination_main_page": "Limbus_Company_Wiki",
      "origin_main_page": "Limbus_Company_Wiki"
    }
  },
  "linkinpark.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "linkinpedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Linkin_Park_Wiki"
    }
  },
  "littlekingsstory.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "littlekingsstory.wiki.gg",
      "destination_main_page": "Little_King's_Story_Wiki",
      "origin_main_page": "Little_King's_Story_Wiki"
    }
  },
  "shadowsoverloathing.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "loathing.wiki.gg",
      "destination_main_page": "Wiki_of_Loathing",
      "origin_main_page": "Shadows_Over_Loathing_Wiki"
    }
  },
  "lobotomycorp.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lobotomycorporation.wiki.gg",
      "destination_main_page": "Lobotomy_Corporation_Wiki",
      "origin_main_page": "Home"
    }
  },
  "lorcana.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.mushureport.com",
      "destination_main_page": "Mushu_Report",
      "origin_main_page": "Lorcana_Wiki"
    }
  },
  "lotr.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tolkiengateway.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "lotr.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tolkiengateway.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "love-bullet.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lovebullet.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "LOVE-BULLET_Wiki"
    }
  },
  "mabinogi.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.mabinogiworld.com",
      "destination_main_page": "Wiki_Home",
      "origin_main_page": "Mabinogi_Wiki"
    }
  },
  "madoka.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.puella-magi.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Madoka_Magica_Wiki"
    }
  },
  "the-magical-mixture-mill.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "themagicalmixturemill.wiki.gg",
      "destination_main_page": "The_Magical_Mixture_Mill_Wiki",
      "origin_main_page": "The_Magical_Mixture_Mill_Wiki"
    }
  },
  "magicalstarsign.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "kovopedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Magical_Starsign_Wiki"
    }
  },
  "magicalvacation.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "kovopedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Magical_Vacation_Wiki"
    }
  },
  "mtg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/page/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mtg.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "mana.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikiofmana.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Wiki_of_Mana"
    }
  },
  "manor-lords.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Manor_Lords",
      "destination_main_page": "Manor_Lords_Official_Wiki",
      "origin_main_page": "Manor_Lords_Wiki"
    }
  },
  "maplestory.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "maplestorywiki.net",
      "destination_main_page": "MapleStory_Wiki",
      "origin_main_page": "Template:MapleWiki"
    }
  },
  "maplestory.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "maplestorywiki.net",
      "destination_main_page": "MapleStory_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "mappercraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mappercraft.miraheze.org",
      "destination_main_page": "Mappercraft_Wiki",
      "origin_main_page": "Mappercraft_Wiki"
    }
  },
  "donkeykong.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Donkey_Kong_Wiki"
    }
  },
  "mario.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "marioluigi.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Mario_&_Luigi_Wiki"
    }
  },
  "papermario.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "mariokart.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Mario_Kart_Racing_Wiki:Main_Menu"
    }
  },
  "diceblock.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Mario_Party_Wiki"
    }
  },
  "luigi-mansion.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.mariowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Mansionpedia"
    }
  },
  "mccisland.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mccisland.wiki",
      "destination_main_page": "Home",
      "origin_main_page": "MCC_Island_Wiki"
    }
  },
  "medabots.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "medarot.meowcorp.us",
      "destination_main_page": "Medapedia",
      "origin_main_page": "Medabots_Wiki"
    }
  },
  "gallowmere.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "medievil.wiki",
      "destination_main_page": "Gallowpedia",
      "origin_main_page": "Gallowmere_Historia"
    }
  },
  "megamitensei.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "megatenwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Megami_Tensei_Wiki"
    }
  },
  "megamitensei.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "megatenwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "melvor-idle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.melvoridle.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Melvor_Idle_Wiki"
    }
  },
  "merc-storia-english.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mercstoria.miraheze.org",
      "destination_main_page": "Merc_Storia_English_Wiki",
      "origin_main_page": "Merc_Storia_English_Wiki"
    }
  },
  "micronations.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "micronations.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "microcountries.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "micronations.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Micronations_Wiki"
    }
  },
  "miiwiki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "miiwiki.org",
      "destination_main_page": "Mii_Wiki",
      "origin_main_page": "Mii_Wiki"
    }
  },
  "milgram.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "milgram.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "MILGRAM_Wiki"
    }
  },
  "milk-games.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "milk.wiki.gg",
      "destination_main_page": "Milk_Series_Wiki",
      "origin_main_page": "Milk_Series_Wiki"
    }
  },
  "mindhack.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mindhack.wiki.gg",
      "destination_main_page": "MINDHACK_Wiki",
      "origin_main_page": "MINDHACK_Wiki"
    }
  },
  "mcpc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft_Wiki"
    }
  },
  "minecraftbedrock-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft_Bedrock_Wiki"
    }
  },
  "mine-craft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft_Wiki"
    }
  },
  "minecraft.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "minecraftdungeons.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft Dungeons Wiki"
    }
  },
  "minecraftdungeons-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "Minecraft:_Dungeons_Wiki"
    }
  },
  "minecraft-the-movie.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "A_Minecraft_Movie_Wiki"
    }
  },
  "a-minecraft-movie.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minecraft.wiki",
      "destination_main_page": "Minecraft_Wiki",
      "origin_main_page": "A_Minecraft_Movie_Wiki"
    }
  },
  "marvel-superheroes-mod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "marvelsuperheroesmod.wiki.gg",
      "destination_main_page": "Marvel_Superheroes_Mod_Wiki",
      "origin_main_page": "Marvel_Superheroes_Mod_Wiki"
    }
  },
  "minehut.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minehut.wiki.gg",
      "destination_main_page": "Minehut_Wiki",
      "origin_main_page": "Minehut_Wiki"
    }
  },
  "minehutmc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minehut.wiki.gg",
      "destination_main_page": "Minehut_Wiki",
      "origin_main_page": "Minehut_Wiki"
    }
  },
  "minicraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "minicraft.wiki.gg",
      "destination_main_page": "Minicraft_Wiki",
      "origin_main_page": "Minicraft_Wiki"
    }
  },
  "miside.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "miside.wiki.gg",
      "destination_main_page": "MiSide_Wiki",
      "origin_main_page": "MiSide_Wiki"
    }
  },
  "monster-prom.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "monsterprom.wiki.gg",
      "destination_main_page": "Monster_Prom_Wiki",
      "origin_main_page": "Monster_Prom_Wiki"
    }
  },
  "monsters-and-memories.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "monstersandmemories.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "multiversus.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "multiversus.wiki.gg",
      "destination_main_page": "MultiVersus_Wiki",
      "origin_main_page": "MultiVersus_Wiki"
    }
  },
  "muse.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "musewiki.org",
      "destination_main_page": "MuseWiki",
      "origin_main_page": "Main_Page"
    }
  },
  "mlp.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "equestripedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "My_Little_Pony_Friendship_is_Magic_Wiki"
    }
  },
  "mylittlepony.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "equestripedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "mlp-gameloft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mlp-game-wiki.no",
      "destination_main_page": "Main_Page",
      "origin_main_page": "My_Little_Pony:_Magic_Princess_Gameloft_Wiki"
    }
  },
  "dni.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "archive.guildofarchivists.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "D'ni_Wiki"
    }
  },
  "mysterydungeon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mysterydungeonwiki.com",
      "destination_main_page": "Mystery_Dungeon_Franchise_Wiki",
      "origin_main_page": "Mystery_Dungeon_Wiki"
    }
  },
  "pmd-rt-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mysterydungeonwiki.com",
      "destination_main_page": "Mystery_Dungeon_Franchise_Wiki",
      "origin_main_page": "Pok\u00e9mon_Wiki"
    }
  },
  "necesse.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "necessewiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Necesse_Wiki"
    }
  },
  "crypt-of-the-necrodancer.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "necrodancer.miraheze.org",
      "destination_main_page": "NecroDancer_Wiki:About",
      "origin_main_page": "Crypt_of_the_NecroDancer_Wiki"
    }
  },
  "necromerger.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "necromerger.wiki.gg",
      "destination_main_page": "NecroMerger_Wiki",
      "origin_main_page": "NecroMerger"
    }
  },
  "needy-streamer-overload.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "needystreameroverload.wiki.gg",
      "destination_main_page": "NEEDY_STREAMER_OVERLOAD_Wiki",
      "origin_main_page": "NEEDY_STREAMER_OVERLOAD_Wiki"
    }
  },
  "neocron-guide.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.techhaven.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Neocron_Guide_Wiki"
    }
  },
  "nethack.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nethackwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "newgrounds.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "newgrounds.wiki.gg",
      "destination_main_page": "Newgrounds_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "nicos-nextbots.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nicosnextbots.miraheze.org",
      "destination_main_page": "Nico's_Nextbots_Wiki",
      "origin_main_page": "Nico's_Nextbots_Wiki"
    }
  },
  "nightmare-reaper.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nightmarereaper.wiki.gg",
      "destination_main_page": "Nightmare_Reaper_Wiki",
      "origin_main_page": "Nightmare_Reaper_Wiki"
    }
  },
  "nin.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.nin.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "ninesols.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ninesols.wiki.gg",
      "destination_main_page": "Nine_Sols_Wiki",
      "origin_main_page": "NineSols_Wiki"
    }
  },
  "nitrome.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nitrome.wiki.gg",
      "destination_main_page": "The_Nitrome_Wiki",
      "origin_main_page": "Nitrome_Wiki"
    }
  },
  "nixos.wiki": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.nixos.org",
      "destination_main_page": "NixOS_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "noita.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/zh": {
        "destination_base_url": "noita.wiki.gg/zh",
        "destination_main_page": "Noita_Wiki",
        "origin_main_page": "Noita_Wiki"
      },
      "/ja": {
        "destination_base_url": "noita.wiki.gg/ja",
        "destination_main_page": "Noita_Wiki",
        "origin_main_page": "Noita_Wiki"
      }
    },
    "default": {
      "destination_base_url": "noita.wiki.gg",
      "destination_main_page": "Noita_Wiki",
      "origin_main_page": "Noita_Wiki"
    }
  },
  "norland.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Norland",
      "destination_main_page": "Norland_Official_Wiki",
      "origin_main_page": "Norland_Wiki"
    }
  },
  "ntm.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "nucleartech.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "HBM's_Nuclear_Tech_Wiki"
    }
  },
  "oaklands.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "oaklandsrblxwiki.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Oaklands_Wiki"
    }
  },
  "obey-me.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "obeymewiki.com",
      "destination_main_page": "Main",
      "origin_main_page": "Obey_Me!_Wiki"
    }
  },
  "oldschoolrunescape.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "oldschool.runescape.wiki",
      "destination_main_page": "Old_School_RuneScape_Wiki",
      "origin_main_page": "Old_School_RuneScape_Wiki"
    }
  },
  "omegastrikers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "omegastrikers.wiki.gg",
      "destination_main_page": "Omega_Strikers_Wiki",
      "origin_main_page": "Omega_Strikers_Wiki"
    }
  },
  "oneshot.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "oneshot.wiki.gg",
      "destination_main_page": "OneShot_Wiki",
      "origin_main_page": "OneShot_Wiki"
    }
  },
  "easternmind.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "compu-lsd.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Eastern_Mind_Wiki"
    }
  },
  "oxygennotincluded.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "oxygennotincluded.wiki.gg",
      "destination_main_page": "Oxygen_Not_Included_Wiki",
      "origin_main_page": "Oxygen_Not_Included_Wiki"
    }
  },
  "pacific-drive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pacificdrive.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Pacific_Drive_Wiki"
    }
  },
  "pale-beyond.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thepalebeyond.wiki.gg",
      "destination_main_page": "The_Pale_Beyond_Wiki",
      "origin_main_page": "The_Pale_Beyond_Wiki"
    }
  },
  "palia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "palia.wiki.gg",
      "destination_main_page": "Palia_Wiki",
      "origin_main_page": "Palia_Wiki"
    }
  },
  "palworld.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "palworld.wiki.gg",
      "destination_main_page": "Palworld_Wiki",
      "origin_main_page": "Palworld_Wiki"
    }
  },
  "pathfinder.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pathfinderwiki.com",
      "destination_main_page": "Pathfinder_Wiki",
      "origin_main_page": "Pathfinder_Wiki"
    }
  },
  "path-of-achra.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pathofachra.wiki.gg",
      "destination_main_page": "Path_of_Achra_Wiki",
      "origin_main_page": "Path_of_Achra_Wiki"
    }
  },
  "pathofexile.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.poewiki.net",
      "destination_main_page": "Path_of_Exile_Wiki",
      "origin_main_page": "Path_of_Exile_Wiki"
    }
  },
  "pathofexile2.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.poe2wiki.net",
      "destination_main_page": "Path_of_Exile_2_Wiki",
      "origin_main_page": "Path of Exile 2 Wiki"
    }
  },
  "path-of-exile-2.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.poe2wiki.net",
      "destination_main_page": "Path_of_Exile_2_Wiki",
      "origin_main_page": "Path_of_Exile_2_Wiki"
    }
  },
  "pathologic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pathologic.wiki.gg",
      "destination_main_page": "Pathologic_Wiki",
      "origin_main_page": "Pathologic_Wiki"
    }
  },
  "path-to-nowhere.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pathtonowhere.wiki.gg",
      "destination_main_page": "Path_To_Nowhere_Wiki",
      "origin_main_page": "Path_To_Nowhere_Wiki"
    }
  },
  "pcsx2-emu.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.pcsx2.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "PCSX2_Wiki"
    }
  },
  "peglin.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "peglin.wiki.gg",
      "destination_main_page": "Peglin_Wiki",
      "origin_main_page": "Peglin_Wiki"
    }
  },
  "penguinmod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.penguinmod.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "PenguinMod_Wiki"
    }
  },
  "phighting.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "phighting.wiki",
      "destination_main_page": "PHIGHTING!_Wiki",
      "origin_main_page": "PHIGHTING!_Wiki"
    }
  },
  "picross.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "picross.miraheze.org",
      "destination_main_page": "Picross_Wiki",
      "origin_main_page": "Picross_Wiki"
    }
  },
  "pikmin.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.pikminwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Pikmin_Wiki"
    }
  },
  "pikmin.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.pikminwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "pikminfanon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pikminfanon.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Pikmin_Fanon_Wikia"
    }
  },
  "pixelgun.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pg3d.wiki.gg",
      "destination_main_page": "Pixel_Gun_3D_Wiki",
      "origin_main_page": "Pixel_Gun_Wiki"
    }
  },
  "pizzatower.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pizzatower.wiki",
      "destination_main_page": "Pizza_Tower_Wiki:Main_Page",
      "origin_main_page": "Pizza_Tower_Wiki"
    }
  },
  "plagueinc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "plagueinc.wiki.gg",
      "destination_main_page": "Plague_Inc._Wiki",
      "origin_main_page": "Plague_Inc._Wiki"
    }
  },
  "plantsvszombies.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "plantsvszombies.wiki.gg",
      "destination_main_page": "Plants_vs._Zombies_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "plural.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pluralpedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Plural_Wiki"
    }
  },
  "pokemon-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bulbapedia.bulbagarden.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Azurilland_Wiki"
    }
  },
  "pokemon.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bulbapedia.bulbagarden.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "pokemonunbound.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pokemonunbound.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Pokemon_Unbound_Wiki"
    }
  },
  "popira.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "popira20.com/wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Popira_Wiki"
    }
  },
  "portals.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "theportalwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Portal_Wiki"
    }
  },
  "portal-valve.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "theportalwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Portal_Wiki"
    }
  },
  "portalinfo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "theportalwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Aperture_Science"
    }
  },
  "pou.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/hr": {
        "destination_base_url": "poupedia.com",
        "destination_main_page": "Poupedia",
        "origin_main_page": "Pou_Wiki"
      }
    },
    "default": {
      "destination_base_url": "poupedia.com",
      "destination_main_page": "Poupedia",
      "origin_main_page": "Pou_Wiki"
    }
  },
  "prison-architect.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "prisonarchitect.paradoxwikis.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Prison_Architect_Wiki"
    }
  },
  "project-mili.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "mili.wiki.gg",
      "destination_main_page": "Mili_Wiki",
      "origin_main_page": "Mili_Wiki"
    }
  },
  "projectsekai.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.sekaipedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Project_SEKAI_Wiki"
    }
  },
  "projectwingman.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "projectwingman.wiki.gg",
      "destination_main_page": "Project_Wingman_Wiki",
      "origin_main_page": "Project_Wingman_Wiki"
    }
  },
  "projectzomboid.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pzwiki.net",
      "destination_main_page": "Project_Zomboid_Wiki",
      "origin_main_page": "Project_Zomboid_Wiki"
    }
  },
  "protochroma.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/view/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "protochroma.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Protochroma_Wiki"
    }
  },
  "pubg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "pubg.wiki.gg",
      "destination_main_page": "PUBG_Wiki",
      "origin_main_page": "PLAYERUNKNOWNS_BATTLEGROUNDS_Wiki"
    }
  },
  "arleandcarbuncle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "puyonexus.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Puyo_Puyo_Wiki"
    }
  },
  "python.fandom.com": {
    "base": {
      "destination_platform": "moinmoin",
      "destination_search_path": "/moin/",
      "destination_content_path": "/moin/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.python.org",
      "destination_main_page": "FrontPage",
      "origin_main_page": "Main_Page"
    }
  },
  "rain-web-comic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rainverse.wiki",
      "destination_main_page": "Rainverse_Wiki",
      "origin_main_page": "Rain_(web_comic)_Wikia"
    }
  },
  "rain-webcomic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rainverse.wiki",
      "destination_main_page": "Rainverse_Wiki",
      "origin_main_page": "Rain_(webcomic)_Wiki"
    }
  },
  "myimpossiblesoulmate.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rainverse.wiki",
      "destination_main_page": "Rainverse_Wiki",
      "origin_main_page": "My_Impossible_Soulmate_Wiki"
    }
  },
  "rain-world-game.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rainworld.miraheze.org",
      "destination_main_page": "Rain_World_Wiki",
      "origin_main_page": "Rain_World_Wiki"
    }
  },
  "rain-world07.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rainworld.miraheze.org",
      "destination_main_page": "Rain_World_Wiki",
      "origin_main_page": "Rain_world_Wiki"
    }
  },
  "rammstein.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rammwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Rammstein_Wiki"
    }
  },
  "raymanpedia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/script-en/index.php",
      "destination_content_path": "/wiki/en/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "raymanpc.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Raymanpedia_Wiki"
    }
  },
  "rayman-game.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/script-en/index.php",
      "destination_content_path": "/wiki/en/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "raymanpc.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Rayman_Game_Wiki"
    }
  },
  "ubisoftrayman.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/script-en/index.php",
      "destination_content_path": "/wiki/en/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "raymanpc.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Rayman_Wiki"
    }
  },
  "rct.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rct.wiki",
      "destination_main_page": "RollerCoaster_Tycoon_Wiki",
      "origin_main_page": "RollerCoaster_Tycoon_Wiki"
    }
  },
  "real-space-4-animation.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "realspace4animation.wiki.gg",
      "destination_main_page": "Real_Space_4_Pivot_Animation_Wiki",
      "origin_main_page": "Real_space_4_animation_Wiki"
    }
  },
  "red-flood.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "redflood.wiki.gg",
      "destination_main_page": "Red_Flood_Wiki",
      "origin_main_page": "Red_Flood_Mod_Wiki"
    }
  },
  "remnant2.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "remnant.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Remnant 2 Wiki"
    }
  },
  "rhythm-doctor.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/page/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.rhythm.cafe",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Rhythm_Doctor_Wiki"
    }
  },
  "rhythmheaven.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rhwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Home"
    }
  },
  "ricochet-universe.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.ricochetuniverse.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Ricochet_Universe_Wiki"
    }
  },
  "ricochetlw.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.ricochetuniverse.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Ricochet_Lost_Worlds_Wiki"
    }
  },
  "mahjong.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "riichi.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Mahjong_Wiki"
    }
  },
  "rimworld.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rimworldwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Rimworld_Wiki"
    }
  },
  "riskofrain.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "riskofrain.wiki.gg",
      "destination_main_page": "Risk_of_Rain_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "riskofrain2.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "riskofrain2.wiki.gg",
      "destination_main_page": "Risk_of_Rain_2_Wiki",
      "origin_main_page": "Risk_of_Rain_2_Wiki"
    }
  },
  "rlcraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rlcraft.wiki.gg",
      "destination_main_page": "RLCraft_Wiki",
      "origin_main_page": "RLCraft_Wiki"
    }
  },
  "roblox-critical-strike.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "robloxcriticalstrike.miraheze.org",
      "destination_main_page": "CRITICAL_STRIKE_Wiki",
      "origin_main_page": "CRITICAL_STRIKE_Wiki"
    }
  },
  "pressure.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "urbanshade.org",
      "destination_main_page": "Pressure_Wiki",
      "origin_main_page": "Pressure_Wiki"
    }
  },
  "pressure-roblox.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "urbanshade.org",
      "destination_main_page": "Pressure_Wiki",
      "origin_main_page": "Pressure_Wiki"
    }
  },
  "rogue-legacy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "roguelegacy.wiki.gg",
      "destination_main_page": "Rogue_Legacy_Wiki",
      "origin_main_page": "Rogue_Legacy_Wiki"
    }
  },
  "rollercoaster.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "coasterpedia.net",
      "destination_main_page": "Coasterpedia_The_Roller_Coaster_Wiki",
      "origin_main_page": "Roller_Coaster_Wiki"
    }
  },
  "rootsofpacha.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "rootsofpacha.wiki.gg",
      "destination_main_page": "Roots_of_Pacha_Wiki",
      "origin_main_page": "Roots_of_Pacha_Wiki"
    }
  },
  "runescape.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pt": {
        "destination_base_url": "pt.runescape.wiki",
        "destination_main_page": "RuneScape_Wiki",
        "origin_main_page": "RuneScape_Wiki"
      }
    },
    "default": {
      "destination_base_url": "runescape.wiki",
      "destination_main_page": "RuneScape_Wiki",
      "origin_main_page": "RuneScape_Wiki"
    }
  },
  "runescape.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "runescape.wiki",
      "destination_main_page": "RuneScape_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "runescapeclassic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "classic.runescape.wiki",
      "destination_main_page": "RuneScape_Classic_Wiki",
      "origin_main_page": "RuneScape_Classic_Wiki"
    }
  },
  "saga.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sagawiki.org",
      "destination_main_page": "SaGa_Wiki",
      "origin_main_page": "SaGa_Wiki"
    }
  },
  "sailormoon.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wikimoon.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Sailor_Moon_Wiki"
    }
  },
  "saintsrow.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "saintsrow.wiki",
      "destination_main_page": "Saints_Row_Wiki",
      "origin_main_page": "Saints_Row_Wiki"
    }
  },
  "salemcraftingmmo.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/page/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "salemthegame.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Salem_-_The_Crafting_MMO_Wiki"
    }
  },
  "sandboxels.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sandboxels.wiki.gg",
      "destination_main_page": "Sandboxels_Wiki",
      "origin_main_page": "Sandboxels_Wiki"
    }
  },
  "sanrio.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sanriowiki.com",
      "destination_main_page": "Sanrio_Wiki",
      "origin_main_page": "Sanrio_Wiki"
    }
  },
  "schlockmercenary.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.ovalkwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Schlock_Mercenary_Wiki"
    }
  },
  "scrabdackle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "scrabdackle.wiki.gg",
      "destination_main_page": "Scrabdackle_Wiki",
      "origin_main_page": "Scrabdackle_Wiki"
    }
  },
  "seaofthieves.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "seaofthieves.wiki.gg",
      "destination_main_page": "Sea_of_Thieves_Wiki",
      "origin_main_page": "Sea_of_Thieves_Wiki"
    }
  },
  "sega.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "segaretro.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Sega_Wiki"
    }
  },
  "chunithm.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "silentblue.remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "maimai-intl.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "silentblue.remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Maimai_(International_Version)_Wiki"
    }
  },
  "maimaieng.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "silentblue.remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Maimai_International_Wiki"
    }
  },
  "ongeki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "silentblue.remywiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "O.N.G.E.K.I._Wiki"
    }
  },
  "lain.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "lain.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Serial_Experiments_Lain_Wiki"
    }
  },
  "severance-tv.fandom.com": {
    "base": {
      "destination_platform": "dokuwiki",
      "destination_search_path": "/doku.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "severance.wiki",
      "destination_main_page": "Start",
      "origin_main_page": "Severance_Wiki"
    }
  },
  "shinycolors.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "shinycolors.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Shiny_Colors_Wiki"
    }
  },
  "ship-of-fools.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "shipoffools.wiki.gg",
      "destination_main_page": "Ship_of_Fools_Wiki",
      "origin_main_page": "Ship_of_Fools_Wiki"
    }
  },
  "shroudoftheavatar.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/sota/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sotawiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Shroud_of_the_Avatar_Wiki"
    }
  },
  "signalis.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "signalis.wiki.gg",
      "destination_main_page": "SIGNALIS_Wiki",
      "origin_main_page": "SIGNALIS_Wiki"
    }
  },
  "siivagunner.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "siivagunner.wiki",
      "destination_main_page": "SiIvaGunner_Wiki",
      "origin_main_page": "SiIvaGunner_Wiki"
    }
  },
  "simpsons.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "simpsonswiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "skibidi-toilet.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "skibidi-toilet.wiki",
      "destination_main_page": "Skibidi_Toilet_Wiki",
      "origin_main_page": "Skibidi_Toilet_Wiki"
    }
  },
  "skylanders.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "skylanderswiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "skylanders.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "skylanderswiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "slarpg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "slarpg.wiki.gg",
      "destination_main_page": "Super_Lesbian_Animal_RPG_Wiki",
      "origin_main_page": "Super_Lesbian_Animal_RPG_Wiki"
    }
  },
  "slay-the-spire.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "slaythespire.wiki.gg",
      "destination_main_page": "Slay_the_Spire_Wiki",
      "origin_main_page": "Slay_the_Spire_Wiki"
    }
  },
  "slycooper.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "slycooper.wiki.gg",
      "destination_main_page": "Sly_Cooper_Wiki",
      "origin_main_page": "Sly_Cooper_Wiki:Main_page"
    }
  },
  "sm64-speedrun.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ukikipedia.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "SM64_speedrun_Wiki"
    }
  },
  "roblox-sc.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.solarconquest.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Solar_Conquest_Wiki"
    }
  },
  "songs-of-syx.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "songsofsyx.com/wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Songs_of_Syx_Wiki"
    }
  },
  "sonny.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sonny.wiki.gg",
      "destination_main_page": "Sonny_Wiki",
      "origin_main_page": "Sonny_Wiki"
    }
  },
  "sonsoftheforest.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sonsoftheforest.wiki.gg",
      "destination_main_page": "Sons_of_the_Forest_Wiki",
      "origin_main_page": "Sons_of_the_Forest_Wiki"
    }
  },
  "sons-of-valhalla.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Sons_of_Valhalla",
      "destination_main_page": "Sons_of_Valhalla_Official_Wiki",
      "origin_main_page": "Sons_of_Valhalla_Wiki"
    }
  },
  "soulframe.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "soulframe.wiki.gg",
      "destination_main_page": "Soulframe_Wiki",
      "origin_main_page": "Soulframe Wiki"
    }
  },
  "spaceengineers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "spaceengineers.wiki.gg",
      "destination_main_page": "Space_Engineers_Wiki",
      "origin_main_page": "Space_Engineers_Wiki"
    }
  },
  "space-pioneers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "spacepioneers.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Space_Pioneers_Wiki"
    }
  },
  "spacestation13.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.ss13.co",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Space_Station_13_Wiki"
    }
  },
  "space-station-14.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.spacestation14.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Space_Station_14_Wiki"
    }
  },
  "spiritmod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "spiritmod.wiki.gg",
      "destination_main_page": "Spirit_Mod_Wiki",
      "origin_main_page": "Spirit_Mod_Wiki"
    }
  },
  "spyro.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "spyrowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "spyro.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "spyrowiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "starbound.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "starbounder.org",
      "destination_main_page": "Starbound_Wiki",
      "origin_main_page": "Starbound_Wiki"
    }
  },
  "starfield.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "starfieldwiki.net",
      "destination_main_page": "Home",
      "origin_main_page": "Starfield_Wiki"
    }
  },
  "starfield.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "starfieldwiki.net",
      "destination_main_page": "Home",
      "origin_main_page": "Starfield Wiki"
    }
  },
  "starfy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "https://www.starfywiki.org/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.starfywiki.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Starfy_Wiki"
    }
  },
  "starsector.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "starsector.wiki.gg",
      "destination_main_page": "Starsector_Wiki",
      "origin_main_page": "Starsector_Wiki"
    }
  },
  "jorvikipedia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "starstable.wiki.gg",
      "destination_main_page": "Star_Stable_Wiki",
      "origin_main_page": "Jorvikpedia_Wiki"
    }
  },
  "steamworld.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "steamworld.wiki.gg",
      "destination_main_page": "SteamWorld_Wiki",
      "origin_main_page": "SteamWorld_Wiki"
    }
  },
  "sto.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "stowiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "stone-story-rpg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "stonestoryrpg.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Stone_Story_RPG_Wiki"
    }
  },
  "strinova.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "strinova.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Strinova_Wiki"
    }
  },
  "sugary-spire.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sugaryspire.wiki.gg",
      "destination_main_page": "Sugary_Spire_Wiki:Main_Page",
      "origin_main_page": "Sugary_Spire_Wiki"
    }
  },
  "suikoden.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "gensopedia.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Suikoden_Wiki"
    }
  },
  "sun-haven.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sunhaven.wiki.gg",
      "destination_main_page": "Sun_Haven_Wiki",
      "origin_main_page": "Sun_Haven_Wiki"
    }
  },
  "sunlesssea.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sunlesssea.miraheze.org",
      "destination_main_page": "Official_Sunless_Sea_Wiki",
      "origin_main_page": "Sunless_Sea_Wiki"
    }
  },
  "sunlessskies.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "sunlessskies.miraheze.org",
      "destination_main_page": "Official_Sunless_Skies_Wiki",
      "origin_main_page": "Sunless_Skies_Wiki"
    }
  },
  "superautopets.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "superautopets.wiki.gg",
      "destination_main_page": "Super_Auto_Pets_Wiki",
      "origin_main_page": "Super_Auto_Pets_Wiki"
    }
  },
  "supermonkeyball.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "bananapedia.wiki.gg",
      "destination_main_page": "Bananapedia",
      "origin_main_page": "Super_Monkey_Ball_Wiki"
    }
  },
  "smashbros.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.ssbwiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "super-snail.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "supersnail.wiki.gg",
      "destination_main_page": "Super_Snail_Wiki",
      "origin_main_page": "Super_Snail_Wiki"
    }
  },
  "survivingmars.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "survivingmars.paradoxwikis.com",
      "destination_main_page": "Surviving_Mars_Wiki",
      "origin_main_page": "Surviving_Mars_Wiki"
    }
  },
  "synthetik.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "synthetikuniverse.wiki.gg",
      "destination_main_page": "SYNTHETIK_Universe_Wiki",
      "origin_main_page": "SYNTHETIK_Wiki"
    }
  },
  "tallyhall.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.hiddeninthesand.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Tally_Hall_Wikia"
    }
  },
  "coffin-of-andy-and-leyley.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "coffin.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "The_Coffin_of_Andy_&_LeyLey_Wiki"
    }
  },
  "tearsofthemis.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tot.wiki",
      "destination_main_page": "Tears_of_Themis_Wiki",
      "origin_main_page": "Tears_of_Themis_Wiki"
    }
  },
  "tempestrising.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tempestrising.wiki.gg",
      "destination_main_page": "Tempest_Rising_Wiki",
      "origin_main_page": "Tempest_Rising_Wiki"
    }
  },
  "terra-invicta.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Terra_Invicta",
      "destination_main_page": "Terra_Invicta_Official_Wiki",
      "origin_main_page": "Terra_Invicta_Wiki"
    }
  },
  "terrainvictagame.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "hoodedhorse.com/wiki/Terra_Invicta",
      "destination_main_page": "Terra_Invicta_Official_Wiki",
      "origin_main_page": "Terra_Invicta_Wiki"
    }
  },
  "terraria-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "terraria.wiki.gg",
      "destination_main_page": "Terraria_Wiki",
      "origin_main_page": "Terraria_Wiki"
    }
  },
  "terraria.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "terraria.wiki.gg",
      "destination_main_page": "Terraria_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "terraria-starlight-river.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "starlightrivermod.wiki.gg",
      "destination_main_page": "Starlight_River_Mod_Wiki",
      "origin_main_page": "Terraria_Starlight_River_Wiki"
    }
  },
  "discworld.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.lspace.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "the-broken-script.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thebrokenscript.wiki.gg",
      "destination_main_page": "The_Broken_Script_Wiki",
      "origin_main_page": "The_Broken_Script_Wiki"
    }
  },
  "thecyclefrontier.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thecyclefrontier.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "The_Cycle_Wiki"
    }
  },
  "the-finals.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w139/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.thefinals.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "THE_FINALS_Wiki"
    }
  },
  "the-fire-rises-unoffical-database.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thefireriseswiki.miraheze.org",
      "destination_main_page": "The_fire_rises_Wiki",
      "origin_main_page": "The_fire_rises_Wiki"
    }
  },
  "the-matchless-kungfu.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thematchlesskungfu.wiki.gg",
      "destination_main_page": "The_Matchless_Kungfu_Wiki",
      "origin_main_page": "The_Matchless_Kungfu_Wiki"
    }
  },
  "thewanderinginn.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.wanderinginn.com",
      "destination_main_page": "The_Wandering_Inn_Wiki",
      "origin_main_page": "The_Wandering_Inn_Wiki"
    }
  },
  "twewy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "twewy.wiki",
      "destination_main_page": "The_World_Ends_with_You_Wiki",
      "origin_main_page": "The_World_Ends_with_You_Wiki"
    }
  },
  "theymightbegiants.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tmbw.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "TheyMightBeGiants_Wiki"
    }
  },
  "thoriummod.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thoriummod.wiki.gg",
      "destination_main_page": "Thorium_Mod_Wiki",
      "origin_main_page": "Thorium_Mod_Wiki"
    }
  },
  "thunderbolt-fantasy.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "thunderboltfantasywiki.miraheze.org",
      "destination_main_page": "Thunderbolt_Fantasy_Wiki",
      "origin_main_page": "Thunderbolt_Fantasy_Wiki"
    }
  },
  "timberborn.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "timberborn.wiki.gg",
      "destination_main_page": "Timberborn_Wiki",
      "origin_main_page": "Timberborn_Wiki"
    }
  },
  "timespinner.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "timespinnerwiki.com",
      "destination_main_page": "Timespinner_Wiki",
      "origin_main_page": "Timespinner_Wiki"
    }
  },
  "tincan.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tincan.wiki.gg",
      "destination_main_page": "Tin_Can_Wiki",
      "origin_main_page": "Tin_Can_Wiki"
    }
  },
  "tiny-rogues.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "roguepedia.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Tiny_Rogues_Wiki"
    }
  },
  "titanfall.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "titanfall.wiki.gg",
      "destination_main_page": "Titanfall_Wiki",
      "origin_main_page": "Titanfall_Wiki"
    }
  },
  "toontown.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "toontown.wiki.gg",
      "destination_main_page": "Toontown_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "toontown-corporate-clash.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "corporateclash.wiki.gg",
      "destination_main_page": "Toontown_Corporate_Clash_Wiki",
      "origin_main_page": "Toontown_Corporate_Clash_Wiki"
    }
  },
  "toontownrewritten.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "toontownrewritten.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "torncity.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.torn.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "towerclimb.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "towerclimb.wiki.gg",
      "destination_main_page": "TowerClimb_Wiki",
      "origin_main_page": "Tower_Climb_Wiki"
    }
  },
  "towerfall.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "towerfall.wiki.gg",
      "destination_main_page": "TowerFall_Wiki",
      "origin_main_page": "TowerFall_Wiki"
    }
  },
  "tower-unite.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "towerunite.wiki.gg",
      "destination_main_page": "Tower_Unite_Wiki",
      "origin_main_page": "Tower_Unite_Wiki"
    }
  },
  "transformers.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tfwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "traveller-rpg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.travellerrpg.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Traveller_RPG_Wiki"
    }
  },
  "treasureadventuregame.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "treasureadventurewiki.com",
      "destination_main_page": "Treasure_Adventure_Wiki",
      "origin_main_page": "Treasure_Adventure_Game_Wiki"
    }
  },
  "truck-simulator.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "trucksimulator.wiki.gg",
      "destination_main_page": "Truck_Simulator_Wiki",
      "origin_main_page": "Truck_Simulator_Wiki"
    }
  },
  "twoworlds.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "twoworldswiki.com",
      "destination_main_page": "Two_Worlds_Wiki",
      "origin_main_page": "Two_Worlds_Main"
    }
  },
  "tw2.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "twoworldswiki.com",
      "destination_main_page": "Two_Worlds_Wiki",
      "origin_main_page": "Two_Worlds_2_Wiki"
    }
  },
  "ubfunkeys.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ubfunkeys.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "ufo50.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ufo50.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "UFO_50_Wiki"
    }
  },
  "ultimaonline.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.uoguide.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Ultima_Online_Wiki"
    }
  },
  "ultrakill.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ultrakill.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Home"
    }
  },
  "umamusume.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "umamusu.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Uma_Musume_Wiki"
    }
  },
  "uncompromising-mode.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "uncompromisingmode.wiki.gg",
      "destination_main_page": "Uncompromising_Mode_Wiki",
      "origin_main_page": "Unrelenting_Mode_Wiki"
    }
  },
  "undermine.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "undermine.wiki.gg",
      "destination_main_page": "UnderMine_Wiki",
      "origin_main_page": "UnderMine_Wiki"
    }
  },
  "undertale.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/pt-br": {
        "destination_base_url": "pt-br.undertale.wiki",
        "destination_main_page": "P\u00e1gina_Principal",
        "origin_main_page": "P\u00e1gina_principal"
      },
      "/zh": {
        "destination_base_url": "zh.undertale.wiki",
        "destination_main_page": "Undertale_Wiki",
        "origin_main_page": "Undertale_Wiki"
      }
    },
    "default": {
      "destination_base_url": "undertale.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "undertale-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "undertale.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Undertale_Wiki"
    }
  },
  "undertaleyellow.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "undertaleyellow.wiki.gg",
      "destination_main_page": "Undertale_Yellow_Wiki",
      "origin_main_page": "Undertale_Yellow_Wiki"
    }
  },
  "outotsuyume.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Uneven_Dream_Wiki",
      "origin_main_page": "Outotsu_Yume_Wikia"
    }
  },
  "usi.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "usi.game-vault.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "USI_Wiki"
    }
  },
  "unrealworld.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.unrealworld.fi",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Unreal_World_Wiki"
    }
  },
  "utg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "utg.miraheze.org",
      "destination_main_page": "Untitled_Tag_Game_Wiki",
      "origin_main_page": "Untitled_Tag_Game_Wiki"
    }
  },
  "unturned.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "unturned.wiki.gg",
      "destination_main_page": "Unturned_Wiki",
      "origin_main_page": "Unturned_Bunker_Wiki"
    }
  },
  "usagishima.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "usagishima.miraheze.org",
      "destination_main_page": "Usagi_Shima_Wiki",
      "origin_main_page": "Usagi_Shima_Wiki"
    }
  },
  "utanoprincesama.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "utanoprincesama.miraheze.org",
      "destination_main_page": "Uta_no_Prince-sama_Wiki",
      "origin_main_page": "Uta_no_Prince-sama_Wiki"
    }
  },
  "vampire-survivors.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vampire.survivors.wiki",
      "destination_main_page": "Vampire_Survivors_Wiki",
      "origin_main_page": "Vampire_Survivors_Wiki"
    }
  },
  "vaporwave.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vaporwave.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Vaporwave_Wiki"
    }
  },
  "vectorio.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vectorio.wiki.gg",
      "destination_main_page": "Vectorio_Wiki",
      "origin_main_page": "Vectorio_Wiki"
    }
  },
  "vendetta-online.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vo-wiki.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Vendetta_Online_Wiki"
    }
  },
  "vocaloidlyrics.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vocaloidlyrics.miraheze.org",
      "destination_main_page": "Vocaloid_Lyrics_Wiki",
      "origin_main_page": "Vocaloid_Lyrics_Wiki"
    }
  },
  "votv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "voicesofthevoid.wiki.gg",
      "destination_main_page": "Voices_of_the_Void_Wiki",
      "origin_main_page": "Voices_of_the_Void"
    }
  },
  "the-void-rains-upon-her-heart.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "tvruhh.wiki.gg",
      "destination_main_page": "The_Void_Rains_Upon_Her_Heart_Wiki",
      "origin_main_page": "The_Void_Rains_Upon_Her_Heart_Wiki"
    }
  },
  "voidscape.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "voidscape.tamaized.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Voidscape_Wiki"
    }
  },
  "volcano-princess.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "volcanoprincess.miraheze.org",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Volcano_Princess_Wiki"
    }
  },
  "vtol-vr.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vtolvr.wiki.gg",
      "destination_main_page": "VTOL_VR_Wiki",
      "origin_main_page": "VTOL_VR_Wiki"
    }
  },
  "vvvvvv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vsix.dev",
      "destination_main_page": "Main_Page",
      "origin_main_page": "VVVVVV_Wiki"
    }
  },
  "spacestation.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vsix.dev",
      "destination_main_page": "Main_Page",
      "origin_main_page": "VVVVVV_Wiki"
    }
  },
  "vylet-pony.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "vylet.wiki",
      "destination_main_page": "Vylet_Pony_Wiki",
      "origin_main_page": "Vylet_Pony_Wiki"
    }
  },
  "wakfu.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wakfu.wiki.gg",
      "destination_main_page": "Wakfu_Wiki",
      "origin_main_page": "Wakfu_Wiki"
    }
  },
  "wakfu.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wakfu.wiki.gg",
      "destination_main_page": "Wakfu_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "wowpedia.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "warcraft.wiki.gg",
      "destination_main_page": "Warcraft_Wiki",
      "origin_main_page": "Wowpedia"
    }
  },
  "wowwiki-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "warcraft.wiki.gg",
      "destination_main_page": "Warcraft_Wiki",
      "origin_main_page": "Portal:Main"
    }
  },
  "warcraft.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "warcraft.wiki.gg",
      "destination_main_page": "Warcraft_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "wow.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "warcraft.wiki.gg",
      "destination_main_page": "Warcraft_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "warframe.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.warframe.com",
      "destination_main_page": "WARFRAME_Wiki",
      "origin_main_page": "WARFRAME_Wiki"
    }
  },
  "wargroove.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wargroovewiki.com",
      "destination_main_page": "Wargroove_Wiki",
      "origin_main_page": "Wargroove_Wiki"
    }
  },
  "warhammer.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/mediawiki/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wh40k.lexicanum.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "webfishing.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "webfishing.wiki.gg",
      "destination_main_page": "WEBFISHING_Wiki",
      "origin_main_page": "Webfishing_Wiki"
    }
  },
  "weezer.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.weezerpedia.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Weezer_Wiki"
    }
  },
  "wesnoth.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.wesnoth.org",
      "destination_main_page": "StartingPoints",
      "origin_main_page": "Wesnoth_Wiki"
    }
  },
  "wot.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php?title=",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "library.tarvalon.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "A_beginning"
    }
  },
  "white-knuckle.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "whiteknuckle.miraheze.org",
      "destination_main_page": "White_Knuckle_Wiki",
      "origin_main_page": "White_Knuckle_Wiki"
    }
  },
  "wildfrost.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wildfrostwiki.com",
      "destination_main_page": "Wildfrost_Wiki",
      "origin_main_page": "Wildfrost_Wiki"
    }
  },
  "willyousnail.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "willyousnail.wiki.gg",
      "destination_main_page": "Will_You_Snail_Wiki",
      "origin_main_page": "Will_You_Snail?_Wiki"
    }
  },
  "windowkill.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "windowkill.wiki.gg",
      "destination_main_page": "Windowkill_Wiki",
      "origin_main_page": "Windowkill_Wiki"
    }
  },
  "witchfire.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "witchfire.wiki.gg",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Witchfire_Wiki"
    }
  },
  "witch-hat-atelier.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "witchhatatelier.telepedia.net",
      "destination_main_page": "Witch_Hat_Atelier_Wiki",
      "origin_main_page": "Witch_Hat_Atelier_Wiki"
    }
  },
  "wizard101.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.wizard101central.com/wiki",
      "destination_main_page": "Wizard101_Wiki",
      "origin_main_page": "Wizard101_Wiki"
    }
  },
  "wizardry.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wizardry.wiki.gg",
      "destination_main_page": "Wizardry_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "world-of-babel.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "worldofbabel.wiki.gg",
      "destination_main_page": "World_of_Babel_Wiki",
      "origin_main_page": "World_of_Babel_Wiki"
    }
  },
  "worldtrigger.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "worldtriggerwiki.com",
      "destination_main_page": "Welcome_to_the_World_Trigger_Wiki",
      "origin_main_page": "Main_Page"
    }
  },
  "worshipcrg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "worship.wiki.gg",
      "destination_main_page": "Worship_Wiki",
      "origin_main_page": "Worship_Wiki"
    }
  },
  "wrdminecraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wesleysroguelikedungeons.wiki.gg",
      "destination_main_page": "Wesley's_Roguelike_Dungeons_mod_Wiki",
      "origin_main_page": "Wesley's_Roguelike_Dungeons_mod_Wiki"
    }
  },
  "wvyernrpg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wiki.wyvernsource.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Wyvern_Wiki"
    }
  },
  "wynncraft.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "wynncraft.wiki.gg",
      "destination_main_page": "Wynncraft_Wiki",
      "origin_main_page": "Wynncraft_Wiki"
    }
  },
  "xenharmonic.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/w/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "en.xen.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "xkcd.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wiki/index.php",
      "destination_content_path": "/wiki/index.php/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "www.explainxkcd.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Xkcd_Wiki"
    }
  },
  "yiikapostmodernrpg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "onism1999.com",
      "destination_main_page": "Main_Page",
      "origin_main_page": "YIIK:_A_Post-Modern_RPG_Wiki"
    }
  },
  "yohaji.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yohaji.miraheze.org",
      "destination_main_page": "A_Terrified_Teacher_at_Ghoul_School!_Wiki",
      "origin_main_page": "Youkai_Gakkou_no_Sensei_Hajimemashita!_Wiki"
    }
  },
  "yugioh.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Yu-Gi-Oh!_Wiki"
    }
  },
  "yugioh-duel-monsters.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Yu-Gi-Oh!_Duel_Monsters_Wiki"
    }
  },
  "yugioh-5ds.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Yugioh_5ds_Wiki"
    }
  },
  "yugioh-zexal.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Yu-Gi-Oh!_ZEXAL_Wiki"
    }
  },
  "yugioh-arcv.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Yu-Gi-Oh!_ARC-V_Wiki"
    }
  },
  "yugioh-vrains.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Yu-Gi-Oh!_VRAINS_Wiki"
    }
  },
  "yugioh-sevens.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "SEVENS_WIKI"
    }
  },
  "yugioh.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yugipedia.com",
      "destination_main_page": "Yugipedia",
      "origin_main_page": "Main_Page"
    }
  },
  "yume2kki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Yume_2kki_Wiki",
      "origin_main_page": "Yume_2kki_Wiki"
    }
  },
  "yumenikki.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "yume.wiki",
      "destination_main_page": "Yume_Nikki_Wiki",
      "origin_main_page": "Yume_Nikki_Wiki"
    }
  },
  "yumenikkifg.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "ynfg.yume.wiki",
      "destination_main_page": "Yume_Nikki_Fangames_Wiki",
      "origin_main_page": "Yume_Nikki_Fangames_Wiki"
    }
  },
  "zelda-archive.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "zeldawiki.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Zeldapedia"
    }
  },
  "zelda.neoseeker.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "zeldawiki.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Main_Page"
    }
  },
  "zeldatearsofthekingdom.wiki.fextralife.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "zeldawiki.wiki",
      "destination_main_page": "Main_Page",
      "origin_main_page": "Zelda Tears of the Kingdom Wiki"
    }
  },
  "zeroranger.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/w/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "zeroranger.miraheze.org",
      "destination_main_page": "ZeroRanger_Wiki",
      "origin_main_page": "ZeroRanger_Wiki"
    }
  },
  "memory-alpha.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/wt/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/it": {
        "destination_base_url": "wikitrek.org",
        "destination_main_page": "Pagina_principale",
        "origin_main_page": "Pagina_principale"
      }
    },
    "default": null
  },
  "cookie.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/zh": {
        "destination_base_url": "cookie.wiki",
        "destination_main_page": "\u9996\u9875",
        "origin_main_page": "\u9996\u9875"
      }
    },
    "default": null
  },
  "hlforever.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {},
    "default": {
      "destination_base_url": "combineoverwiki.net",
      "destination_main_page": "Main_Page",
      "origin_main_page": "\u9996\u9801"
    }
  },
  "pvz.fandom.com": {
    "base": {
      "destination_platform": "mediawiki",
      "destination_search_path": "/index.php",
      "destination_content_path": "/wiki/",
      "origin_content_path": "/wiki/"
    },
    "variants": {
      "/zh": {
        "destination_base_url": "plantsvszombies.wiki.gg/zh",
        "destination_main_page": "\u690d\u7269\u5927\u6218\u50f5\u5c38\u767e\u79d1",
        "origin_main_page": "\u690d\u7269\u5927\u6218\u50f5\u5c38\u767e\u79d1"
      }
    },
    "default": null
  }
};

  // Utility functions
  function log(message, ...args) {
    console.log("[Indie Wiki Buddy]", message, ...args);
  }

  function findMatchingSite(currentUrl) {
    const url = new URL(currentUrl);
    let hostname = url.hostname.replace(/^www\./, "");
    const pathname = url.pathname;

    // Check if we have data for this base domain
    if (!SITES_DATA[hostname]) {
      return null;
    }

    const domainData = SITES_DATA[hostname];
    const base = domainData.base;
    let siteData = null;

    // First, try to match variants (language-specific paths)
    for (const [variantPath, data] of Object.entries(domainData.variants)) {
      if (pathname.startsWith(variantPath)) {
        siteData = data;
        break;
      }
    }

    // Fall back to default if available
    if (!siteData && domainData.default) {
      siteData = domainData.default;
    }

    if (!siteData) {
      return null;
    }

    // Merge with base data, with variant data taking precedence
    return {
      destination_base_url: siteData.destination_base_url,
      destination_platform:
        siteData.destination_platform || base.destination_platform,
      destination_main_page: siteData.destination_main_page,
      destination_search_path:
        siteData.destination_search_path || base.destination_search_path,
      destination_content_path:
        siteData.destination_content_path || base.destination_content_path,
      origin_content_path:
        siteData.origin_content_path || base.origin_content_path,
      origin_main_page: siteData.origin_main_page,
    };
  }

  function getArticleFromUrl(url, siteData) {
    const urlObj = new URL(url);
    const path = urlObj.pathname;

    // Extract article name from path
    const contentPath = siteData.origin_content_path;
    if (path.startsWith(contentPath)) {
      let article = path.substring(contentPath.length);

      // Handle Fextralife plus signs
      if (url.includes("fextralife.com")) {
        article = article.replace(/(?<!\+)\+/g, " ");
      }

      return article;
    }

    return "";
  }

  function buildDestinationUrl(siteData, article, originalUrl) {
    const baseUrl = siteData.destination_base_url;
    const platform = siteData.destination_platform;

    // If no article or it's the main page, redirect to main page
    if (
      !article ||
      decodeURIComponent(article).toLowerCase() ===
        siteData.origin_main_page.toLowerCase()
    ) {
      const mainPage = encodeURIComponent(siteData.destination_main_page);
      return `https://${baseUrl}${siteData.destination_content_path}${mainPage}`;
    }

    // Build destination article name (replace underscores with spaces for better search)
    const destinationArticle = article.replaceAll("_", " ");
    const encodedArticle = encodeURIComponent(destinationArticle);

    // Build search URL based on platform
    let searchParams = "";
    switch (platform) {
      case "mediawiki":
        searchParams = `?title=Special:Search&search=${encodedArticle}`;
        break;
      case "dokuwiki":
        searchParams = `?do=search&q=${encodedArticle}`;
        break;
      case "moinmoin":
        searchParams = `?action=fullsearch&context=180&value="${encodedArticle}"&fullsearch=Text`;
        break;
      default:
        searchParams = encodedArticle;
        break;
    }

    let newUrl = `https://${baseUrl}${siteData.destination_search_path}${searchParams}`;

    // Preserve query parameters from original URL
    const originalUrlObj = new URL(originalUrl);
    if (originalUrlObj.search) {
      newUrl +=
        (newUrl.includes("?") ? "&" : "?") + originalUrlObj.search.substring(1);
    }

    return newUrl;
  }

  async function handleRedirect() {
    const currentUrl = window.location.href;
    const siteData = findMatchingSite(currentUrl);

    if (!siteData) {
      return;
    }

    log("Found redirect data for:", currentUrl);

    const article = getArticleFromUrl(currentUrl, siteData);
    const destinationUrl = buildDestinationUrl(siteData, article, currentUrl);

    log("Redirecting to:", destinationUrl);

    // Track redirect count
    const redirectCount = await GM.getValue("redirectCount", 0);
    await GM.setValue("redirectCount", redirectCount + 1);

    // Perform redirect
    window.location.href = destinationUrl;
  }

  // Main execution
  function init() {
    // Don't run on prefetch requests
    if (document.visibilityState === "prerender") {
      return;
    }

    // Run immediately since we're using document-start
    handleRedirect();
  }

  // Initialize
  init();

  // Debug utilities available in console
  window.indieWikiBuddy = {
    checkSite: () => findMatchingSite(window.location.href),
    forceRedirect: handleRedirect,
    getStats: async () => {
      const redirectCount = await GM.getValue("redirectCount", 0);
      return { redirectCount };
    },
  };
})();
