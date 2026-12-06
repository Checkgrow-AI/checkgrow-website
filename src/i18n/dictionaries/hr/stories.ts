import type { Localized } from "../../types";
import type { stories as source } from "../en/stories";

/* Priče o uspjehu. Svaka brojka zadržava vrijednost, mijenja se samo format
   (docs/i18n-glossary.md). Slike, slugovi i id-jevi ostaju isti. Hrvatski
   oglasni tekstovi citiraju se u izvorniku. */
export const stories: Localized<typeof source> = {
  page: {
    meta: {
      title: "Priče o uspjehu u growth marketingu | Checkgrow",
      description: "Kako stvarni timovi rastu uz Checkgrow: više rezervacija, više leadova i niži trošak po kupnji, a uz svaku brojku stoje datum i potvrda klijenta.",
    },
    name: "Checkgrow priče o uspjehu",
    label: "Stvarne priče",
    heading: "Priče o uspjehu u growth marketingu",
    intro: "Stvarni timovi, stvarne brojke. Kako tvrtke uz Checkgrow planiraju, pokreću i mjere svoj rast, a uz svaku brojku stoje datum i potvrda klijenta.",
    testimonialsLabel: "Što kažu korisnici",
    listTitle: "Priče o uspjehu korisnika",
    count: { one: "Broj priča: {n}", other: "Broj priča: {n}" },
    breadcrumb: "Priče o uspjehu",
    metaTitle: "{title} | Checkgrow priče o uspjehu",
  },
  items: [
    {
      "slug": "cuixmala-first-campaign-us-27000-booking",
      "company": "Cuixmala",
      "draft": false,
      "title": "Kako je luksuzni resort Cuixmala već prvim kampanjama premašio 300.000 USD rezervacija",
      "description": "Kako je meksički luksuzni resort Cuixmala uz Checkgrow pokrenuo svoje prve oglase: 307.650 USD rezervacija, prihod veći za 369 % i prva rezervacija vrijedna 27.000 USD.",
      "kicker": "Hotelijerstvo, Meksiko",
      "publishedAt": "2026-10-06",
      "heroStats": [
        {
          "value": "307.650 USD",
          "label": "rezervacija zabilježenih u Google Analyticsu dok je Checkgrow vodio kampanje Cuixmale, od 15. rujna do 22. studenoga",
          "big": true
        },
        {
          "value": "369 %",
          "label": "rast prihoda od rezervacija u odnosu na jednak broj dana prije"
        },
        {
          "value": "27.000 USD",
          "label": "prva rezervacija iz Cuixmalinih kampanja na Google Adsu, potvrđena u njezinu sustavu za rezervacije"
        }
      ],
      "features": [
        "Centar znanja",
        "Konkurenti",
        "Kampanje",
        "Creative Studio",
        "Uvidi"
      ],
      "hero": {
        "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-luxury-resort-casa-cuixmala-pacific-coast-mexico.webp",
        "alt": "Casa Cuixmala, glavna kuća luksuznog resorta Cuixmala s kupolom, smještena u džungli iznad plaže i Tihog oceana u Jaliscu u Meksiku",
        "width": 1000,
        "height": 680
      },
      "clientMark": "CUIXMALA",
      "about": {
        "summary": "Luksuzni resort na meksičkoj pacifičkoj obali, smješten u privatnom prirodnom rezervatu, koji goste dočekuje od 1987.",
        "facts": [
          {
            "label": "Djelatnost",
            "value": "Hotelijerstvo, luksuzni resort"
          },
          {
            "label": "Lokacija",
            "value": "Jalisco, Meksiko"
          },
          {
            "label": "Tržište",
            "value": "Putnici iz Sjedinjenih Američkih Država i Meksika"
          },
          {
            "label": "Razdoblje",
            "value": "Od 15. rujna do 22. studenoga 2026."
          }
        ]
      },
      "lead": "Cuixmala od 1987. dočekuje goste u svojem resortu na meksičkoj pacifičkoj obali, ali nikad se nije oglašavala. Njezine prve plaćene kampanje, koje je vodio Checkgrow, pokrenute su na Googleu i Meti u rujnu. Već nakon nekoliko tjedana Google Ads zabilježio je prvu rezervaciju: boravak vrijedan 27.000 USD, potvrđen u Cuixmalinu vlastitom sustavu za rezervacije. Do 22. studenoga Google Analytics zabilježio je od pokretanja 307.650 USD rezervacija, 369 % više nego u jednakom broju dana prije. Provjera te prve rezervacije otkrila je i rupu u praćenju koju je valjalo zakrpati na vrijeme.",
      "takeaways": [
        "Cuixmalin mozak tvrtke u Checkgrowovu Centru znanja detaljno je opisao njezinu ponudu: 6 proizvoda, 4 kupovne persone, 3 profila idealnog kupca i 5 slučajeva upotrebe.",
        "Modul Konkurenti pratio je 14 konkurentskih resorta: 8 ih se oglašavalo, sa 166 aktivnih oglasa na Meti, a Cuixmala je s 210.000 pratitelja na Instagramu bila 3. od njih 14.",
        "Checkgrow je isplanirao kampanju Cuixmala: The Reserve Awaits i generirao njezine oglase u Creative Studiju iz vlastitih fotografija resorta, na engleskom za Sjedinjene Američke Države i na španjolskom za Meksiko.",
        "Google Ads zabilježio je prvu rezervaciju, vrijednu 27.000 USD, i ona se u potpunosti podudarala s Cuixmalinim sustavom za rezervacije.",
        "Od 15. rujna do 22. studenoga Google Analytics zabilježio je 44 rezervacije vrijedne 307.650 USD, uz prihod od rezervacija veći za 369 % nego u jednakom broju dana prije. Google je bio prvi kanal za 270.230 USD tog iznosa.",
        "Uvidi su pokazali da je Google Analytics zabilježio kupnju bez izvora, rupu u označavanju otkrivenu u prvim tjednima, a ne mjesecima kasnije."
      ],
      "keywords": [
        "hotelski marketing",
        "oglašavanje luksuznih resorta",
        "Google Ads za hotele",
        "Meta oglasi za hotele",
        "praćenje rezervacija",
        "analiza konkurencije",
        "višejezične kampanje",
        "marketinška atribucija",
        "AI platforma za marketing",
        "Meksiko",
        "Cuixmala",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Izazov",
          "title": "Luksuzni resort koji se prvi put oglašava",
          "blocks": [
            {
              "type": "p",
              "text": "Cuixmala je rijetko mjesto: privatne vile, vlastiti restoran i privatni prirodni rezervat na pacifičkoj obali. Gotovo četiri desetljeća dočekivala je goste, a da nikad nije pokrenula plaćenu kampanju."
            },
            {
              "type": "p",
              "text": "Prva kampanja otvara dva pitanja odjednom. Gdje se resort poput Cuixmale nalazi na tržištu punom uglađenih konkurenata? I kad oglasi krenu, kako znati da djeluju, ako gost između klika i potvrđenog boravka prolazi kroz nekoliko stranica i sustava, a svaka oglasna platforma rezultate broji na svoj način?"
            }
          ]
        },
        {
          "label": "Mozak tvrtke",
          "title": "Najprije pretočiti Cuixmalinu ponudu u riječi",
          "blocks": [
            {
              "type": "p",
              "text": "Checkgrow je lansiranje vodio iz jednog radnog prostora, a sve je počelo u Centru znanja. Ondje je Cuixmalina ponuda detaljno opisana: 6 proizvoda, 4 kupovne persone, 3 profila idealnog kupca i 5 slučajeva upotrebe. Taj mozak tvrtke postao je brif za sve što je uslijedilo, od toga koga dosegnuti do toga što bi svaki oglas trebao reći."
            },
            {
              "type": "p",
              "text": "Cuixmalini računi Google Analyticsa, Mete i Google Adsa zatim su povezani s Uvidima, pa se svaki kanal od prvog dana kampanje mogao mjeriti usporedno s ostalima."
            }
          ]
        },
        {
          "label": "Analiza konkurencije",
          "title": "Oglasi i publika svih konkurentskih resorta na jednom mjestu",
          "blocks": [
            {
              "type": "p",
              "text": "U modulu Konkurenti Checkgrow prati 14 konkurentskih resorta na meksičkoj pacifičkoj obali i svaki oglas koji prikazuju, uz skeniranje koje se ponavlja svaki mjesec. Prvi prikaz pokazao je tko se doista bori za iste putnike: 8 od njih 14 oglašavalo se, s ukupno 166 aktivnih oglasa, i to svima na Meti. Prednjačio je Almar Resort s 40, a slijedili su The St. Regis Punta Mita s 36, Garza Blanca Preserve s 27 te Hotel Mousai i Secrets Vallarta Bay s po 19."
            },
            {
              "type": "figure",
              "variant": "narrow",
              "image": {
                "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-competitors-who-is-advertising-resort-ads.webp",
                "alt": "Checkgrow Konkurenti, prikaz Tko se oglašava, za Cuixmalu: 14 praćenih konkurentskih resorta, 8 se oglašava, 166 aktivnih oglasa na Meti; prednjače Almar Resort s 40, The St. Regis Punta Mita s 36, Garza Blanca Preserve Resort & Spa s 27, Hotel Mousai Puerto Vallarta i Secrets Vallarta Bay s po 19, Casa Velas sa 16, Chable sa 7 i Las Alamandas s 2",
                "width": 1310,
                "height": 1086
              },
              "caption": "Tko se oglašava među 14 praćenih konkurenata Cuixmale, u modulu Konkurenti u Checkgrowu."
            },
            {
              "type": "p",
              "text": "Nadzorna ploča Konkurenata zatim je pokazala gdje Cuixmala stoji. Na Instagramu ju je 210.000 pratitelja svrstalo na 3. mjesto među 14 resorta, 357 % iznad medijana konkurencije, a ispred nje bili su samo The St. Regis Punta Mita s 2,5 milijuna i Secrets Vallarta Bay. Na LinkedInu slika je bila obrnuta: 934 pratitelja, 85 % ispod medijana. Brend s jakom vizualnom publikom i gotovo bez plaćene prisutnosti: upravo praznina koju prva kampanja može iskoristiti."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-competitors-dashboard-instagram-linkedin-ads.webp",
                "alt": "Nadzorna ploča Checkgrow Konkurenti za Cuixmalu: položaj u odnosu na 14 konkurenata, s 934 pratitelja na LinkedInu i 210 tis. pratitelja na Instagramu, 3. mjesto i 357 % iznad medijana, te 161 oglas koji konkurenti prikazuju na Meti, a predvode ih Almar Resort i The St. Regis Punta Mita",
                "width": 2000,
                "height": 1071
              },
              "caption": "Cuixmala u odnosu na 14 konkurenata na LinkedInu, Instagramu i u oglašavanju, na nadzornoj ploči Checkgrow Konkurenti."
            },
            {
              "type": "p",
              "text": "Istraživanje je pokazalo i koliko je konkurencija strpljiva. Najaktivniji konkurent jedan je oglas držao aktivnim 260 dana. Cuixmala nije mogla pobijediti količinom. Morala je biti precizna u tome kome se obraća i što govori."
            }
          ]
        },
        {
          "label": "Kampanje",
          "title": "The Reserve Awaits, na dva jezika",
          "blocks": [
            {
              "type": "p",
              "text": "U Kampanjama je Checkgrow isplanirao kampanju Cuixmala: The Reserve Awaits za putnike iz Sjedinjenih Američkih Država, sa španjolskim inačicama istih oglasa za meksičko tržište. Najprije je pokrenuta na Googleu, a tri dana poslije i na Meti."
            },
            {
              "type": "p",
              "text": "Oglasi, izrađeni u Creative Studiju, prodaju ono što nijedan konkurent ne može kopirati: osamu. Blagovaonski stol pod bijelim lukom s pogledom na more, rezbarena vrata koja se otvaraju na terasu, glavna kuća s kupolom uokvirena palmama, uz rečenice poput „Where Restorative Stays Begin in Seclusion“ i „Un santuario natural en la costa de México“."
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-restorative-stays-dining-arch-sea-view.webp",
                  "alt": "Cuixmalin oglas na Meti: blagovaonski stol pod bijelim lukom s pogledom na more, naslov Where Restorative Stays Begin in Seclusion i gumb Book your stay",
                  "width": 900,
                  "height": 1125
                },
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-restorative-stays-terrace-doorway.webp",
                  "alt": "Cuixmalin oglas na Meti: rezbarena vrata koja se otvaraju na terasu iznad mora, naslov Where Restorative Stays Begin in Seclusion i gumb Book your stay",
                  "width": 900,
                  "height": 1125
                },
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-private-reserve-pacific-coast.webp",
                  "alt": "Cuixmalin oglas na Meti: stol na terasi iznad džungle i obale, naslov A Private Reserve on Mexico's Pacific Coast i gumb Book your stay",
                  "width": 900,
                  "height": 1125
                },
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-spanish-santuario-natural-mexico.webp",
                  "alt": "Cuixmalin oglas na Meti na španjolskom: glavna kuća s kupolom uokvirena palmama, s morem u pozadini, naslov Un santuario natural en la costa de México i gumb Reserva tu estancia",
                  "width": 900,
                  "height": 1125
                }
              ],
              "caption": "Oglasi za kampanju Cuixmala: The Reserve Awaits, na engleskom i španjolskom."
            },
            {
              "type": "p",
              "text": "Creative Studio izradio ih je iz Cuixmalina vlastitog materijala. Tim mu je dao fotografije restorana, eksterijera i obale resorta, a kao kontekst i samu kampanju, te opisao što mu treba. Svaki zahtjev vratio je skup gotovih oglasa u pravom formatu, a za sljedeći krug bila je dovoljna jednostavna poruka poput „generiraj još 3 opcije s drugom slikom u kontekstu“, u formatu 4:5, 1:1, 1,91:1 ili 9:16."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-creative-studio-ai-luxury-resort-ads.webp",
                "alt": "Checkgrow Creative Studio za Cuixmalu: tri oglasa za luksuzni resort generirana umjetnom inteligencijom, A Private Reserve on Mexico's Pacific Coast i Where Restorative Stays Begin in Seclusion, izrađena iz fotografija Cuixmalina restorana i eksterijera, s kampanjom The Reserve Awaits kao kontekstom i mogućnostima odabira formata i oblika",
                "width": 2000,
                "height": 1076
              },
              "caption": "Oglasi za Cuixmalu generirani u Checkgrow Creative Studiju iz njezinih fotografija i konteksta kampanje."
            },
            {
              "type": "p",
              "text": "Na Meti su prvi oglasi dosegnuli 49.403 osobe i donijeli 2.039 klikova uz CTR od 3,45 %, a Google Ads donio je 4.228 klikova u rujnu. Svaki od tih klikova mogao se pratiti u Uvidima, uz sve ostale."
            }
          ]
        },
        {
          "label": "Što je Checkgrow otkrio",
          "title": "Rezervacija od 27.000 USD i rupa iza nje",
          "blocks": [
            {
              "type": "p",
              "text": "Kad je stigla prva rezervacija, Checkgrow se nije zaustavio na slavlju. Provjerio ju je svugdje gdje bi se trebala pojaviti. Google Ads zabilježio ju je s vrijednošću, a unos se u potpunosti podudarao s Cuixmalinim sustavom za rezervacije: boravak vrijedan 27.000 USD."
            },
            {
              "type": "p",
              "text": "Google Analytics također je zabilježio kupnju, ali ne i odakle je došla. Oznake kampanje bile su postavljene u Google Adsu, ali nikad nisu stigle do Analyticsa, pa rezervacija nije imala izvor. Da se gledao samo Analytics, prva rezervacija iz kampanje nikad ne bi bila pripisana Google Adsu."
            },
            {
              "type": "p",
              "text": "Upravo takvu rupu želite pronaći u prvim tjednima kampanje, dok je još mala, a ne mjesecima kasnije, kad o njoj ovise odluke o budžetu."
            }
          ]
        },
        {
          "label": "Rezultati",
          "title": "Više od 300.000 USD rezervacija, prihod veći za 369 %",
          "blocks": [
            {
              "type": "p",
              "text": "Lansiranje je donijelo rezultat koji je resortu najvažniji: stvarne, potvrđene rezervacije. Prva, iz plaćenog pretraživanja, vrijedila je 27.000 USD i stigla je u prvim tjednima kampanje. Do 22. studenoga Google Analytics zabilježio je od pokretanja 44 rezervacije vrijedne 307.650 USD, naspram 6 u jednakom broju dana prije, a prihod od rezervacija porastao je 369 %. Google je bio prvi kanal za 270.230 USD tog iznosa, a slijedili su izravni posjeti s 21.155 USD i Instagram s 12.002 USD."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "307.650 USD",
                  "label": "rezervacija zabilježenih u Google Analyticsu, od 15. rujna do 22. studenoga",
                  "big": true
                },
                {
                  "value": "369 %",
                  "label": "rast prihoda od rezervacija u odnosu na jednak broj dana prije"
                },
                {
                  "value": "44",
                  "label": "rezervacije, naspram 6 u jednakom broju dana prije"
                },
                {
                  "value": "27.000 USD",
                  "label": "prva rezervacija iz Google Adsa, usklađena s Cuixmalinim sustavom za rezervacije"
                }
              ]
            },
            {
              "type": "p",
              "text": "Uvidi su pokazali i odakle je interes već dolazio. U rujnu je organsko Google pretraživanje donijelo 6.623 ključna događaja iz 4.718 sesija, a stranica s cijenama zadržala je pažnju posjetitelja, uz angažman od 88,2 % u 1.271 sesiji. Sa svim kanalima u jednom prikazu Cuixmala sada vidi što koji od njih pridonosi i gdje praćenje još treba doraditi."
            }
          ]
        }
      ],
      "statement": {
        "text": "U prvih deset tjedana kampanja s Checkgrowom Cuixmala je premašila 300.000 USD rezervacija, uz prihod veći za 369 %. Njezina prva rezervacija iz Google Adsa, vrijedna 27.000 USD, pokazala je i gdje je praćenje zakazalo, a upravo to želite znati rano, prije nego što kampanja naraste.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Kako luksuzni hotel ili resort može uz Checkgrow početi s oglašavanjem na internetu?",
          "a": "Tako da lansiranje vodi iz jednog Checkgrow radnog prostora: u Centru znanja opiše objekt, goste i ponudu, u modulu Konkurenti istraži konkurentske hotele, u Kampanjama isplanira kampanje, a u Uvidima mjeri sve kanale zajedno. Cuixmala, luksuzni resort u Meksiku, tako je pokrenula svoje prve plaćene kampanje, za nekoliko tjedana zabilježila rezervaciju od 27.000 USD i u prvih deset tjedana premašila 300.000 USD rezervacija."
        },
        {
          "q": "Što bi hotel trebao unijeti u svoj mozak tvrtke?",
          "a": "Sve što treba dobrom brifu za kampanju: sobe, vile i doživljaje koje nudi, vrste gostiju i odakle dolaze, profile idealnog kupca i razloge zbog kojih ljudi rezerviraju. Cuixmalin Centar znanja sadržavao je 6 proizvoda, 4 kupovne persone, 3 profila idealnog kupca i 5 slučajeva upotrebe, a to je odredilo koga su oglasi dosegnuli i što su govorili."
        },
        {
          "q": "Kako Checkgrow prati oglase konkurentskih hotela?",
          "a": "Checkgrow Konkurenti uz pomoć istraživanja umjetnom inteligencijom prate hotele i resorte koje odaberete, uz mjesečno skeniranje njihovih aktivnih oglasa na Meti i LinkedInu te nadzornu ploču koja pokazuje gdje stojite na Instagramu, LinkedInu i u oglašavanju. Cuixmala je u jednom prikazu vidjela 166 aktivnih oglasa svojih 14 konkurentskih resorta, kao i to da je po publici na Instagramu 3. od njih 14."
        },
        {
          "q": "Kako mogu znati je li rezervacija doista došla iz Google Adsa?",
          "a": "Provjerite je u svakom sustavu koji bi je trebao zabilježiti: u Google Adsu, Google Analyticsu i sustavu za rezervacije. Checkgrow Uvidi prikazuju Google Analytics, Google Ads i Metu na jednom mjestu, pa se rezervacija može pratiti i usporediti. Cuixmalina rezervacija od 27.000 USD pojavila se u Google Adsu s vrijednošću i u potpunosti se podudarala s njezinim sustavom za rezervacije."
        },
        {
          "q": "Zašto bi Google Analytics prikazao rezervaciju bez izvora?",
          "a": "Najčešće zato što se podaci o kampanji iz oglasne platforme ne prenose u Analytics, pa posjet stiže bez oznaka kampanje. Rezervacija je zabilježena, ali nije pripisana oglasu koji ju je potaknuo. Uvidi su to za Cuixmalu otkrili u prvim tjednima, dok se još lako moglo popraviti."
        },
        {
          "q": "Može li luksuzni brend uz pomoć UI-ja izraditi oglase koji su u skladu s brendom?",
          "a": "Da, kad UI radi iz vlastitog materijala brenda. Checkgrow Creative Studio kao kontekst koristi vaše fotografije, brend i kampanju, pa oglasi izgledaju kao vaš objekt, a ne kao fotografije iz banke slika. Cuixmalini oglasi generirani su iz njezinih fotografija restorana, eksterijera i obale, a za nove varijacije bila je dovoljna jedna rečenica."
        },
        {
          "q": "Može li Checkgrow voditi kampanje na više jezika?",
          "a": "Da. Checkgrow kampanja može nositi iste kreative na više jezika za različita tržišta, uz jednu strategiju. Cuixmalina kampanja prikazivala se na engleskom za putnike iz Sjedinjenih Američkih Država i na španjolskom za meksičko tržište."
        }
      ],
      "footnote": "Podaci iz Cuixmalina Checkgrow radnog prostora. Prihod od rezervacija, rezervacije i prvi kanali podaci su o kupnjama iz Google Analyticsa za razdoblje od 15. rujna do 22. studenoga 2026., u usporedbi s jednakim brojem dana prije. Ostali podaci o kampanji i konkurenciji obuhvaćaju razdoblje od 15. rujna do 5. listopada 2026.; podaci o klikovima na web stranici i u Google Adsu odnose se na rujan. Vrijednost rezervacije od 27.000 USD potvrdila je Cuixmala. Broj pratitelja na društvenim mrežama posljednji je put očitan 27. travnja 2026."
    },
    {
      "slug": "boont-30x-cheaper-meta-purchases",
      "company": "Boont",
      "draft": false,
      "title": "Kako je hrvatski online osiguravatelj Boont kupnje putem Mete učinio 30x jeftinijima",
      "description": "Kako je Boont popravio ono što Meta vidi, izradio oglase u Checkgrow Creative Studiju i testirao novu kampanju: kupnje 30x jeftinije, a zatim 2x više konverzija.",
      "kicker": "Osiguranje, Hrvatska",
      "publishedAt": "2026-10-12",
      "heroStats": [
        {
          "value": "30x",
          "label": "niži trošak po kupnji u prvim danima nove kampanje: 70,85 € naspram 2.121,05 € u postojećoj Boontovoj kampanji"
        },
        {
          "value": "2x",
          "label": "više konverzija kad su obje kampanje promatrane u istim danima: 10 naspram 5, po 69,45 € naspram 144,41 €"
        }
      ],
      "features": [
        "Centar znanja",
        "Creative Studio",
        "Kalendar",
        "Kampanje",
        "Uvidi"
      ],
      "hero": {
        "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-meta-ad-car-insurance-drive-less-pay-less.webp",
        "alt": "Boontov oglas na Meti za online autoosiguranje iz Checkgrowove kampanje: „Voziš manje od 5.000 km? Saznaj koliko štediš“, sa sivim SUV-om i zelenim štitom",
        "width": 1600,
        "height": 900
      },
      "clientMark": "",
      "about": {
        "summary": "Zagrebački posrednik u osiguranju, osnovan 2022., koji prodaje digitalno osiguranje vozila s povratom novca za sigurne vozače.",
        "facts": [
          {
            "label": "Djelatnost",
            "value": "Osiguranje, digitalno osiguranje vozila"
          },
          {
            "label": "Lokacija",
            "value": "Zagreb, Hrvatska"
          },
          {
            "label": "Tržište",
            "value": "Vozači u Hrvatskoj"
          },
          {
            "label": "Razdoblje",
            "value": "Od rujna do listopada 2026."
          }
        ]
      },
      "lead": "Boont u Hrvatskoj prodaje osiguranje vozila putem interneta i nagrađuje sigurne vozače povratom novca. Njegov se tim već oglašavao na Meti, ali kampanja nije vidjela police koje je Boont prodavao. Checkgrow je najprije popravio ono što Meta vidi, a zatim uz Boontovu kampanju pokrenuo drugu. U prvim danima nova kampanja donosila je kupnje po 70,85 €, naspram 2.121,05 € u postojećoj: trošak po kupnji 30 puta niži.",
      "takeaways": [
        "Boontova web stranica zabilježila je 294 završena plaćanja u mjesec dana, dok Meta iz njegove kampanje nije prijavila nijedno. Checkgrow Uvidi otkrili su taj raskorak usporednim čitanjem Google Analyticsa i Mete.",
        "Checkgrow je povezao Google Analytics, Meta Ads i Google Ads s Uvidima i postavio Boontov mozak tvrtke u Centru znanja prije nego što je promijenio ijedan oglas.",
        "Boontovi novi oglasi generirani su u Checkgrow Creative Studiju, na hrvatskom i iz njegova brenda; svaka se verzija čuva, a jednim se klikom može zakazati objava ili izraditi još sličnih slika.",
        "Druga kampanja na Meti, s lookalike i remarketing publikama, vodila se usporedno s Boontovom. U prvim danima donosila je kupnje po 70,85 € naspram 2.121,05 €, 30 puta jeftinije.",
        "Njezin glavni oglas brzo je postao pobjednički oglas br. 1 na računu, s 50 % svih konverzija po 79,88 €, a jedan klik na Generiraj sličan pokreće sljedeći krug."
      ],
      "keywords": [
        "marketing za osiguranje",
        "praćenje Meta oglasa",
        "praćenje konverzija",
        "trošak po kupnji",
        "test Meta kampanje",
        "lookalike publike",
        "remarketing kampanje",
        "marketinška atribucija",
        "AI platforma za marketing",
        "online autoosiguranje Hrvatska",
        "Boont",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Izazov",
          "title": "Online osiguravatelj čiji oglasi nisu vidjeli njegovu prodaju",
          "blocks": [
            {
              "type": "p",
              "text": "Boont je posrednik u osiguranju iz Zagreba, osnovan 2022. Zajedno s Groupama osiguranjem prodaje osiguranje vozila koje vozači kupuju i kojim upravljaju u potpunosti online, s povratom novca za one koji voze bez štete."
            },
            {
              "type": "p",
              "text": "Boontov marketinški tim već je vodio vlastitu kampanju na Meti, aktivnu od lipnja 2024., koja je dosezala široke publike na Facebooku i Instagramu. Kad se Checkgrow uključio, prvi je brif bio jednostavno podržati tim u kampanjama koje su već bile u tijeku. Ispod toga krio se veći problem."
            },
            {
              "type": "p",
              "text": "Ljudi su kupovali police na web stranici, ali Meta te prodaje nije povezivala s kampanjom. Bez tog signala nitko nije mogao reći koji je oglas prodao policu, a koji je samo trošio novac, a Meta nije mogla naučiti kome treba prikazivati oglase."
            }
          ]
        },
        {
          "label": "Povezani podaci",
          "title": "Sve povezati prije nego što se išta promijeni",
          "blocks": [
            {
              "type": "p",
              "text": "Checkgrow je počeo povezivanjem, a ne mijenjanjem oglasa. Google Analytics, Meta Ads i Google Ads povezani su s Uvidima, pa su se plaćanja na web stranici i rezultati oglasa napokon mogli čitati jedni uz druge. Boontov profil tvrtke unesen je u Centar znanja, pa je svaka preporuka polazila od toga kako Boont zapravo prodaje."
            },
            {
              "type": "p",
              "text": "U prvom brifingu iz Uvida raskorak se nije mogao previdjeti. Web stranica zabilježila je 294 završena plaćanja u mjesec dana, a Meta iz Boontove kampanje nije prijavila nikakve rezultate. Zaključak brifinga bio je izravan:"
            },
            {
              "type": "callout",
              "text": "Dok se izvještavanje o konverzijama ne popravi, među kampanjama na Meti nema mjerljivog pobjednika ni gubitnika.",
              "cite": "Brifing iz Checkgrow Uvida"
            }
          ]
        },
        {
          "label": "Test kampanje",
          "title": "Druga kampanja, usporedno s prvom",
          "blocks": [
            {
              "type": "p",
              "text": "Umjesto da isključi Boontovu kampanju, Checkgrow je uz nju pokrenuo vlastitu, kako bi se obje mogle mjeriti pod jednakim uvjetima. Kampanja CheckGrow Conversion pokrenuta je na Meti s novim oglasima generiranima u Creative Studiju i dva skupa oglasa: jednim za ljude slične Boontovim kupcima, temeljenim na lookalike publici, i drugim za ljude koji su već posjetili stranicu, temeljenim na remarketingu."
            },
            {
              "type": "p",
              "text": "Glavni oglas obraćao se vrlo određenom vozaču: „VOZIŠ MANJE OD 5.000 KM?“, uz obećanje „Voziš bez štete, plaćaš manje“. U Pobjedničkim oglasima u Uvidima prvi je po broju konverzija na cijelom računu."
            }
          ]
        },
        {
          "label": "Creative Studio",
          "title": "Svaki oglas iz Boontova brenda, u nekoliko klikova",
          "blocks": [
            {
              "type": "p",
              "text": "Oglasi za novu kampanju nastali su u Creative Studiju. Tim jednostavnim riječima opiše što mu treba, a Checkgrow izrađuje slike, objave i oglase iz Boontova brenda: njegovih boja, stranica proizvoda i vlastitih fotografija, koje služe kao kontekst za svaki skup. Svaki zahtjev daje skup od pet, u formatu i veličini koje kanal traži."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-creative-studio-ai-car-insurance-ads-croatian.webp",
                "alt": "Checkgrow Creative Studio za Boont: skup hrvatskih oglasa za autoosiguranje generiranih umjetnom inteligencijom, s naslovom „Povrat novca svakih 12 tjedana“, izrađenih iz Boontova konteksta brenda, uključujući sliku sa stranice O nama, zaslone mobilne aplikacije i stranicu proizvoda na boont.hr",
                "width": 2000,
                "height": 1072
              },
              "caption": "Skup Boontovih oglasa generiranih u Checkgrow Creative Studiju, s kontekstom brenda koji je korišten prikazanim desno."
            },
            {
              "type": "p",
              "text": "Boontovi skupovi bili su napisani na hrvatskom i govorili su o njegovim stvarnim obećanjima: povratu novca svakih 12 tjedana za sigurne vozače, osiguranju kojim se upravlja u potpunosti online i nagradi za preporuku prijatelja. Neki su skupovi otišli i dalje, sa serijom duhovitih oglasa od kojih je 26 završilo među favoritima. Umjesto da brifira dizajnera i danima čeka krug prijedloga, tim je na skup mogao reagirati za nekoliko minuta i jednostavno reći što promijeniti u sljedećem."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-creative-studio-ad-versions-calendar-make-more.webp",
                "alt": "Jedan Boontov oglas u Checkgrow Creative Studiju, „Misliš da voziš bez greške? Boont Izazov kreće“, s verzijama i mogućnostima da se stavi u kalendar kao nacrt objave za društvene mreže, preuzme, posluži kao predložak za još sličnih ili promijeni opisom onoga što treba biti drukčije",
                "width": 2000,
                "height": 1245
              },
              "caption": "Jedan Boontov oglas u Creative Studiju, s verzijama i onim što tim s njim može napraviti dalje."
            },
            {
              "type": "p",
              "text": "Svaka slika čuva svoju povijest. Zatražite promjenu, poput novog naslova ili drukčijeg položaja logotipa, i Checkgrow izrađuje novu verziju, a da ne prebriše staru. Kad je slika gotova, jednim je klikom stavljate u Kalendar kao nacrt objave za društvene mreže koji čeka odobrenje, preuzimate u pravoj veličini ili je uz Napravi još ovakvih koristite kao polazište za sljedeći skup. Slanje slike izravno u aktivnu kampanju stiže uskoro."
            }
          ]
        },
        {
          "label": "Što je Checkgrow otkrio",
          "title": "Bolje praćenje i bolja kampanja",
          "blocks": [
            {
              "type": "p",
              "text": "Kad su obje kampanje bile aktivne, dnevni grafikon u Uvidima pokazao je točan trenutak u kojem je Meta počela vidjeti prodaju. Tri tjedna Meta nije zabilježila nijednu konverziju. Prva se pojavila dan nakon pokretanja kampanje CheckGrow Conversion, a od tada su ih bilježile obje kampanje."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-insights-meta-cost-vs-conversions-tracking.webp",
                "alt": "Grafikon u Checkgrow Uvidima s dnevnom potrošnjom na Meti i konverzijama za Boont: konverzije tri tjedna ostaju na nuli, prva se pojavljuje dan nakon pokretanja nove Checkgrow kampanje, a zatim konverzije nastavljaju rasti",
                "width": 1254,
                "height": 438
              },
              "caption": "Dnevna potrošnja na Meti i konverzije za Boont u Checkgrow Uvidima. Prva konverzija pojavljuje se dan nakon pokretanja nove kampanje."
            },
            {
              "type": "p",
              "text": "Praćenje je objasnilo dio razlike, ali ne i sve. Dvije kampanje bile su drukčije postavljene i ljudi su na njih drukčije reagirali. Nova kampanja ostvarila je CTR od 1,39 % naspram 0,56 %, uz 0,30 € po kliku naspram 0,95 €: uz sličan budžet, publike bliže kupnji i oglasi pisani za njih donijeli su tri puta više klikova, 2.322 naspram 761."
            }
          ]
        },
        {
          "label": "Rezultati",
          "title": "Isprva 30 puta jeftinije, usporedno dvostruko više konverzija",
          "blocks": [
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "30x",
                  "label": "niži trošak po kupnji u prvim danima nove kampanje: 70,85 € naspram 2.121,05 €",
                  "big": true
                },
                {
                  "value": "10 prema 5",
                  "label": "konverzija kad su obje kampanje promatrane u istim danima, uz potrošnju od 694,50 € naspram 722,04 €"
                },
                {
                  "value": "69,45 €",
                  "label": "trošak po konverziji nove kampanje u tim danima, naspram 144,41 €"
                }
              ]
            },
            {
              "type": "p",
              "text": "U prvim danima nova kampanja donijela je 3 kupnje uz potrošnju od 212,56 €, odnosno 70,85 € po kupnji. Postojeća Boontova kampanja u prethodnih je 30 dana zabilježila 1 kupnju uz 2.121,05 €: trošak po kupnji 30 puta viši."
            },
            {
              "type": "p",
              "text": "Boont je tu usporedbu pregledao s nama, a obje smo kampanje u Uvidima promatrali i u potpuno istim danima. Ondje, gdje je konverzija kupnja, lead ili registracija koju Meta pripisuje oglasu, nova je kampanja zabilježila 10 konverzija naspram 5, uz potrošnju od 694,50 € naspram 722,04 €. Svaka konverzija stajala je 69,45 € umjesto 144,41 €: prag koji svaka prodaja mora prijeći da bi isplatila svoje oglašavanje prepolovljen je."
            },
            {
              "type": "p",
              "text": "Najjasniji znak stigao je iz Pobjedničkih oglasa u Uvidima, koji rangiraju svaki oglas po konverzijama koje je donio i objašnjavaju ga u odnosu na ostale. U samo nekoliko dana glavni oglas nove kampanje, oglas s automobilom „Voziš bez štete, plaćaš manje“, zauzeo je 1. mjesto na cijelom računu: 9 konverzija po 79,88 €, 50 % svih konverzija, uz CTR od 1,37 %. Najbolji Boontov oglas iz postojeće kampanje bio je drugi, s 4 konverzije po 142,79 € i 22 % ukupnog broja."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-insights-winning-ads-meta-conversions.webp",
                "alt": "Pobjednički oglasi u Checkgrow Uvidima za Boont: oglas nove Checkgrow kampanje kao pobjednik br. 1 s 9 konverzija po 79,88 € po konverziji, 50 % konverzija i CTR-om od 1,37 %, ispred postojećeg Boontova oglasa na 2. mjestu s 4 konverzije po 142,79 € i 22 % konverzija, svaki s gumbima Otvori kreativu i Generiraj sličan",
                "width": 1852,
                "height": 902
              },
              "caption": "Oglas nove kampanje kao pobjednički oglas br. 1 na Boontovu računu, u Pobjedničkim oglasima u Checkgrow Uvidima."
            },
            {
              "type": "p",
              "text": "Vidjeti pobjednika tek je pola posla. Uz svaki pobjednički oglas nalazi se Generiraj sličan, koji oglas vraća u Creative Studio kao polazište za novi skup. Oglas koji najbolje konvertira postaje brif za sljedeći krug, u nekoliko klikova, pa kampanja nastavlja učiti umjesto da čeka sljedeći kreativni ciklus."
            },
            {
              "type": "p",
              "text": "Dvije iskrene napomene. Brojka 30x uspoređuje prve dane nove kampanje s mjesecom postojeće, razdobljem u kojem Meta još nije vidjela svu Boontovu prodaju. Osim toga, riječ je o prvih 11 dana rezultata, pa Meta još može dodati konverzije koje pripisuje s odgodom. Usporedno, nova je kampanja svejedno zabilježila dvostruko više konverzija uz manje od pola troška."
            }
          ]
        }
      ],
      "statement": {
        "text": "Boontovi rezultati proizašli su iz više od jednog popravka: praćenja koje vidi prodaju, drukčijeg postavljanja, novih kreativa i publika bližih kupnji. U prvim danima nova je kampanja donosila kupnje uz trideseti dio troška, a usporedno je zabilježila dvostruko više konverzija uz manje od pola troška po konverziji.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Zašto moji oglasi na Meti ne pokazuju prodaju koju bilježi moja web stranica?",
          "a": "Obično zato što signal konverzije s web stranice ne stiže do Mete, pa Meta ne može pripisati kupnje oglasima koji su ih potaknuli. Checkgrow Uvidi usporedno čitaju Google Analytics i Metu, pa raskorak postaje vidljiv: Boontova web stranica zabilježila je 294 završena plaćanja u mjesec dana, dok Meta iz njegove kampanje nije prijavila nijedno."
        },
        {
          "q": "Kako Checkgrow Uvidi pronalaze probleme s praćenjem?",
          "a": "Uvidi na jednom mjestu povezuju Google Analytics, Meta Ads i Google Ads i uspoređuju što svaki od njih bilježi, uz pisane brifinge i grafikone poput dnevne potrošnje naspram konverzija. Kad se brojke ne slažu, primjerice kad web stranica bilježi prodaju, a oglasni račun nema konverzija, Uvidi to označe prije nego što se odluke o budžetu donesu na temelju nepotpunih podataka."
        },
        {
          "q": "Kako testirati novu kampanju na Meti bez zaustavljanja one koja je u tijeku?",
          "a": "Pokrenite novu kampanju uz postojeću i čitajte obje u istim danima, s istom definicijom konverzije. Checkgrowovo Pametno izvješće o oglašavanju stavlja kampanje jednu uz drugu, s potrošnjom, konverzijama, troškom po konverziji, CTR-om i troškom po kliku. Boontov test pokazao je 10 konverzija naspram 5, uz upola manji trošak po konverziji."
        },
        {
          "q": "Kako osiguravajuće društvo može uz pomoć UI-ja izraditi oglasne kreative?",
          "a": "U Checkgrow Creative Studiju tim opiše što mu treba i dobiva oglase izrađene iz vlastitog brenda, stranica proizvoda i fotografija, na svojem jeziku i u veličinama koje svaki kanal traži. Svaka promjena stvara novu verziju, a gotova slika može se zakazati kao objava na društvenim mrežama ili poslužiti kao predložak za još sličnih. Boont je tako generirao svoje oglase za autoosiguranje na hrvatskom."
        },
        {
          "q": "Kako znati koji oglas najbolje konvertira i napraviti još sličnih?",
          "a": "Pobjednički oglasi u Checkgrow Uvidima rangiraju svaki oglas po konverzijama koje je donio, uz potrošnju, trošak po konverziji, CTR i udio u svim konverzijama. Jedan klik na Generiraj sličan vraća pobjednika u Creative Studio kao početak sljedećeg skupa. Boontov novi oglas zauzeo je 1. mjesto s 50 % svih konverzija."
        },
        {
          "q": "Što su lookalike i remarketing publike i kada pomažu?",
          "a": "Lookalike publika pronalazi nove ljude koji nalikuju vašim postojećim kupcima, a remarketing publika doseže ljude koji su već posjetili vašu web stranicu. Obje su obično bliže kupnji od širokih publika. Checkgrowova kampanja za Boont koristila je po jedan skup oglasa za svaku i ostvarila CTR od 1,39 % naspram 0,56 % uz široko ciljanje."
        },
        {
          "q": "Kako pošteno usporediti dvije oglasne kampanje?",
          "a": "Usporedite ih u istim danima, s istom definicijom konverzije i istim praćenjem, i gledajte trošak po konverziji, a ne samo obujam. Rane rezultate i konverzije pripisane s odgodom treba čitati oprezno. Boontov slučaj pokazuje oba pogleda: razliku od 30x u prvim danima i dvostruko više konverzija uz manje od pola troška po konverziji kad se promatra isto razdoblje."
        },
        {
          "q": "Može li Checkgrow pomoći osiguravajućim društvima i tvrtkama za financijske usluge da prodaju online?",
          "a": "Da. Tvrtke koje online prodaju police ili financijske proizvode ovise o točnom praćenju konverzija i učinkovitom plaćenom pribavljanju kupaca. Checkgrow povezuje njihovu analitiku web stranice i oglasne račune, pronalazi gdje se prodaja ne pripisuje te pomaže izgraditi i mjeriti kampanje usmjerene na ljude bliže kupnji, kao što je učinio za Boontovo digitalno osiguranje vozila."
        }
      ],
      "footnote": "Podaci iz Boontova Checkgrow radnog prostora (Uvidi, Meta) za razdoblje od 12. rujna do 12. listopada 2026. Podaci o potrošnji i troškovima objavljeni su uz Boontovo odobrenje."
    },
    {
      "slug": "barner-croatia-launch-purchases-up-160",
      "company": "Barner",
      "draft": false,
      "title": "Kako se Barner uz marketing temeljen na UI-ju lansirao u Hrvatskoj: 160,6 % više kupnji u mjesec dana",
      "description": "Kako je Barner uz Checkgrow lansirao svoje naočale za rad za ekranom u Hrvatskoj: analiza konkurencije, 423 oglasne kreative izrađene umjetnom inteligencijom i jedan povezan lijevak. Kupnje veće za 160,6 % u mjesec dana.",
      "kicker": "Naočale, Hrvatska",
      "publishedAt": "2026-10-14",
      "heroStats": [
        {
          "value": "357",
          "label": "kupnji u mjesec dana, 160,6 % više nego u prethodnom razdoblju"
        },
        {
          "value": "+119 %",
          "label": "novih posjetitelja: 10.290 prvih posjeta naspram 4.700 u prethodnom razdoblju"
        }
      ],
      "features": [
        "Centar znanja",
        "Društvene mreže",
        "Konkurenti",
        "Kampanje",
        "Creative Studio",
        "Uvidi",
        "UI asistent"
      ],
      "hero": {
        "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-screen-glasses-tortoiseshell.webp",
        "alt": "Muškarac namješta okrugle Barnerove naočale za rad za ekranom s okvirom uzorka kornjačevine",
        "width": 1080,
        "height": 680
      },
      "clientMark": "BARNER",
      "about": {
        "summary": "Brend naočala za rad za ekranom, sada prisutan i u Hrvatskoj, s vlastitim webshopom.",
        "facts": [
          {
            "label": "Djelatnost",
            "value": "Naočale, e-trgovina"
          },
          {
            "label": "Lokacija",
            "value": "Hrvatska"
          },
          {
            "label": "Tržište",
            "value": "Hrvatski potrošači"
          },
          {
            "label": "Razdoblje",
            "value": "Od 2. rujna do 2. listopada 2026."
          }
        ]
      },
      "lead": "Barner izrađuje naočale za ljude koji dane provode pred ekranima. Kad je 2026. odlučio ući na hrvatsko tržište, imao je novi webshop, jasan proizvod i nimalo lokalne publike. Mjesec dana nakon što je lansiranje vodio u Checkgrowu, webshop je zabilježio 357 kupnji, 160,6 % više nego mjesec prije, a broj novih posjetitelja više se nego udvostručio. Evo kako je tim to postigao, značajku po značajku.",
      "takeaways": [
        "Barner je izgradio svoj mozak tvrtke u Checkgrowovu Centru znanja i povezao Google Analytics, Metu, Google Ads i Instagram, pa su sve kampanje, kreative i odgovori umjetne inteligencije polazili od istih podataka.",
        "Modul Konkurenti prikazao je oglase i društvene mreže svih konkurenata na jednom mjestu: 20 praćenih brendova, od kojih se 15 oglašavalo, s oko 1.000 aktivnih oglasa.",
        "Creative Studio generirao je 423 oglasne kreative na hrvatskom, a 395 ih je otišlo izravno u Barnerove kampanje na Meti i Google Adsu.",
        "Uvidi su spojili Metu, Google Ads i Google Analytics u jedan lijevak, a UI asistent odgovarao je na pitanja o uspješnosti za otprilike pola minute.",
        "U mjesecu do 2. listopada 2026. broj kupnji porastao je 160,6 %, na 357, a broj novih posjetitelja 119 %, na 10.290."
      ],
      "keywords": [
        "AI platforma za marketing",
        "lansiranje na novo tržište",
        "rast e-trgovine",
        "analiza oglasa konkurencije",
        "AI oglasne kreative",
        "Meta oglasi",
        "Google Ads",
        "marketinška atribucija",
        "AI asistent za marketing",
        "Hrvatska",
        "naočale za ekran",
        "Barner",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Izazov",
          "title": "Lansiranje naočala za rad za ekranom na tržištu koje ih već ima napretek",
          "blocks": [
            {
              "type": "p",
              "text": "Barner je u Hrvatsku stigao bez ikakve povijesti. Nitko još nije tražio to ime, a tržište naočala već je bilo prepuno modnih brendova, proizvođača sunčanih naočala i lokalnih optičara, od kojih su se mnogi oglašavali svaki dan."
            },
            {
              "type": "p",
              "text": "Proizvod je bio spreman. Ono što tim još nije poznavao bilo je tržište: tko još prodaje, što govori i koji će kanali dovesti prve kupce u webshop za koji nitko nije čuo. I kao većina timova za lansiranje, imali su više posla nego ljudi, raspoređenog na više alata nego što je itko želio otvarati."
            }
          ]
        },
        {
          "label": "Mozak tvrtke",
          "title": "Najprije naučiti Checkgrow sve o Barneru",
          "blocks": [
            {
              "type": "p",
              "text": "Lansiranje je počelo u Centru znanja, Checkgrowovu mozgu tvrtke. Barnerovi proizvodi, publike, glas brenda i ponuda uneseni su jednom, detaljno. Od tog trenutka sve što je Checkgrow izradio, od plana kampanje i oglasnih tekstova do odgovora UI asistenta, polazilo je od Barnerovih činjenica, a ne od prazne stranice."
            },
            {
              "type": "p",
              "text": "Zatim su na red došli računi. Barner je povezao Google Analytics, Metu i Google Ads, a svoj profil na Instagramu povezao je u Društvenim mrežama. Svako povezivanje traje nekoliko klikova, a zajedno su promijenila ono što mozak tvrtke može: više nije samo opisivao poslovanje, nego je vidio Barnerov promet, oglase i prodaju u trenutku kad su se događali."
            }
          ]
        },
        {
          "label": "Analiza konkurencije",
          "title": "Oglasi svih konkurenata na vidiku prije prvog potrošenog eura",
          "blocks": [
            {
              "type": "p",
              "text": "S mozgom tvrtke na mjestu tim se okrenuo tržištu. U modulu Konkurenti Checkgrowovo istraživanje umjetnom inteligencijom mapiralo je 20 brendova i optičara koji prodaju u Barnerovu segmentu i nastavilo ih pratiti. Već prvi prikaz otvorio je oči: 15 ih se oglašavalo, s ukupno oko 1.000 aktivnih oglasa. D.Franklin i Hawkers prikazivali su po 100 aktivnih oglasa na Meti, Meller 99, a Kaleos 87, dok je MÓ trud usmjerio na LinkedIn."
            },
            {
              "type": "figure",
              "variant": "narrow",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-competitors-ai-research.webp",
                "alt": "Checkgrow Konkurenti, prikaz Tko se oglašava: 20 praćenih konkurenata, 15 se oglašava i oko 1.000 aktivnih oglasa, s brojem oglasa na LinkedInu i Meti za COTTET, D.Franklin, General Optica, Hawkers, KALEOS, Meller, Miller & Marc i MÓ",
                "width": 916,
                "height": 1160
              },
              "caption": "Tko se oglašava na Barnerovu tržištu, u modulu Konkurenti u Checkgrowu, 2. listopada 2026."
            },
            {
              "type": "p",
              "text": "Barner je prvi put mogao vidjeti sve oglase svojih konkurenata na jednom mjestu, uz njihove društvene mreže: pratitelje, rast i objave koje su se istaknule. Prikaz se stalno osvježavao. Kad je Optika Anda krajem rujna s 13 aktivnih oglasa na Meti skočila na 31, a General Optica u jednom danu dodala 7, tim je to vidio isti tjedan, a ne mjesecima kasnije u prezentaciji. Prikaz je pokazao i gdje se Barner već isticao: na LinkedInu je bio 4. od 10 praćenih brendova, 25,3 % iznad medijana."
            }
          ]
        },
        {
          "label": "Kreative u velikom broju",
          "title": "Više od 400 oglasnih kreativa izrađenih umjetnom inteligencijom, na hrvatskom i izravno u kampanjama",
          "blocks": [
            {
              "type": "p",
              "text": "Poznavanje tržišta olakšalo je pisanje brifa. U Kampanjama je Checkgrow isplanirao lansiranje: kampanja Barner Launch - Aug 2026 pokrenuta je na Instagramu i Google Adsu 27. srpnja 2026., a od 8. rujna na Meti joj se pridružila i kampanja s influencerima."
            },
            {
              "type": "p",
              "text": "Zatim je Creative Studio napravio ono što mali tim nikad ne bi mogao ručno. Radeći iz brenda, proizvoda i publika u mozgu tvrtke, generirao je za Barner 423 oglasne kreative, napisane na hrvatskom i prilagođene veličini svakog plasmana. Rečenice poput „Predugo si pred ekranom? Zaštiti svoj vid“ obraćale su se izravno ljudima za koje Barner izrađuje naočale, a jednostavna ponuda od 30 % uz kod ALL30 dala im je razlog da ih isprobaju."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-creative-studio-ai-meta-ad-creatives-croatian.webp",
                "alt": "Checkgrow Creative Studio unutar Barnerove kampanje: odobrene oglasne kreative za Metu na hrvatskom, generirane umjetnom inteligencijom, za Barnerove naočale za rad za ekranom, svaka s ponudom od 30 % popusta uz kod ALL30, gumbom Buy Now i naslovom",
                "width": 2000,
                "height": 1073
              },
              "caption": "Odobrene kreative za Metu na hrvatskom, generirane u Creative Studiju unutar Barnerove kampanje."
            },
            {
              "type": "p",
              "text": "Njih 395 odobreno je i poslano u kampanje s istog zaslona, bez izvoza, ponovnog prijenosa ili ponovne izrade oglasa u drugom alatu. Budući da je svaka kreativa ostala povezana sa svojim rezultatima, izvještavanje je oblikovalo sljedeći krug: optimizacije umjetne inteligencije pokazale su koji oglasi konvertiraju, a upravo je od njih tim radio još. Izradi, pokreni, uči, poboljšaj, sve u jednom krugu."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "423",
                  "label": "oglasne kreative koje je umjetna inteligencija izradila za Barner u Creative Studiju"
                },
                {
                  "value": "395",
                  "label": "odobrenih i poslanih izravno u Barnerove kampanje na Meti i Google Adsu"
                }
              ]
            }
          ]
        },
        {
          "label": "Praćenje i KPI-jevi",
          "title": "Jedan lijevak, od prvog prikazivanja do kupnje",
          "blocks": [
            {
              "type": "p",
              "text": "Prije Checkgrowa pitanje „djeluje li ovo?“ značilo je otvoriti tri platforme i usklađivati brojke koje se nikad nisu sasvim podudarale. U Uvidima su Meta, Google Ads i Google Analytics u jednom lijevku, pa se cijelo putovanje kupca čita od vrha do dna."
            },
            {
              "type": "p",
              "text": "Na vrhu, oglasi na Meti ostvarili su 3,8 milijuna prikazivanja i 33.600 klikova, a Google Ads 605.700 prikazivanja i 7.727 klikova. U sredini su kupci 86.765 puta pregledali popise proizvoda, a pojedinačne proizvode otvorili 25.039 puta. Na dnu su bile kupnje, a jedan klik na njih pokazao je odakle su došle."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-insights-conversion-funnel-attribution.webp",
                "alt": "Barnerov lijevak konverzije u Checkgrow Uvidima: prikazivanja i klikovi s Mete i Google Adsa na vrhu lijevka, pregledi proizvoda u sredini, kupnje na dnu te izvori kupnji po sesiji: kataloška prodaja na plaćenom Instagramu 39,5 %, izravno 13,2 %, Performance Max 11,1 %",
                "width": 1596,
                "height": 1150
              },
              "caption": "Barnerov lijevak i izvori kupnji u Checkgrow Uvidima."
            },
            {
              "type": "p",
              "text": "Taj klik razriješio je pitanje oko kojeg se spori svaki tim za lansiranje. Po sesiji, kampanja kataloške prodaje na plaćenom Instagramu donijela je najviše kupnji, 39,5 %, ispred izravnih posjeta s 13,2 % i Googleove kampanje Performance Max s 11,1 %. Ukupno je 151 kupnja došla iz kampanje, a 92 bez nje. Uvidi čak objašnjavaju zašto dvije različite brojke mogu obje biti točne: atribucija po sesiji pokazuje koji je posjet konvertirao, a atribucija po prvom korisniku koji je kanal prvi doveo kupca."
            }
          ]
        },
        {
          "label": "UI asistent",
          "title": "Pitati podatke umjesto kopati po njima",
          "blocks": [
            {
              "type": "p",
              "text": "Kad je sve bilo povezano, tim je prestao izrađivati izvješća da bi dobio odgovore. Jednostavno je pitao. Početkom listopada netko je UI asistentu postavio jednostavno pitanje: koji oglasi najbolje konvertiraju na Meti?"
            },
            {
              "type": "p",
              "text": "Otprilike pola minute kasnije stigao je odgovor, s tablicom. U 30 dana od 7. rujna do 6. listopada Brad Offer 34,30 bio je najjači oglas na Meti: 13 konverzija uz 736,11 €, najniži trošak po konverziji među oglasima sa stvarnim obujmom, 56,62 €, i najviše prihoda, 679,07 €. Tortoise Offer 34,30 donio je najviše konverzija, 16, ali po 68,76 €."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-ai-assistant-best-converting-meta-ads.webp",
                "alt": "Checkgrow UI asistent odgovara na pitanje koji oglasi najbolje konvertiraju na Meti: tablica Barnerovih najboljih oglasa na Meti po konverzijama, potrošnji, trošku po konverziji, CTR-u i prihodu, predvođena oglasom Brad Offer 34,30",
                "width": 1380,
                "height": 1012
              },
              "caption": "UI asistent odgovara na pitanje o uspješnosti iz Barnerovih povezanih podataka s Mete, listopad 2026."
            },
            {
              "type": "p",
              "text": "Bez izvoza, bez tablica i bez čekanja na tjedno izvješće. Isti razgovor može uključiti konkurente, kreative ili lijevak, jer UI asistent odgovara iz Barnerova mozga tvrtke i povezanih računa, a ne s otvorenog interneta. Pregled uspješnosti tako postaje razgovor."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "56,62 €",
                  "label": "najniži trošak po konverziji uz stvaran obujam: Brad Offer 34,30, od 7. rujna do 6. listopada 2026."
                },
                {
                  "value": "679,07 €",
                  "label": "prihod od oglasa Brad Offer 34,30 u istih 30 dana, najviše od svih oglasa na Meti"
                },
                {
                  "value": "16",
                  "label": "konverzija od oglasa Tortoise Offer 34,30, najviše po obujmu"
                }
              ]
            }
          ]
        },
        {
          "label": "Što je Checkgrow otkrio",
          "title": "Instagram je doveo publiku, a webshop ju je konvertirao",
          "blocks": [
            {
              "type": "p",
              "text": "Kad su Barnerovi računi na Instagramu i Meti bili povezani, slika kanala postala je jasna u nekoliko dana, a sesije po kanalima bile su u Uvidima udaljene samo jedan klik. Instagram je bio pokretač lansiranja: 9.545 sesija, od toga 6.966 iz plaćenih oglasa, ispred Googlea s 4.143 i izravnih posjeta s 3.444. Samo je plaćeni Instagram doveo 32.198 korisnika, a plaćeno Google pretraživanje 16.186."
            },
            {
              "type": "p",
              "text": "Pretraživanje je tiho odradilo svoj dio. Kad su ljudi u Hrvatskoj potražili novo ime, čekao ih je Googleov oglas „Barner je stigao u Hrvatsku“, koji je ostvario 13 konverzija uz CTR od 11,82 %."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "9.545",
                  "label": "sesija s Instagrama, od toga 6.966 iz plaćenih oglasa"
                },
                {
                  "value": "32.198",
                  "label": "korisnika koje je doveo plaćeni Instagram, ispred plaćenog Google pretraživanja sa 16.186"
                },
                {
                  "value": "11,82 %",
                  "label": "CTR oglasa za pretraživanje brenda, uz 13 konverzija"
                }
              ]
            }
          ]
        },
        {
          "label": "Rezultati",
          "title": "Kupnje veće za 160,6 %, novi posjetitelji za 119 %",
          "blocks": [
            {
              "type": "p",
              "text": "Mjesec dana nakon lansiranja brojke su potvrdile ono što je tim iz dana u dan gledao kako raste. Između 2. rujna i 2. listopada 2026. Barnerov webshop zabilježio je 357 kupnji, naspram 137 mjesec prije, što je rast od 160,6 %. Broj novih posjetitelja više se nego udvostručio, s 4.700 na 10.290, uz rast od 119 %."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "357",
                  "label": "kupnji, 160,6 % više nego u prethodnom razdoblju"
                },
                {
                  "value": "+119 %",
                  "label": "novih posjetitelja: 10.290 prvih posjeta naspram 4.700"
                },
                {
                  "value": "69.190",
                  "label": "prikaza stranica, uz 86.765 pregleda popisa proizvoda"
                }
              ]
            },
            {
              "type": "p",
              "text": "Najprometniji dan bio je 29. rujna, s 14.809 događaja na stranici, a petak je postao najjači dan u tjednu. Sama kampanja lansiranja zabilježila je 316 kupnji do 2. listopada. Pametno izvještavanje sve to automatski sažima, pa tim mjesec pročita za minutu umjesto da slaže izvješće."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-smart-reporting-new-visitors-119.webp",
                "alt": "Checkgrow Pametno izvještavanje za Barner: plaćeni Instagram kao glavni izvor prometa, novi posjetitelji porasli za 119 % s 10.290 prvih posjeta naspram 4.700, vrhunac aktivnosti 29. rujna s 14.809 događaja, glavni događaji i sesije po kanalima, predvođene Instagramom s 9.545",
                "width": 1796,
                "height": 1084
              },
              "caption": "Novi posjetitelji porasli za 119 % i sesije po kanalima, u Checkgrow Pametnom izvještavanju."
            }
          ]
        }
      ],
      "statement": {
        "text": "Barner je ušao u Hrvatsku protiv 20 konkurenata i oko 1.000 aktivnih oglasa, s novim webshopom i bez lokalnog imena. Checkgrow je timu dao jedno mjesto za upoznavanje tržišta, izradu kreativa, vođenje kampanja i čitanje rezultata, a mjesec dana kasnije webshop je bilježio 357 kupnji naspram 137 prije.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Kako se brend iz e-trgovine može uz Checkgrow lansirati u novoj zemlji?",
          "a": "Tako da cijelo lansiranje vodi iz jednog Checkgrow radnog prostora. Barner je postavio mozak tvrtke u Centru znanja, povezao Google Analytics, Metu, Google Ads i Instagram, istražio oglase svih konkurenata u modulu Konkurenti, generirao oglasne kreative u Creative Studiju i pratio rezultate u Uvidima. U prvom mjesecu lansiranja u Hrvatskoj broj kupnji porastao je 160,6 %, a broj novih posjetitelja 119 %."
        },
        {
          "q": "Što je mozak tvrtke i zašto je važan za marketing uz UI?",
          "a": "Mozak tvrtke strukturirani je zapis svega što vaše poslovanje čini posebnim: proizvoda, publika, glasa brenda, ponuda i ciljeva. U Checkgrowu se nalazi u Centru znanja i hrani svaku UI značajku, pa se planovi kampanja, oglasni tekstovi i odgovori UI asistenta temelje na vašim činjenicama, a ne na općenitim nagađanjima. Povezivanje računa poput Google Analyticsa, Mete i Google Adsa tom kontekstu dodaje podatke o uspješnosti uživo."
        },
        {
          "q": "Koje račune i alate Checkgrow može povezati?",
          "a": "Checkgrow se integrira s Metom (oglasi na Facebooku i Instagramu), Google Adsom, Google Analyticsom, LinkedInom, Instagramom i Notionom, kao i s automatiziranim tijekovima rada. Nakon povezivanja njihovi podaci ulaze u jedan radni prostor: Uvidi zajedno čitaju promet, oglase i konverzije, a UI asistent može odgovarati na pitanja o svima njima."
        },
        {
          "q": "Kako Checkgrow prati oglase i društvene mreže konkurenata?",
          "a": "U modulu Konkurenti Checkgrowovo istraživanje umjetnom inteligencijom prati brendove koje odaberete i prikazuje njihove aktivne oglase na Meti i LinkedInu, pratitelje i rast na društvenim mrežama te objave koje se ističu, uz teme, ključne riječi i vijesti. Barner je tako pratio 20 konkurenata, u jednom prikazu vidio oko 1.000 aktivnih oglasa i još istog tjedna uočavao promjene, poput konkurenta koji je više nego udvostručio broj aktivnih oglasa."
        },
        {
          "q": "Kako mali marketinški tim može uz pomoć UI-ja izraditi stotine oglasnih kreativa?",
          "a": "S Creative Studijem, koji generira oglasne kreative iz brenda, proizvoda i publika u vašem mozgu tvrtke, na jezicima i u formatima koje svaki kanal traži. Vaš ih tim pregleda i odobri, a zatim ih šalje izravno u kampanju, bez ponovne izrade oglasa u drugom alatu. Barner je generirao 423 kreative na hrvatskom i 395 poslao u svoje kampanje na Meti i Google Adsu, a zatim je uz izvještavanje umjetne inteligencije radio još oglasa poput onih koji su konvertirali."
        },
        {
          "q": "Kako vidjeti koji oglasi i kanali doista donose kupnje?",
          "a": "Checkgrow Uvidi spajaju Metu, Google Ads i Google Analytics u jedan lijevak, od prikazivanja i klikova na vrhu do kupnji na dnu, i pokazuju odakle je došla svaka konverzija. Razdvajaju atribuciju po sesiji, odnosno posjet u kojem se kupnja dogodila, od atribucije po prvom korisniku, odnosno kanala koji je prvi doveo kupca, pa se obje brojke mogu ispravno čitati."
        },
        {
          "q": "Što mogu pitati Checkgrowova UI asistenta?",
          "a": "Bilo što o svojoj tvrtki i njezinoj uspješnosti: koji oglasi najbolje konvertiraju, kako se ovaj mjesec uspoređuje s prošlim, što je konkurent lansirao ovaj tjedan ili koje kreative izraditi sljedeće. UI asistent odgovara iz vašeg mozga tvrtke i povezanih računa, a ne s otvorenog interneta. Kad je Barner pitao koji oglasi najbolje konvertiraju na Meti, za otprilike 33 sekunde dobio je tablicu svojih najboljih oglasa s potrošnjom, konverzijama, troškom po konverziji, CTR-om i prihodom."
        },
        {
          "q": "Koliko brzo tvrtka može vidjeti rezultate uz Checkgrow?",
          "a": "Ovisi o tržištu, budžetu i ponudi, a nijedna platforma ne može obećati brojku. Najprije dolaze postavljanje mozga tvrtke i povezivanje računa, a odmah zatim mogu uslijediti analiza konkurencije i kreative. U Barnerovu slučaju već je prvi puni mjesec lansiranja u Hrvatskoj pokazao 160,6 % više kupnji i 119 % više novih posjetitelja nego u prethodnom razdoblju."
        }
      ],
      "footnote": "Podaci iz Barnerova Checkgrow radnog prostora, prikupljeni 2. listopada 2026. Odgovor UI asistenta obuhvaća razdoblje od 7. rujna do 6. listopada 2026."
    },
    {
      "slug": "wespa-2028-leads-in-a-month",
      "company": "WESPA",
      "draft": false,
      "title": "Kako je WESPA, zagrebački coworking i ugostiteljski prostor, uz marketing temeljen na UI-ju prikupila 2.028 leadova",
      "description": "Kako je WESPA, zagrebački coworking i ugostiteljski prostor, koristila Checkgrow za analizu konkurencije, audit web stranice, UI sadržaj i zadatke: 2.028 leadova i 6x više razgovora na WhatsAppu.",
      "kicker": "Coworking i ugostiteljstvo, Hrvatska",
      "publishedAt": "2026-10-14",
      "heroStats": [
        {
          "value": "2.028",
          "label": "leadova prikupljenih u Checkgrowu kroz sedam kampanja"
        },
        {
          "value": "+496 %",
          "label": "razgovora na WhatsAppu u mjesec dana, s 99 na 590"
        }
      ],
      "features": [
        "Centar znanja",
        "Konkurenti",
        "Društvene mreže",
        "Web stranica",
        "Kampanje",
        "Sadržaj",
        "Leadovi",
        "Zadaci",
        "Uvidi"
      ],
      "hero": {
        "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-hospitality-zagreb-live-music-event.webp",
        "alt": "WESPA Hospitality u Zagrebu: DJ i saksofonist nastupaju pod plavim svjetlom na WESPA-inu događanju, uz logotip WESPA Hospitality",
        "width": 1800,
        "height": 1200
      },
      "clientMark": "",
      "about": {
        "summary": "Zagrebački operater coworking prostora, uredskih prostora i prostora za događanja, s dvoranama za sastanke, ugostiteljskim programom događanja i zajednicom koja raste.",
        "facts": [
          {
            "label": "Djelatnost",
            "value": "Coworking, uredski prostori i ugostiteljstvo"
          },
          {
            "label": "Lokacija",
            "value": "Zagreb, Hrvatska"
          },
          {
            "label": "Tržište",
            "value": "Tvrtke i profesionalci u Zagrebu"
          },
          {
            "label": "Razdoblje",
            "value": "Od 2. rujna do 2. listopada 2026."
          }
        ]
      },
      "lead": "WESPA u Zagrebu vodi coworking prostore, privatne urede, dvorane za sastanke i prostore za događanja, uz program događanja i zajednicu koja raste. Imala je prostore i ljude. Željela je stalan priljev novih ljudi koji se za njih raspituju: za razgled, radni stol, dvoranu za radionicu ili prostor za zabavu. Otkad joj marketing radi na Checkgrowu, WESPA je na jednom mjestu prikupila 2.028 leadova, a broj razgovora na WhatsAppu u mjesec dana porastao joj je šest puta.",
      "takeaways": [
        "WESPA je postavila svoj mozak tvrtke u Checkgrowovu Centru znanja i povezala Google Analytics, Metu, Google Ads i Instagram, pa je svaka kampanja polazila od istih činjenica i podataka.",
        "Moduli Konkurenti i Društvene mreže na jednom su mjestu pratili društvene mreže, rast i aktivne oglase devet coworking konkurenata i pokazali da je WESPA-in Instagram 2. od 8 lokalnih profila.",
        "Modul Web stranica proveo je audit stranice wespa.hr za konverziju, SEO i vidljivost u alatima umjetne inteligencije, a modul Sadržaj izdvojio je tržišne trendove koji se jednim klikom pretvaraju u objave i članke.",
        "Modul Zadaci sve je to pretvorio u popis zadataka s prioritetima, koje preporučuje umjetna inteligencija, a pet kampanja, po jedna za svaku ponudu, dovodilo je svaki lead u modul Leadovi: 2.028 iz sedam kampanja.",
        "Kroz sve kanale 26,8 % angažiranih posjetitelja konvertiralo je na dnu lijevka, broj razgovora na WhatsAppu porastao je 496 %, a broj novih posjetitelja 136 %."
      ],
      "keywords": [
        "marketing za coworking",
        "marketing u ugostiteljstvu",
        "marketing prostora za događanja",
        "generiranje leadova",
        "coworking Zagreb",
        "audit konverzije web stranice",
        "SEO i GEO",
        "vidljivost u AI tražilicama",
        "trendovi za sadržaj",
        "AI marketinški zadaci",
        "marketinški lijevak",
        "WhatsApp leadovi",
        "analiza konkurencije",
        "WESPA",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Izazov",
          "title": "Mnogo prostora za prodaju i devet konkurenata koji prodaju isto",
          "blocks": [
            {
              "type": "p",
              "text": "Coworking je tržište na kojem svi obećavaju iste tri stvari: fleksibilnost, zajednicu i dobru kavu. WESPA nudi više od radnog stola: u njezinim se prostorima održavaju fotografska snimanja, radionice, koncerti i korporativne zabave. No u Zagrebu se s devet drugih operatera natjecala za iste freelancere, startupe i tvrtke, a neki od njih na oglase su trošili mnogo."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-event-space-zagreb-catering-bar.webp",
                "alt": "WESPA-in prostor za događanja u Zagrebu pripremljen za korporativni događaj: dugi catering stol s kanapeima pod modernim lusterom, osvijetljeni ružičasti bar i plesni podij s disko svjetlima",
                "width": 1800,
                "height": 1201
              },
              "caption": "WESPA-in prostor za događanja u Zagrebu, pripremljen za proslavu jedne tvrtke."
            },
            {
              "type": "p",
              "text": "Zajednica je već bila jedna od WESPA-inih snaga, a to je pokazivala i publika na Instagramu. No pratitelji nisu leadovi. Pravo pitanje bilo je kako tu pažnju pretvoriti u razgovore s ljudima spremnima rezervirati razgled, dvoranu za sastanke, radni stol ili prostor za događanje te kako znati koja ih je poruka dovela."
            }
          ]
        },
        {
          "label": "Mozak tvrtke",
          "title": "Polazište: sve što WESPA-u čini drukčijom",
          "blocks": [
            {
              "type": "p",
              "text": "Posao je počeo u Centru znanja, Checkgrowovu mozgu tvrtke. WESPA-ini prostori, članstva, dvorane za sastanke, događanja i program zajednice detaljno su opisani, zajedno s publikom kojoj je svaki od njih namijenjen. Mozak je sada potpun 79 %, dovoljno da svaka kampanja i svaki tekst polaze od WESPA-ine stvarne ponude, a ne od općenite coworking priče."
            },
            {
              "type": "p",
              "text": "WESPA je zatim povezala svoje račune: Google Analytics, Metu, Google Ads i svoj Instagram, @wespa.hr. U Grafu znanja sve se to spaja oko same WESPA-e: s jedne strane znanje o tvrtki, s brendom, proizvodima, kupovnim personama, profilima idealnog kupca, slučajevima upotrebe, SEO ključnim riječima i strategijom konverzije, a s druge web stranica, kampanje, leadovi, praćeni konkurenti, prodaja i integracije. Svaka UI značajka u Checkgrowu čita iz tog grafa i zato su kampanje, sadržaj i preporuke koji su uslijedili zvučali kao WESPA."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-knowledge-center-company-brain-knowledge-graph.webp",
                "alt": "Checkgrow Centar znanja za WESPA Spaces na 79 % i razini znanja Majstor: Graf znanja koji WESPA-u povezuje sa znanjem o tvrtki (brend, proizvodi, kupovne persone, profili idealnog kupca, slučajevi upotrebe, SEO ključne riječi, strategija konverzije) te s web stranicom, kampanjama, leadovima, praćenim tvrtkama, konkurentima, prodajom, integracijama i memorijama umjetne inteligencije",
                "width": 2000,
                "height": 1073
              },
              "caption": "WESPA-in mozak tvrtke kao Graf znanja u Checkgrowovu Centru znanja."
            }
          ]
        },
        {
          "label": "Analiza konkurencije",
          "title": "Društvene mreže i oglasi svih konkurenata na jednom mjestu",
          "blocks": [
            {
              "type": "p",
              "text": "Zatim je Checkgrow pogledao prema van. U modulu Konkurenti WESPA u jednoj tablici prati devet operatera coworking i radnih prostora s kojima se natječe: njihove web stranice, društvene kanale, koliko brzo im rastu publike, gdje su smješteni i koliko oglasa prikazuju. Mjesečno skeniranje održava sliku aktualnom, pa nitko ne mora ručno provjeravati devet profila na Instagramu i dvije biblioteke oglasa."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-competitors-coworking-social-media-ads-tracking.webp",
                "alt": "Checkgrow Konkurenti za WESPA Spaces: devet praćenih coworking konkurenata, među njima Regus, Impact Hub Zagreb, Instant Office, Rent24, Spaces, STIR UP, Coworking Labin, Terminal Zagreb i MatchBOX Coworking, s web stranicama, društvenim kanalima, rastom broja pratitelja, sjedištem, automatskim praćenjem i aktivnim oglasima na LinkedInu i Meti",
                "width": 2000,
                "height": 1068
              },
              "caption": "Devet konkurenata koje WESPA prati, s rastom na društvenim mrežama i aktivnim oglasima, u modulu Konkurenti u Checkgrowu."
            },
            {
              "type": "p",
              "text": "Tablica je tržište učinila preglednim na prvi pogled. Regus, međunarodni div, prikazivao je 98 oglasa na Meti i 45 na LinkedInu, dok se većina lokalnih operatera gotovo uopće nije oglašavala: Instant Office imao je 3 aktivna oglasa na Meti, a Terminal Zagreb 1. Rast publike pričao je svoju priču: Instant Office porastao je 3,38 %, Coworking Labin 1,91 %, a Terminal Zagreb gubio je pratitelje."
            },
            {
              "type": "p",
              "text": "Društvene mreže smjestile su WESPA-in Instagram u taj kontekst, a slika je bila ohrabrujuća. Među osam praćenih lokalnih profila WESPA je bila na 2. mjestu s 5.000 pratitelja, 172,9 % iznad medijana konkurencije od 1.800 i ispred Rent24, MatchBOX Coworking Studija i Coworkinga Labin. Ispred nje bio je samo Spaces. WESPA nije morala graditi publiku od nule; trebala je onoj koju već ima dati razlog da se javi."
            }
          ]
        },
        {
          "label": "Web stranica",
          "title": "wespa.hr onako kako je vide posjetitelji, tražilice i umjetna inteligencija",
          "blocks": [
            {
              "type": "p",
              "text": "Oglasi djeluju samo ako web stranica konvertira ljude koje dovedu. U modulu Web stranica Checkgrow je proveo cjelovit audit konverzije stranice wespa.hr, na nekoliko stranica, na desktopu i mobitelu, i ocijenio je područje po područje: strategiju konverzije, brend i poruku, UX i UI te usklađenost s najboljom praksom za uslužne djelatnosti. Uz to su tu SEO, praćenje i vidljivost u alatima umjetne inteligencije, koja pokazuje kako se stranica pojavljuje u odgovorima tih alata, a ne samo u tražilicama."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-website-analysis-seo-geo-ai-visibility-conversion-audit.webp",
                "alt": "Checkgrow analiza web stranice wespa.hr: rezultat audita konverzije 32 od 100, s ocjenama po područjima za strategiju konverzije, brend i poruku, UX i UI te usklađenost s playbookom, 5 problema koji blokiraju prijave, 7 brzih pobjeda, provjera server-side praćenja i usklađenosti te kartice za vidljivost u alatima umjetne inteligencije, SEO, praćenje i konkurente",
                "width": 2000,
                "height": 1074
              },
              "caption": "Analiza web stranice wespa.hr u Checkgrowu, uz vidljivost u alatima umjetne inteligencije, SEO i praćenje."
            },
            {
              "type": "p",
              "text": "Audit je bio iskren, i upravo je u tome poanta. Stranicu je ocijenio s 32 od 100 i točno naveo zašto: mobilni hero bez jasnog poziva na akciju, kontaktni obrazac s 11 polja i nepostojanje odjeljka s čestim pitanjima. Naveo je i što popraviti najprije: 5 problema koji blokiraju prijave i 7 brzih pobjeda, uz provjeru praćenja koja preporučuje server-side označavanje. Za WESPA-u web stranica više nije bila nagađanje, nego popis popravaka po prioritetu."
            }
          ]
        },
        {
          "label": "Kampanje",
          "title": "Pet kampanja, po jedna za svaki razlog da netko svrati",
          "blocks": [
            {
              "type": "p",
              "text": "Coworking prostor prodaje nekoliko stvari odjednom, a jedan općenit oglas ne može govoriti o svima. Zato je Checkgrow umjesto jedne kampanje isplanirao po jednu za svaku ponudu. Kampanja brenda, Work. Meet. Belong. WESPA., prikazivala se na Meti, a pridružile su joj se još četiri: jedna za događanja, jedna za urede i dvorane za sastanke, jedna za coworking članstva i jedna za zapošljavanje. Uz njih je radio Google Ads, koji je hvatao ljude koji već pretražuju."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-coworking-zagreb-photo-shoot-creative-studio-space.webp",
                "alt": "Modno fotografsko snimanje u WESPA-inu kreativnom prostoru u Zagrebu: fotograf, asistent za rasvjetu s kišobranom za bljeskalicu i softboxom te model ispred zida prekrivenog penjačicama",
                "width": 1800,
                "height": 1202
              },
              "caption": "Fotografsko snimanje u jednom od WESPA-inih kreativnih prostora u Zagrebu, jednoj od ponuda koje promoviraju njezine kampanje."
            },
            {
              "type": "p",
              "text": "Budući da je svaka kampanja izgrađena iz istog mozga tvrtke, svaka je mogla svojoj publici reći nešto konkretno, a i dalje zvučati kao WESPA. Osnivač koji traži privatni ured i freelancer koji traži radni stol na tjedan dana mogli su svaki vidjeti oglas napisan za sebe, od istog brenda."
            }
          ]
        },
        {
          "label": "Sadržaj",
          "title": "Sadržaj o tržišnim trendovima, jedan klik daleko",
          "blocks": [
            {
              "type": "p",
              "text": "Brendu koji živi od zajednice treba stalan priljev stvari vrijednih objave. U modulu Sadržaj Checkgrow svaki tjedan istražuje trendove koji oblikuju WESPA-ino tržište, za ključne riječi poput coworking prostora i prostora za događanja u Europi, i rangira svaki članak prema tome koliko je relevantan za WESPA-ino poslovanje."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-content-trends-coworking-market-ai-articles.webp",
                "alt": "Checkgrow trendovi u modulu Sadržaj za WESPA Spaces: izbor za brend sa 7 prilika spremnih za preradu i 28 ključnih članaka o coworking prostorima i prostorima za događanja u Europi, rangiranih po relevantnosti, svaki s akcijama Prikaži i Prepiši",
                "width": 2000,
                "height": 1078
              },
              "caption": "Tržišni trendovi za WESPA-u u Checkgrowovu modulu Sadržaj, rangirani po relevantnosti i spremni za preradu."
            },
            {
              "type": "p",
              "text": "Umjesto od prazne stranice, tim polazi od tržišta: od izvješća prema kojem bi tržište coworkinga do 2035. trebalo dosegnuti 17,07 milijardi USD ili od analize o tome gdje bi se digitalni nomadi trebali smjestiti u Europi. Jedan klik na Prepiši pretvara trend u objavu ili članak WESPA-inim glasom, utemeljen na njezinu mozgu tvrtke. Sedam prijedloga iz izbora za brend čekalo je na preradu."
            }
          ]
        },
        {
          "label": "Leadovi",
          "title": "Svi leadovi na jednom popisu, s kampanjom koja ih je dovela",
          "blocks": [
            {
              "type": "p",
              "text": "Pet kampanja pomaže samo ako ih možete razlikovati. U modulu Leadovi svaki upit stiže na jedan popis, označen kampanjom koja ga je dovela. Nitko u WESPA-i nije morao kopirati kontakte iz Mete, uparivati unose iz obrazaca s oglasima ili nagađati na koju je ponudu netko reagirao."
            },
            {
              "type": "p",
              "text": "Popis je brzo rastao: 2.028 leadova iz sedam kampanja, od kojih je 202 stiglo samo u posljednjem tjednu. Za tim koji vodi i prostore, i događanja, i zajednicu, imati sve leadove na jednom mjestu, spremne za nastavak razgovora, bila je razlika između zatrpanog inboxa i pravog prodajnog pipelinea."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "2.028",
                  "label": "leadova u modulu Leadovi, svaki povezan sa svojom kampanjom"
                },
                {
                  "value": "7",
                  "label": "kampanja koje donose leadove, na Meti i Google Adsu"
                },
                {
                  "value": "202",
                  "label": "nova leada u posljednjem tjednu"
                }
              ]
            }
          ]
        },
        {
          "label": "Zadaci",
          "title": "Popis zadataka koji sastavlja umjetna inteligencija, za ono što je važno ovaj tjedan",
          "blocks": [
            {
              "type": "p",
              "text": "Kad su konkurenti, web stranica, sadržaj i kampanje u jednom radnom prostoru, sljedeće je pitanje uvijek isto: što napraviti prvo? Na to odgovara modul Zadaci. Checkgrowova umjetna inteligencija čita sve što je povezano s radnim prostorom i preporučuje zadatke koji su za WESPA-u važni u tom trenutku, svaki s prioritetom, kategorijom i procjenom vremena."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-ai-recommended-marketing-tasks.webp",
                "alt": "Checkgrow Preporučeni zadaci za WESPA-u: osam marketinških, analitičkih, dizajnerskih i prodajnih zadataka koje je generirala umjetna inteligencija, s prioritetom, kategorijom i procjenom vremena, među njima pokretanje video kampanje za coworking u Zagrebu, provjera praćenja konverzija, izrada karusel kampanje s četiri ponude i izrada odredišne stranice s usporedbom coworkinga",
                "width": 2000,
                "height": 1265
              },
              "caption": "Zadaci koje umjetna inteligencija preporučuje WESPA-i u Checkgrowovu modulu Zadaci, osvježeni svaki tjedan."
            },
            {
              "type": "p",
              "text": "Preporuke su bile specifične za WESPA-u, a ne općeniti marketinški savjeti: pokrenuti video kampanju za coworking u Zagrebu uz 20 € dnevno, provjeriti praćenje konverzija, izraditi karusel kampanju s četiri WESPA-ine ponude, izraditi odredišnu stranicu koja uspoređuje coworking pakete, razviti SEO klaster za pretraživanja coworkinga u Zagrebu i postaviti slijed naknadnih poruka za upite. Jedan klik na Generiraj zadatak pretvara bilo koju od njih u zadatak s već definiranim opsegom posla, a popis se osvježava svaki tjedan."
            }
          ]
        },
        {
          "label": "Praćenje i KPI-jevi",
          "title": "Lijevak koji pokazuje gdje ljudi konvertiraju",
          "blocks": [
            {
              "type": "p",
              "text": "S Google Analyticsom, Metom i Google Adsom jedan uz drugi u Uvidima WESPA može čitati cijeli lijevak kroz sve kanale, od prvog posjeta do trenutka kad se netko javi. Na vrhu je 71.039 događaja: prikazi stranica, sesije i prvi posjeti. U sredini je 2.119 angažiranih radnji, a predvode ih 1.032 interakcije na WhatsAppu, 749 preuzimanja datoteka i 338 započetih obrazaca. Na dnu je 567 konverzija: potvrde i poslani obrasci."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-insights-funnel-reporting-conversion-rate.webp",
                "alt": "Izvještaj o lijevku u Checkgrow Uvidima za WESPA-u kroz sve kanale: 71.039 događaja na vrhu lijevka, 2.119 događaja u sredini, predvođenih s 1.032 interakcije na WhatsAppu, i 567 konverzija na dnu, uz stopu od 26,8 % od angažiranih posjetitelja do konverzija te plaćeno Google pretraživanje kao glavni izvor",
                "width": 2000,
                "height": 612
              },
              "caption": "WESPA-in lijevak kroz sve kanale u Checkgrow Uvidima, sa stopama konverzije između faza."
            },
            {
              "type": "p",
              "text": "Najviše se isticao posljednji korak. Od ljudi koji su bili angažirani, 26,8 % konvertiralo je na dnu lijevka, što je snažna stopa za poslovanje u kojem je svaka konverzija stvaran upit. Plaćeno Google pretraživanje donijelo je najviše konverzija, a slijedili su organsko Google pretraživanje i izravni posjeti."
            },
            {
              "type": "p",
              "text": "Uvidi su pokazali i što je ljude potaknulo da se jave. Nije to bila uglađena poruka brenda, nego zajednica. Dvije verzije kreative community5 .1 donijele su najviše rezultata na Meti, 239 i 133, obje uz CTR iznad 3 %, a kreativa za jedno kulinarsko događanje sama je donijela 128 rezultata."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "26,8 %",
                  "label": "angažiranih posjetitelja konvertiralo je na dnu lijevka, kroz sve kanale"
                },
                {
                  "value": "1.032",
                  "label": "interakcije na WhatsAppu u sredini lijevka"
                },
                {
                  "value": "239",
                  "label": "rezultata od najbolje kreative o zajednici, uz CTR od 3,56 %"
                }
              ]
            }
          ]
        },
        {
          "label": "Rezultati",
          "title": "Šest puta više razgovora na WhatsAppu",
          "blocks": [
            {
              "type": "p",
              "text": "Za WESPA-u se najvažniji razgovor odvija na WhatsAppu, gdje pitanje o radnom stolu postaje razgled. U mjesec dana broj tih razgovora porastao je s 99 na 590, za 496 %, a pokrenulo ih je 275 različitih osoba. Pametno izvještavanje to je automatski istaknulo: WhatsApp je bio najčešća radnja na WESPA-inoj web stranici."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "590",
                  "label": "razgovora na WhatsAppu, 496 % više, od 275 osoba"
                },
                {
                  "value": "+136 %",
                  "label": "novih posjetitelja: 4.963 prva posjeta naspram 2.103 prije"
                },
                {
                  "value": "+85,6 %",
                  "label": "prikaza stranica, ukupno 10.975"
                }
              ]
            },
            {
              "type": "p",
              "text": "Ostatak lijevka pratio je taj rast. Broj novih posjetitelja porastao je 136 %, na 4.963, a prikazi stranica 85,6 %, na 10.975, dok je ponedjeljak postao najprometniji dan u tjednu na web stranici."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-smart-reporting-new-visitors-whatsapp-leads.webp",
                "alt": "Checkgrow Pametno izvještavanje za WESPA-u: plaćeno Google pretraživanje kao glavni izvor prometa, novi posjetitelji porasli za 136 % s 4.963 prva posjeta naspram 2.103, ponedjeljak kao najprometniji dan u tjednu i WhatsApp kao glavni događaj radnje s 590 klikova od 275 korisnika",
                "width": 852,
                "height": 273
              },
              "caption": "Novi posjetitelji porasli za 136 % i WhatsApp kao glavna radnja, u Checkgrow Pametnom izvještavanju."
            }
          ]
        }
      ],
      "statement": {
        "text": "WESPA je već imala prostore i zajednicu. Checkgrow joj je dao jedno mjesto da razumije svoje tržište, popravi web stranicu, objavljuje ono o čemu tržište govori, vodi kampanju za svaku ponudu i zna što napraviti sljedeće, a to je pažnju pretvorilo u 2.028 leadova i šest puta više razgovora na WhatsAppu.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Kako coworking prostor može uz Checkgrow dobiti više leadova?",
          "a": "Tako da marketing vodi iz jednog Checkgrow radnog prostora: u Centru znanja opiše prostore i ponude, istraži lokalne konkurente, pokrene kampanju za svaku ponudu i sve upite prikuplja u modulu Leadovi. WESPA, coworking operater iz Zagreba, tako je prikupila 2.028 leadova i u mjesec dana povećala broj razgovora na WhatsAppu za 496 %."
        },
        {
          "q": "Zašto voditi zasebnu kampanju za svaku ponudu?",
          "a": "Zato što ljudi koji traže dvoranu za sastanke, privatni ured ili coworking stol reagiraju na različite poruke. U Checkgrowovim Kampanjama svaka ponuda može imati vlastitu kampanju, izgrađenu iz istog mozga tvrtke, pa brend ostaje dosljedan. WESPA je tako vodila pet kampanja na Meti, za zajednicu, događanja, urede i dvorane za sastanke, coworking i zapošljavanje, uz Google Ads."
        },
        {
          "q": "Kako modul Leadovi u Checkgrowu prati odakle dolaze leadovi?",
          "a": "Svaki upit iz povezane kampanje stiže na jedan popis u modulu Leadovi, označen kampanjom koja ga je dovela. To uklanja ručni posao izvoza kontakata iz oglasnih platformi i njihova uparivanja s oglasima te pokazuje na koju je ponudu svaki lead reagirao, pa nastavak može početi od pravog razgovora."
        },
        {
          "q": "Kako Checkgrow provodi audit web stranice za konverziju, SEO i vidljivost u alatima umjetne inteligencije?",
          "a": "Modul Web stranica provodi audit konverzije na nekoliko stranica, na desktopu i mobitelu, ocjenjuje svako područje, poput strategije konverzije, poruka i UX-a, i pretvara nalaze u popis popravaka po prioritetu, s blokadama i brzim pobjedama. SEO, praćenje i vidljivost u alatima umjetne inteligencije, odnosno način na koji se stranica pojavljuje u njihovim odgovorima, nalaze se na istom mjestu. WESPA-in audit pronašao je 5 problema koji blokiraju prijave i 7 brzih pobjeda."
        },
        {
          "q": "Kako tvrtka uz pomoć UI-ja može izrađivati sadržaj o trendovima na svojem tržištu?",
          "a": "Checkgrow Sadržaj svaki tjedan istražuje vijesti i trendove vezane uz vaše ključne riječi i rangira svaki članak po relevantnosti za vaše poslovanje. Jedan klik na Prepiši pretvara trend u objavu ili članak vašim glasom, utemeljen na vašem mozgu tvrtke. WESPA tako prati trendove u coworkingu i u europskim prostorima za događanja."
        },
        {
          "q": "Što su zadaci koje u Checkgrowu preporučuje umjetna inteligencija?",
          "a": "Checkgrow Zadaci čitaju vaše povezane podatke, kampanje, audit web stranice i konkurente te preporučuju zadatke koji su trenutačno najvažniji, svaki s prioritetom, kategorijom i procjenom vremena. Jedan klik generira cijeli zadatak. Za WESPA-u su preporuke uključivale provjeru praćenja konverzija, video kampanju za coworking u Zagrebu i odredišnu stranicu s usporedbom."
        },
        {
          "q": "Kako usporediti svoj Instagram s konkurentima?",
          "a": "Checkgrow Društvene mreže rangiraju vaš Instagram u odnosu na profile konkurenata koje pratite, s vašim položajem, razlikom u broju pratitelja i time koliko ste iznad ili ispod medijana konkurencije. WESPA je tako vidjela da je 2. od 8 lokalnih coworking profila, 172,9 % iznad medijana, što je oblikovalo strategiju izgrađenu na postojećoj zajednici."
        },
        {
          "q": "Što Checkgrow pokazuje o oglašavanju konkurenata?",
          "a": "Checkgrow Konkurenti uz pomoć istraživanja umjetnom inteligencijom prate tvrtke koje odaberete i prikupljaju njihove aktivne oglase na Meti i LinkedInu, zajedno s njihovom publikom na društvenim mrežama, temama i vijestima. WESPA tako prati devet coworking konkurenata, od Regusa sa 143 aktivna oglasa do lokalnih operatera koji ih gotovo nemaju, bez ručnog provjeravanja svake biblioteke oglasa."
        },
        {
          "q": "Kako znati koji oglasi dovode do razgovora na WhatsAppu?",
          "a": "Checkgrow Uvidi spajaju Google Analytics, Metu i Google Ads u jedan prikaz i prate radnje važne za vaše poslovanje, poput klikova na WhatsApp, obrazaca ili rezervacija, uz kampanje i kreative koji su ih potaknuli. Za WESPA-u su pokazali da su najviše razgovora pokrenule kreative usmjerene na zajednicu i Googleovi oglasi za dvorane za sastanke i besplatne probne propusnice."
        },
        {
          "q": "Je li Checkgrow prikladan za lokalne uslužne tvrtke?",
          "a": "Da. Lokalne tvrtke koje prodaju nekoliko usluga, poput coworking prostora, studija, klinika ili prostora za događanja, imaju koristi od toga da svaku ponudu, kampanju i lead drže u jednom radnom prostoru. Checkgrow malom timu daje analizu konkurencije, planiranje kampanja, praćenje leadova i izvještavanje za koje bi inače trebalo nekoliko alata i stručnjaka."
        }
      ],
      "footnote": "Podaci iz WESPA-ina Checkgrow radnog prostora za razdoblje od 2. rujna do 2. listopada 2026."
    }
  ],
};
