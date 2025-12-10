import fs from "fs";
import path from "path";

const SAMPLE_DIR = path.join(process.cwd(), "public", "uploads", "sample");

const DATASET_META = {
  "sample-dataset-1": {
    "title": "Malaysia Tech Startups — Enriched B2B Leads",
    "description": "Emails, phones, industries, headcount and city for Malaysian tech startups.",
    "tags": [
      "Malaysia",
      "B2B",
      "Technology"
    ],
    "priceAmount": 35,
    "currency": "USD"
  },
  "afghanistan (2)": {
    "rowCount": 300,
    "columnCount": 8,
    "fileSize": 32489,
    "fileName": "Afghanistan (2).xlsx"
  },
  "afghanistan": {
    "rowCount": 300,
    "columnCount": 8,
    "fileSize": 32999,
    "fileName": "Afghanistan.xlsx"
  },
  "africa": {
    "rowCount": 276,
    "columnCount": 8,
    "fileSize": 30957,
    "fileName": "Africa.xlsx"
  },
  "albania": {
    "rowCount": 209,
    "columnCount": 8,
    "fileSize": 24300,
    "fileName": "Albania.xlsx"
  },
  "algeria": {
    "rowCount": 292,
    "columnCount": 8,
    "fileSize": 32450,
    "fileName": "Algeria.xlsx"
  },
  "america": {
    "rowCount": 217,
    "columnCount": 8,
    "fileSize": 27297,
    "fileName": "America.xlsx"
  },
  "angola": {
    "rowCount": 341,
    "columnCount": 8,
    "fileSize": 36403,
    "fileName": "Angola.xlsx"
  },
  "approved brokers-dubailand.gov.ae": {
    "rowCount": 6345,
    "columnCount": 11,
    "fileSize": 328769,
    "fileName": "Approved Brokers-dubailand.gov.ae.xlsx"
  },
  "approved developers-dubailand.gov.ae": {
    "rowCount": 850,
    "columnCount": 7,
    "fileSize": 41956,
    "fileName": "Approved Developers-dubailand.gov.ae.xlsx"
  },
  "argentina-business-database": {
    "rowCount": 21512,
    "columnCount": 11,
    "fileSize": 998129,
    "fileName": "Argentina-Business-Database.xlsx"
  },
  "argentina-consumer-database": {
    "rowCount": 134771,
    "columnCount": 6,
    "fileSize": 4118406,
    "fileName": "Argentina-Consumer-Database.xlsx"
  },
  "argentina": {
    "rowCount": 201,
    "columnCount": 8,
    "fileSize": 25919,
    "fileName": "Argentina.xlsx"
  },
  "austraila": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 26819,
    "fileName": "Austraila.xlsx"
  },
  "australia-consumer-database": {
    "rowCount": 413020,
    "columnCount": 9,
    "fileSize": 15704665,
    "fileName": "Australia-Consumer-Database.xlsx"
  },
  "austria-business-database": {
    "rowCount": 16008,
    "columnCount": 9,
    "fileSize": 738364,
    "fileName": "Austria-Business-Database.xlsx"
  },
  "austria-top-executives-database": {
    "rowCount": 754,
    "columnCount": 14,
    "fileSize": 86710,
    "fileName": "Austria-Top-Executives-Database.xlsx"
  },
  "austria": {
    "rowCount": 202,
    "columnCount": 8,
    "fileSize": 25480,
    "fileName": "Austria.xlsx"
  },
  "azerbaijan": {
    "rowCount": 277,
    "columnCount": 8,
    "fileSize": 29553,
    "fileName": "Azerbaijan.xlsx"
  },
  "bahrain mobile - with and without contact person": {
    "rowCount": 75145,
    "columnCount": 2,
    "fileSize": 1178824,
    "fileName": "Bahrain Mobile - With and Without Contact Person.xlsx"
  },
  "bahrain mobile - with contact person": {
    "rowCount": 32703,
    "columnCount": 2,
    "fileSize": 787101,
    "fileName": "Bahrain Mobile - With Contact Person.xlsx"
  },
  "bahrain mobile - without contact person": {
    "rowCount": 37574,
    "columnCount": 2,
    "fileSize": 354658,
    "fileName": "Bahrain Mobile - Without Contact Person.xlsx"
  },
  "bahrain-business-database": {
    "rowCount": 3075,
    "columnCount": 11,
    "fileSize": 149016,
    "fileName": "Bahrain-Business-Database.xlsx"
  },
  "bahrain-consumer-database": {
    "rowCount": 2531,
    "columnCount": 5,
    "fileSize": 42462,
    "fileName": "Bahrain-Consumer-Database.xlsx"
  },
  "bahrain-top-executives-database": {
    "rowCount": 408,
    "columnCount": 14,
    "fileSize": 34478,
    "fileName": "Bahrain-Top-Executives-Database.xlsx"
  },
  "bahrain": {
    "rowCount": 267,
    "columnCount": 8,
    "fileSize": 29288,
    "fileName": "Bahrain.xlsx"
  },
  "bangladesh": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 32929,
    "fileName": "Bangladesh.xlsx"
  },
  "belgio": {
    "rowCount": 230,
    "columnCount": 8,
    "fileSize": 27169,
    "fileName": "Belgio.xlsx"
  },
  "belgium": {
    "rowCount": 230,
    "columnCount": 8,
    "fileSize": 27169,
    "fileName": "Belgium.xlsx"
  },
  "bolivia": {
    "rowCount": 218,
    "columnCount": 8,
    "fileSize": 26377,
    "fileName": "Bolivia.xlsx"
  },
  "botswana": {
    "rowCount": 299,
    "columnCount": 8,
    "fileSize": 31755,
    "fileName": "Botswana.xlsx"
  },
  "brasile": {
    "rowCount": 256,
    "columnCount": 8,
    "fileSize": 30066,
    "fileName": "Brasile.xlsx"
  },
  "brazil-business-database": {
    "rowCount": 13852,
    "columnCount": 9,
    "fileSize": 562270,
    "fileName": "Brazil-Business-Database.xlsx"
  },
  "brazil-consumer-database": {
    "rowCount": 54637,
    "columnCount": 6,
    "fileSize": 1713807,
    "fileName": "Brazil-Consumer-Database.xlsx"
  },
  "brunei": {
    "rowCount": 245,
    "columnCount": 8,
    "fileSize": 27331,
    "fileName": "Brunei.xlsx"
  },
  "bulgaria-business-database": {
    "rowCount": 2862,
    "columnCount": 9,
    "fileSize": 135431,
    "fileName": "Bulgaria-Business-Database.xlsx"
  },
  "bulgaria": {
    "rowCount": 204,
    "columnCount": 8,
    "fileSize": 26027,
    "fileName": "Bulgaria.xlsx"
  },
  "camerun": {
    "rowCount": 300,
    "columnCount": 8,
    "fileSize": 31644,
    "fileName": "Camerun.xlsx"
  },
  "canada-top-executives-database": {
    "rowCount": 35492,
    "columnCount": 9,
    "fileSize": 1792072,
    "fileName": "Canada-Top-Executives-Database.xlsx"
  },
  "canada": {
    "rowCount": 214,
    "columnCount": 8,
    "fileSize": 25519,
    "fileName": "Canada.xlsx"
  },
  "chile": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 26417,
    "fileName": "Chile.xlsx"
  },
  "china-consumer-database": {
    "rowCount": 54109,
    "columnCount": 9,
    "fileSize": 1382111,
    "fileName": "China-Consumer-Database.xlsx"
  },
  "china": {
    "rowCount": 275,
    "columnCount": 8,
    "fileSize": 31002,
    "fileName": "China.xlsx"
  },
  "colombia-business-database": {
    "rowCount": 2218,
    "columnCount": 9,
    "fileSize": 113515,
    "fileName": "Colombia-Business-Database.xlsx"
  },
  "colombia": {
    "rowCount": 221,
    "columnCount": 8,
    "fileSize": 26346,
    "fileName": "Colombia.xlsx"
  },
  "croatia": {
    "rowCount": 175,
    "columnCount": 8,
    "fileSize": 22712,
    "fileName": "Croatia.xlsx"
  },
  "cyprus": {
    "rowCount": 254,
    "columnCount": 8,
    "fileSize": 29059,
    "fileName": "Cyprus.xlsx"
  },
  "czech-republic-business-database": {
    "rowCount": 5026,
    "columnCount": 9,
    "fileSize": 225370,
    "fileName": "Czech-Republic-Business-Database.xlsx"
  },
  "denmark-business-database": {
    "rowCount": 5155,
    "columnCount": 9,
    "fileSize": 175081,
    "fileName": "Denmark-Business-Database.xlsx"
  },
  "denmark-top-executives-database": {
    "rowCount": 706,
    "columnCount": 14,
    "fileSize": 79658,
    "fileName": "Denmark-Top-Executives-Database.xlsx"
  },
  "denmark": {
    "rowCount": 248,
    "columnCount": 8,
    "fileSize": 27907,
    "fileName": "Denmark.xlsx"
  },
  "dominican": {
    "rowCount": 260,
    "columnCount": 8,
    "fileSize": 28659,
    "fileName": "Dominican.xlsx"
  },
  "ecuador": {
    "rowCount": 278,
    "columnCount": 8,
    "fileSize": 31408,
    "fileName": "Ecuador.xlsx"
  },
  "egypt-business-database": {
    "rowCount": 52,
    "columnCount": 11,
    "fileSize": 12411,
    "fileName": "Egypt-Business-Database.xlsx"
  },
  "ethiopia": {
    "rowCount": 37,
    "columnCount": 8,
    "fileSize": 11476,
    "fileName": "Ethiopia.xlsx"
  },
  "finland-business-database": {
    "rowCount": 3695,
    "columnCount": 9,
    "fileSize": 181863,
    "fileName": "Finland-Business-Database.xlsx"
  },
  "finland-consumer-email-list": {
    "rowCount": 126349,
    "columnCount": 1,
    "fileSize": 695053,
    "fileName": "Finland-Consumer-Email-List.xlsx"
  },
  "finland": {
    "rowCount": 190,
    "columnCount": 8,
    "fileSize": 23733,
    "fileName": "Finland.xlsx"
  },
  "france-consumer-email-list": {
    "rowCount": 26917,
    "columnCount": 1,
    "fileSize": 155769,
    "fileName": "France-Consumer-Email-List.xlsx"
  },
  "france-top-executives-database": {
    "rowCount": 10048,
    "columnCount": 14,
    "fileSize": 966861,
    "fileName": "France-Top-Executives-Database.xlsx"
  },
  "france": {
    "rowCount": 204,
    "columnCount": 8,
    "fileSize": 25818,
    "fileName": "France.xlsx"
  },
  "georgia": {
    "rowCount": 228,
    "columnCount": 8,
    "fileSize": 27757,
    "fileName": "Georgia.xlsx"
  },
  "germany-business-database": {
    "rowCount": 240847,
    "columnCount": 9,
    "fileSize": 10412249,
    "fileName": "Germany-Business-Database.xlsx"
  },
  "germany-consumer-database": {
    "rowCount": 390885,
    "columnCount": 10,
    "fileSize": 14195020,
    "fileName": "Germany-Consumer-Database.xlsx"
  },
  "germany-top-executives-database": {
    "rowCount": 10125,
    "columnCount": 14,
    "fileSize": 991218,
    "fileName": "Germany-Top-Executives-Database.xlsx"
  },
  "germany": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 30857,
    "fileName": "Germany.xlsx"
  },
  "ghana": {
    "rowCount": 305,
    "columnCount": 8,
    "fileSize": 31856,
    "fileName": "Ghana.xlsx"
  },
  "greece-business-database": {
    "rowCount": 3498,
    "columnCount": 8,
    "fileSize": 113797,
    "fileName": "Greece-Business-Database.xlsx"
  },
  "greece": {
    "rowCount": 258,
    "columnCount": 8,
    "fileSize": 30984,
    "fileName": "Greece.xlsx"
  },
  "guatemala": {
    "rowCount": 218,
    "columnCount": 8,
    "fileSize": 26258,
    "fileName": "Guatemala.xlsx"
  },
  "haiti": {
    "rowCount": 23,
    "columnCount": 8,
    "fileSize": 10116,
    "fileName": "Haiti.xlsx"
  },
  "hong kong": {
    "rowCount": 140,
    "columnCount": 8,
    "fileSize": 19142,
    "fileName": "Hong Kong.xlsx"
  },
  "hong-kong-business-database": {
    "rowCount": 9579,
    "columnCount": 9,
    "fileSize": 298040,
    "fileName": "Hong-Kong-Business-Database.xlsx"
  },
  "hungary-business-database": {
    "rowCount": 1225,
    "columnCount": 9,
    "fileSize": 51154,
    "fileName": "Hungary-Business-Database.xlsx"
  },
  "hungary": {
    "rowCount": 765,
    "columnCount": 7,
    "fileSize": 55665,
    "fileName": "Hungary.xlsx"
  },
  "iceland": {
    "rowCount": 247,
    "columnCount": 8,
    "fileSize": 26975,
    "fileName": "Iceland.xlsx"
  },
  "india": {
    "rowCount": 348,
    "columnCount": 8,
    "fileSize": 36418,
    "fileName": "India.xlsx"
  },
  "indoneshia": {
    "rowCount": 238,
    "columnCount": 8,
    "fileSize": 28242,
    "fileName": "Indoneshia.xlsx"
  },
  "indonesia-consumer-database": {
    "rowCount": 263060,
    "columnCount": 10,
    "fileSize": 14273911,
    "fileName": "Indonesia-Consumer-Database.xlsx"
  },
  "iran-consumer-database": {
    "rowCount": 15786,
    "columnCount": 6,
    "fileSize": 227864,
    "fileName": "Iran-Consumer-Database.xlsx"
  },
  "iran-top-executives-database": {
    "rowCount": 1284,
    "columnCount": 12,
    "fileSize": 93708,
    "fileName": "Iran-Top-Executives-Database.xlsx"
  },
  "iran": {
    "rowCount": 219,
    "columnCount": 8,
    "fileSize": 26095,
    "fileName": "Iran.xlsx"
  },
  "ireland-business-database": {
    "rowCount": 7930,
    "columnCount": 9,
    "fileSize": 241246,
    "fileName": "Ireland-Business-Database.xlsx"
  },
  "ireland": {
    "rowCount": 232,
    "columnCount": 8,
    "fileSize": 27244,
    "fileName": "Ireland.xlsx"
  },
  "israel": {
    "rowCount": 212,
    "columnCount": 8,
    "fileSize": 26129,
    "fileName": "Israel.xlsx"
  },
  "italy-business-database": {
    "rowCount": 42904,
    "columnCount": 9,
    "fileSize": 2370012,
    "fileName": "Italy-Business-Database.xlsx"
  },
  "italy-consumer-email-list": {
    "rowCount": 78035,
    "columnCount": 1,
    "fileSize": 433020,
    "fileName": "Italy-Consumer-Email-List.xlsx"
  },
  "italy-top-executives-database": {
    "rowCount": 2461,
    "columnCount": 14,
    "fileSize": 248840,
    "fileName": "Italy-Top-Executives-Database.xlsx"
  },
  "italy": {
    "rowCount": 216,
    "columnCount": 8,
    "fileSize": 24238,
    "fileName": "Italy.xlsx"
  },
  "jamaica-email-list": {
    "rowCount": 7411,
    "columnCount": 1,
    "fileSize": 49498,
    "fileName": "Jamaica-Email-List.xlsx"
  },
  "jamaika": {
    "rowCount": 263,
    "columnCount": 8,
    "fileSize": 28929,
    "fileName": "Jamaika.xlsx"
  },
  "japan-business-database": {
    "rowCount": 122402,
    "columnCount": 13,
    "fileSize": 9552042,
    "fileName": "Japan-Business-Database.xlsx"
  },
  "japan-consumer-database": {
    "rowCount": 152019,
    "columnCount": 9,
    "fileSize": 3913038,
    "fileName": "Japan-Consumer-Database.xlsx"
  },
  "japan": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 28843,
    "fileName": "Japan.xlsx"
  },
  "jordan-business-database": {
    "rowCount": 4056,
    "columnCount": 12,
    "fileSize": 122474,
    "fileName": "Jordan-Business-Database.xlsx"
  },
  "jordan": {
    "rowCount": 112,
    "columnCount": 9,
    "fileSize": 19887,
    "fileName": "Jordan.xlsx"
  },
  "kazakhstan": {
    "rowCount": 212,
    "columnCount": 8,
    "fileSize": 26786,
    "fileName": "Kazakhstan.xlsx"
  },
  "korea": {
    "rowCount": 222,
    "columnCount": 8,
    "fileSize": 25544,
    "fileName": "Korea.xlsx"
  },
  "kuwait-business-database": {
    "rowCount": 7296,
    "columnCount": 12,
    "fileSize": 338491,
    "fileName": "Kuwait-Business-Database.xlsx"
  },
  "kuwait-consumer-email-list": {
    "rowCount": 9931,
    "columnCount": 1,
    "fileSize": 64014,
    "fileName": "Kuwait-Consumer-Email-List.xlsx"
  },
  "kuwait-top-executives-database": {
    "rowCount": 977,
    "columnCount": 14,
    "fileSize": 63373,
    "fileName": "Kuwait-Top-Executives-Database.xlsx"
  },
  "kuwait": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 30986,
    "fileName": "Kuwait.xlsx"
  },
  "lebanon-business-database": {
    "rowCount": 2816,
    "columnCount": 11,
    "fileSize": 181524,
    "fileName": "Lebanon-Business-Database.xlsx"
  },
  "lebanon-consumer-email-list": {
    "rowCount": 14012,
    "columnCount": 1,
    "fileSize": 86138,
    "fileName": "Lebanon-Consumer-Email-List.xlsx"
  },
  "lebanon": {
    "rowCount": 196,
    "columnCount": 8,
    "fileSize": 23221,
    "fileName": "Lebanon.xlsx"
  },
  "libya": {
    "rowCount": 293,
    "columnCount": 8,
    "fileSize": 32479,
    "fileName": "Libya.xlsx"
  },
  "lithuania": {
    "rowCount": 183,
    "columnCount": 8,
    "fileSize": 23213,
    "fileName": "Lithuania.xlsx"
  },
  "luxembourg": {
    "rowCount": 181,
    "columnCount": 8,
    "fileSize": 22884,
    "fileName": "Luxembourg.xlsx"
  },
  "macao": {
    "rowCount": 188,
    "columnCount": 8,
    "fileSize": 22993,
    "fileName": "Macao.xlsx"
  },
  "malaysia-consumer-database": {
    "rowCount": 336441,
    "columnCount": 11,
    "fileSize": 17260861,
    "fileName": "Malaysia-Consumer-Database.xlsx"
  },
  "malaysia": {
    "rowCount": 242,
    "columnCount": 8,
    "fileSize": 28093,
    "fileName": "Malaysia.xlsx"
  },
  "maldives": {
    "rowCount": 318,
    "columnCount": 8,
    "fileSize": 32566,
    "fileName": "Maldives.xlsx"
  },
  "malta": {
    "rowCount": 230,
    "columnCount": 8,
    "fileSize": 26503,
    "fileName": "Malta.xlsx"
  },
  "mauritius": {
    "rowCount": 338,
    "columnCount": 8,
    "fileSize": 35360,
    "fileName": "Mauritius.xlsx"
  },
  "mexico-business-database": {
    "rowCount": 4727,
    "columnCount": 9,
    "fileSize": 241770,
    "fileName": "Mexico-Business-Database.xlsx"
  },
  "mexico-consumer-database": {
    "rowCount": 584300,
    "columnCount": 4,
    "fileSize": 11109896,
    "fileName": "Mexico-Consumer-Database.xlsx"
  },
  "mexico": {
    "rowCount": 219,
    "columnCount": 8,
    "fileSize": 26812,
    "fileName": "Mexico.xlsx"
  },
  "moldova": {
    "rowCount": 78,
    "columnCount": 8,
    "fileSize": 14954,
    "fileName": "Moldova.xlsx"
  },
  "morocco-consumer-email-list": {
    "rowCount": 52,
    "columnCount": 1,
    "fileSize": 9329,
    "fileName": "Morocco-Consumer-Email-List.xlsx"
  },
  "morocco": {
    "rowCount": 268,
    "columnCount": 8,
    "fileSize": 29682,
    "fileName": "Morocco.xlsx"
  },
  "namibia": {
    "rowCount": 275,
    "columnCount": 8,
    "fileSize": 29540,
    "fileName": "Namibia.xlsx"
  },
  "netherland": {
    "rowCount": 501,
    "columnCount": 7,
    "fileSize": 41980,
    "fileName": "Netherland.xlsx"
  },
  "netherlands-business-database": {
    "rowCount": 17629,
    "columnCount": 9,
    "fileSize": 806025,
    "fileName": "Netherlands-Business-Database.xlsx"
  },
  "netherlands-consumer-database": {
    "rowCount": 208636,
    "columnCount": 11,
    "fileSize": 12925122,
    "fileName": "Netherlands-Consumer-Database.xlsx"
  },
  "netherlands-top-executives-database": {
    "rowCount": 2342,
    "columnCount": 14,
    "fileSize": 246159,
    "fileName": "Netherlands-Top-Executives-Database.xlsx"
  },
  "new york": {
    "rowCount": 225,
    "columnCount": 8,
    "fileSize": 26765,
    "fileName": "New York.xlsx"
  },
  "new-zealand-business-database": {
    "rowCount": 303105,
    "columnCount": 11,
    "fileSize": 16839381,
    "fileName": "New-Zealand-Business-Database.xlsx"
  },
  "nigeria": {
    "rowCount": 330,
    "columnCount": 8,
    "fileSize": 33884,
    "fileName": "Nigeria.xlsx"
  },
  "north-korea-business-database": {
    "rowCount": 12489,
    "columnCount": 9,
    "fileSize": 534524,
    "fileName": "North-Korea-Business-Database.xlsx"
  },
  "northland": {
    "rowCount": 195,
    "columnCount": 8,
    "fileSize": 23769,
    "fileName": "Northland.xlsx"
  },
  "norway-business-database": {
    "rowCount": 8199,
    "columnCount": 9,
    "fileSize": 341293,
    "fileName": "Norway-Business-Database.xlsx"
  },
  "norway": {
    "rowCount": 228,
    "columnCount": 8,
    "fileSize": 26640,
    "fileName": "Norway.xlsx"
  },
  "oman-business-database": {
    "rowCount": 4911,
    "columnCount": 14,
    "fileSize": 295229,
    "fileName": "Oman-Business-Database.xlsx"
  },
  "oman-consumer-email-list": {
    "rowCount": 3940,
    "columnCount": 1,
    "fileSize": 30935,
    "fileName": "Oman-Consumer-Email-List.xlsx"
  },
  "oman": {
    "rowCount": 293,
    "columnCount": 8,
    "fileSize": 32507,
    "fileName": "Oman.xlsx"
  },
  "paesibassi": {
    "rowCount": 237,
    "columnCount": 8,
    "fileSize": 28258,
    "fileName": "Paesibassi.xlsx"
  },
  "pakistan-business-database": {
    "rowCount": 9004,
    "columnCount": 10,
    "fileSize": 479184,
    "fileName": "Pakistan-Business-Database.xlsx"
  },
  "palestine": {
    "rowCount": 610,
    "columnCount": 6,
    "fileSize": 41822,
    "fileName": "palestine.xlsx"
  },
  "panama": {
    "rowCount": 222,
    "columnCount": 8,
    "fileSize": 25657,
    "fileName": "Panama.xlsx"
  },
  "peru": {
    "rowCount": 253,
    "columnCount": 8,
    "fileSize": 29938,
    "fileName": "Peru.xlsx"
  },
  "philippines": {
    "rowCount": 230,
    "columnCount": 8,
    "fileSize": 27901,
    "fileName": "Philippines.xlsx"
  },
  "poland": {
    "rowCount": 196,
    "columnCount": 8,
    "fileSize": 25322,
    "fileName": "Poland.xlsx"
  },
  "portugal-business-database": {
    "rowCount": 5064,
    "columnCount": 9,
    "fileSize": 201337,
    "fileName": "Portugal-Business-Database.xlsx"
  },
  "portugal-consumer-database": {
    "rowCount": 76878,
    "columnCount": 10,
    "fileSize": 4446916,
    "fileName": "Portugal-Consumer-Database.xlsx"
  },
  "portugal": {
    "rowCount": 239,
    "columnCount": 8,
    "fileSize": 27876,
    "fileName": "Portugal.xlsx"
  },
  "puerto rico": {
    "rowCount": 198,
    "columnCount": 8,
    "fileSize": 24340,
    "fileName": "Puerto Rico.xlsx"
  },
  "qatar-business-database": {
    "rowCount": 7653,
    "columnCount": 11,
    "fileSize": 341003,
    "fileName": "Qatar-Business-Database.xlsx"
  },
  "qatar-top-executives-database": {
    "rowCount": 1272,
    "columnCount": 13,
    "fileSize": 86153,
    "fileName": "Qatar-Top-Executives-Database.xlsx"
  },
  "qatar": {
    "rowCount": 303,
    "columnCount": 8,
    "fileSize": 32951,
    "fileName": "Qatar.xlsx"
  },
  "republic": {
    "rowCount": 222,
    "columnCount": 8,
    "fileSize": 26452,
    "fileName": "Republic.xlsx"
  },
  "russia-consumer-database": {
    "rowCount": 42570,
    "columnCount": 8,
    "fileSize": 1672404,
    "fileName": "Russia-Consumer-Database.xlsx"
  },
  "russia": {
    "rowCount": 259,
    "columnCount": 8,
    "fileSize": 31089,
    "fileName": "Russia.xlsx"
  },
  "saudi-arabia-business-database": {
    "rowCount": 12070,
    "columnCount": 12,
    "fileSize": 559066,
    "fileName": "Saudi-Arabia-Business-Database.xlsx"
  },
  "saudi-arabia-consumer-email-list": {
    "rowCount": 48416,
    "columnCount": 1,
    "fileSize": 272829,
    "fileName": "Saudi-Arabia-Consumer-Email-List.xlsx"
  },
  "saudi-arabia-top-executives-database": {
    "rowCount": 2472,
    "columnCount": 14,
    "fileSize": 144698,
    "fileName": "Saudi-Arabia-Top-Executives-Database.xlsx"
  },
  "saudiarab": {
    "rowCount": 244,
    "columnCount": 8,
    "fileSize": 28381,
    "fileName": "Saudiarab.xlsx"
  },
  "serbia": {
    "rowCount": 155,
    "columnCount": 8,
    "fileSize": 20666,
    "fileName": "Serbia.xlsx"
  },
  "singapore-business-database": {
    "rowCount": 205047,
    "columnCount": 6,
    "fileSize": 10466835,
    "fileName": "Singapore-Business-Database.xlsx"
  },
  "singapore-consumer-database": {
    "rowCount": 161039,
    "columnCount": 12,
    "fileSize": 8430724,
    "fileName": "Singapore-Consumer-Database.xlsx"
  },
  "singapore": {
    "rowCount": 227,
    "columnCount": 8,
    "fileSize": 25770,
    "fileName": "Singapore.xlsx"
  },
  "slovenia": {
    "rowCount": 65189,
    "columnCount": 8,
    "fileSize": 369517,
    "fileName": "Slovenia.xlsx"
  },
  "south-africa-business-database": {
    "rowCount": 52,
    "columnCount": 9,
    "fileSize": 12068,
    "fileName": "South-Africa-Business-Database.xlsx"
  },
  "south-africa-consumer-email-list": {
    "rowCount": 52,
    "columnCount": 1,
    "fileSize": 9321,
    "fileName": "South-Africa-Consumer-Email-List.xlsx"
  },
  "south-korea-business-database": {
    "rowCount": 2833,
    "columnCount": 12,
    "fileSize": 104797,
    "fileName": "South-Korea-Business-Database.xlsx"
  },
  "spain-business-database": {
    "rowCount": 39079,
    "columnCount": 9,
    "fileSize": 2119867,
    "fileName": "Spain-Business-Database.xlsx"
  },
  "spain": {
    "rowCount": 199,
    "columnCount": 8,
    "fileSize": 25395,
    "fileName": "Spain.xlsx"
  },
  "sri-lanka-email-list": {
    "rowCount": 2790,
    "columnCount": 1,
    "fileSize": 24865,
    "fileName": "Sri-Lanka-Email-List.xlsx"
  },
  "sweden-business-database": {
    "rowCount": 20270,
    "columnCount": 9,
    "fileSize": 589253,
    "fileName": "Sweden-Business-Database.xlsx"
  },
  "sweden": {
    "rowCount": 242,
    "columnCount": 8,
    "fileSize": 27561,
    "fileName": "Sweden.xlsx"
  },
  "switzerland-business-database": {
    "rowCount": 23905,
    "columnCount": 9,
    "fileSize": 664670,
    "fileName": "Switzerland-Business-Database.xlsx"
  },
  "switzerland": {
    "rowCount": 200,
    "columnCount": 8,
    "fileSize": 24728,
    "fileName": "Switzerland.xlsx"
  },
  "syria-business-database": {
    "rowCount": 1003,
    "columnCount": 12,
    "fileSize": 68705,
    "fileName": "Syria-Business-Database.xlsx"
  },
  "syria": {
    "rowCount": 859,
    "columnCount": 8,
    "fileSize": 64239,
    "fileName": "Syria.xlsx"
  },
  "taiwan-consumer-database": {
    "rowCount": 12095,
    "columnCount": 9,
    "fileSize": 242944,
    "fileName": "Taiwan-Consumer-Database.xlsx"
  },
  "taiwan": {
    "rowCount": 1000,
    "columnCount": 8,
    "fileSize": 28867,
    "fileName": "Taiwan.xlsx"
  },
  "thailand": {
    "rowCount": 501,
    "columnCount": 6,
    "fileSize": 54891,
    "fileName": "Thailand.xlsx"
  },
  "tunisia": {
    "rowCount": 239,
    "columnCount": 8,
    "fileSize": 27424,
    "fileName": "Tunisia.xlsx"
  },
  "turkey-business-database": {
    "rowCount": 24730,
    "columnCount": 9,
    "fileSize": 1162074,
    "fileName": "Turkey-Business-Database.xlsx"
  },
  "turkey-consumer-email-list": {
    "rowCount": 366229,
    "columnCount": 1,
    "fileSize": 1994087,
    "fileName": "Turkey-Consumer-Email-List.xlsx"
  },
  "turkey": {
    "rowCount": 231,
    "columnCount": 8,
    "fileSize": 27034,
    "fileName": "Turkey.xlsx"
  },
  "turkmenistan": {
    "rowCount": 26,
    "columnCount": 8,
    "fileSize": 10593,
    "fileName": "Turkmenistan.xlsx"
  },
  "uae mobile database": {
    "rowCount": 48104,
    "columnCount": 4,
    "fileSize": 4719728,
    "fileName": "UAE Mobile Database.xlsx"
  },
  "uae-consumer-database": {
    "rowCount": 289349,
    "columnCount": 6,
    "fileSize": 8814705,
    "fileName": "UAE-Consumer-Database.xlsx"
  },
  "uae-top-executives-database": {
    "rowCount": 48151,
    "columnCount": 14,
    "fileSize": 2931840,
    "fileName": "UAE-Top-Executives-Database.xlsx"
  },
  "uk-business-database": {
    "rowCount": 175083,
    "columnCount": 17,
    "fileSize": 13125307,
    "fileName": "UK-Business-Database.xlsx"
  },
  "ukraine-business-database": {
    "rowCount": 3304,
    "columnCount": 9,
    "fileSize": 123622,
    "fileName": "Ukraine-Business-Database.xlsx"
  },
  "united arab emirates": {
    "rowCount": 316,
    "columnCount": 8,
    "fileSize": 32613,
    "fileName": "United Arab Emirates.xlsx"
  },
  "united kingdom": {
    "rowCount": 205,
    "columnCount": 8,
    "fileSize": 25382,
    "fileName": "United Kingdom.xlsx"
  },
  "united states": {
    "rowCount": 503,
    "columnCount": 7,
    "fileSize": 47284,
    "fileName": "United States.xlsx"
  },
  "uruguay": {
    "rowCount": 222,
    "columnCount": 8,
    "fileSize": 26232,
    "fileName": "Uruguay.xlsx"
  },
  "usa-architects-database": {
    "rowCount": 16123,
    "columnCount": 14,
    "fileSize": 1090453,
    "fileName": "USA-Architects-Database.xlsx"
  },
  "usa-auto-dealership-database": {
    "rowCount": 21369,
    "columnCount": 10,
    "fileSize": 1135779,
    "fileName": "USA-Auto-Dealership-Database.xlsx"
  },
  "usa-business-database-ak": {
    "rowCount": 25954,
    "columnCount": 11,
    "fileSize": 1575287,
    "fileName": "USA-Business-Database-AK.xlsx"
  },
  "usa-business-database-al": {
    "rowCount": 64500,
    "columnCount": 11,
    "fileSize": 4146998,
    "fileName": "USA-Business-Database-AL.xlsx"
  },
  "usa-business-database-ar": {
    "rowCount": 44402,
    "columnCount": 11,
    "fileSize": 2843210,
    "fileName": "USA-Business-Database-AR.xlsx"
  },
  "usa-business-database-az": {
    "rowCount": 119688,
    "columnCount": 11,
    "fileSize": 7387191,
    "fileName": "USA-Business-Database-AZ.xlsx"
  },
  "usa-business-database-co": {
    "rowCount": 108253,
    "columnCount": 11,
    "fileSize": 6701507,
    "fileName": "USA-Business-Database-CO.xlsx"
  },
  "usa-business-database-ct": {
    "rowCount": 67865,
    "columnCount": 11,
    "fileSize": 4339946,
    "fileName": "USA-Business-Database-CT.xlsx"
  },
  "usa-business-database-dc": {
    "rowCount": 39894,
    "columnCount": 11,
    "fileSize": 2296528,
    "fileName": "USA-Business-Database-DC.xlsx"
  },
  "usa-business-database-de": {
    "rowCount": 13847,
    "columnCount": 11,
    "fileSize": 852720,
    "fileName": "USA-Business-Database-DE.xlsx"
  },
  "usa-business-database-ga": {
    "rowCount": 198863,
    "columnCount": 11,
    "fileSize": 12710705,
    "fileName": "USA-Business-Database-GA.xlsx"
  },
  "usa-business-database-hi": {
    "rowCount": 34435,
    "columnCount": 11,
    "fileSize": 2144866,
    "fileName": "USA-Business-Database-HI.xlsx"
  },
  "usa-business-database-ia": {
    "rowCount": 68538,
    "columnCount": 11,
    "fileSize": 4239914,
    "fileName": "USA-Business-Database-IA.xlsx"
  },
  "usa-business-database-id": {
    "rowCount": 35651,
    "columnCount": 11,
    "fileSize": 2265116,
    "fileName": "USA-Business-Database-ID.xlsx"
  },
  "usa-business-database-il": {
    "rowCount": 274651,
    "columnCount": 11,
    "fileSize": 17804810,
    "fileName": "USA-Business-Database-IL.xlsx"
  },
  "usa-business-database-in": {
    "rowCount": 125835,
    "columnCount": 11,
    "fileSize": 8046883,
    "fileName": "USA-Business-Database-IN.xlsx"
  },
  "usa-business-database-ks": {
    "rowCount": 73808,
    "columnCount": 11,
    "fileSize": 4600962,
    "fileName": "USA-Business-Database-KS.xlsx"
  },
  "usa-business-database-ky": {
    "rowCount": 72436,
    "columnCount": 11,
    "fileSize": 4595960,
    "fileName": "USA-Business-Database-KY.xlsx"
  },
  "usa-business-database-la": {
    "rowCount": 61777,
    "columnCount": 11,
    "fileSize": 4018490,
    "fileName": "USA-Business-Database-LA.xlsx"
  },
  "usa-business-database-ma": {
    "rowCount": 187798,
    "columnCount": 11,
    "fileSize": 12368791,
    "fileName": "USA-Business-Database-MA.xlsx"
  },
  "usa-business-database-md": {
    "rowCount": 135307,
    "columnCount": 11,
    "fileSize": 8758094,
    "fileName": "USA-Business-Database-MD.xlsx"
  },
  "usa-business-database-me": {
    "rowCount": 37695,
    "columnCount": 11,
    "fileSize": 2397907,
    "fileName": "USA-Business-Database-ME.xlsx"
  },
  "usa-business-database-mi": {
    "rowCount": 162297,
    "columnCount": 11,
    "fileSize": 10604601,
    "fileName": "USA-Business-Database-MI.xlsx"
  },
  "usa-business-database-mn": {
    "rowCount": 143074,
    "columnCount": 11,
    "fileSize": 8989576,
    "fileName": "USA-Business-Database-MN.xlsx"
  },
  "usa-business-database-mo": {
    "rowCount": 125159,
    "columnCount": 11,
    "fileSize": 7973942,
    "fileName": "USA-Business-Database-MO.xlsx"
  },
  "usa-business-database-ms": {
    "rowCount": 34000,
    "columnCount": 11,
    "fileSize": 2163802,
    "fileName": "USA-Business-Database-MS.xlsx"
  },
  "usa-business-database-mt": {
    "rowCount": 17708,
    "columnCount": 11,
    "fileSize": 1109774,
    "fileName": "USA-Business-Database-MT.xlsx"
  },
  "usa-business-database-nc": {
    "rowCount": 133953,
    "columnCount": 11,
    "fileSize": 8733294,
    "fileName": "USA-Business-Database-NC.xlsx"
  },
  "usa-business-database-nd": {
    "rowCount": 13953,
    "columnCount": 11,
    "fileSize": 861870,
    "fileName": "USA-Business-Database-ND.xlsx"
  },
  "usa-business-database-ne": {
    "rowCount": 42402,
    "columnCount": 11,
    "fileSize": 2555951,
    "fileName": "USA-Business-Database-NE.xlsx"
  },
  "usa-business-database-nh": {
    "rowCount": 30154,
    "columnCount": 11,
    "fileSize": 1981635,
    "fileName": "USA-Business-Database-NH.xlsx"
  },
  "usa-business-database-nj": {
    "rowCount": 134449,
    "columnCount": 11,
    "fileSize": 8821631,
    "fileName": "USA-Business-Database-NJ.xlsx"
  },
  "usa-business-database-nm": {
    "rowCount": 37900,
    "columnCount": 11,
    "fileSize": 2387153,
    "fileName": "USA-Business-Database-NM.xlsx"
  },
  "usa-business-database-nv": {
    "rowCount": 67883,
    "columnCount": 11,
    "fileSize": 4145807,
    "fileName": "USA-Business-Database-NV.xlsx"
  },
  "usa-business-database-oh": {
    "rowCount": 217175,
    "columnCount": 11,
    "fileSize": 13720982,
    "fileName": "USA-Business-Database-OH.xlsx"
  },
  "usa-business-database-ok": {
    "rowCount": 59771,
    "columnCount": 11,
    "fileSize": 3744682,
    "fileName": "USA-Business-Database-OK.xlsx"
  },
  "usa-business-database-or": {
    "rowCount": 100416,
    "columnCount": 11,
    "fileSize": 6415159,
    "fileName": "USA-Business-Database-OR.xlsx"
  },
  "usa-business-database-pa": {
    "rowCount": 189668,
    "columnCount": 11,
    "fileSize": 12514325,
    "fileName": "USA-Business-Database-PA.xlsx"
  },
  "usa-business-database-ri": {
    "rowCount": 19947,
    "columnCount": 11,
    "fileSize": 1267144,
    "fileName": "USA-Business-Database-RI.xlsx"
  },
  "usa-business-database-sc": {
    "rowCount": 71283,
    "columnCount": 11,
    "fileSize": 4538313,
    "fileName": "USA-Business-Database-SC.xlsx"
  },
  "usa-business-database-sd": {
    "rowCount": 16536,
    "columnCount": 11,
    "fileSize": 1007235,
    "fileName": "USA-Business-Database-SD.xlsx"
  },
  "usa-business-database-tn": {
    "rowCount": 114246,
    "columnCount": 11,
    "fileSize": 7219996,
    "fileName": "USA-Business-Database-TN.xlsx"
  },
  "usa-business-database-tx": {
    "rowCount": 74583,
    "columnCount": 11,
    "fileSize": 4696851,
    "fileName": "USA-Business-Database-TX.xlsx"
  },
  "usa-business-database-ut": {
    "rowCount": 55668,
    "columnCount": 11,
    "fileSize": 3392977,
    "fileName": "USA-Business-Database-UT.xlsx"
  },
  "usa-business-database-va": {
    "rowCount": 183415,
    "columnCount": 11,
    "fileSize": 11590564,
    "fileName": "USA-Business-Database-VA.xlsx"
  },
  "usa-business-database-vt": {
    "rowCount": 19221,
    "columnCount": 11,
    "fileSize": 1198998,
    "fileName": "USA-Business-Database-VT.xlsx"
  },
  "usa-business-database-wa": {
    "rowCount": 128201,
    "columnCount": 11,
    "fileSize": 8032854,
    "fileName": "USA-Business-Database-WA.xlsx"
  },
  "usa-business-database-wi": {
    "rowCount": 99852,
    "columnCount": 11,
    "fileSize": 6280976,
    "fileName": "USA-Business-Database-WI.xlsx"
  },
  "usa-business-database-wv": {
    "rowCount": 8980,
    "columnCount": 11,
    "fileSize": 577728,
    "fileName": "USA-Business-Database-WV.xlsx"
  },
  "usa-business-database-wy": {
    "rowCount": 10149,
    "columnCount": 11,
    "fileSize": 614413,
    "fileName": "USA-Business-Database-WY.xlsx"
  },
  "usa-churches-database": {
    "rowCount": 22963,
    "columnCount": 10,
    "fileSize": 1379160,
    "fileName": "USA-Churches-Database.xlsx"
  },
  "usa-construction-development-database": {
    "rowCount": 87210,
    "columnCount": 12,
    "fileSize": 6500092,
    "fileName": "USA-Construction-Development-Database.xlsx"
  },
  "usa-consumer-data": {
    "rowCount": 294333,
    "columnCount": 12,
    "fileSize": 19452795,
    "fileName": "USA-Consumer-Data.xlsx"
  },
  "usa-consumer-database": {
    "rowCount": 273857,
    "columnCount": 10,
    "fileSize": 15899452,
    "fileName": "USA-Consumer-Database.xlsx"
  },
  "usa-consumer": {
    "rowCount": 148715,
    "columnCount": 11,
    "fileSize": 9323075,
    "fileName": "USA-Consumer.xlsx"
  },
  "usa-dentists-database": {
    "rowCount": 27981,
    "columnCount": 16,
    "fileSize": 2799999,
    "fileName": "USA-Dentists-Database.xlsx"
  },
  "usa-finance-and-money-professionals-database": {
    "rowCount": 105473,
    "columnCount": 11,
    "fileSize": 7136211,
    "fileName": "USA-Finance-and-Money-Professionals-Database.xlsx"
  },
  "usa-financial-planners-database": {
    "rowCount": 129660,
    "columnCount": 10,
    "fileSize": 7804281,
    "fileName": "USA-Financial-Planners-Database.xlsx"
  },
  "usa-hospitals-database": {
    "rowCount": 36033,
    "columnCount": 15,
    "fileSize": 3036204,
    "fileName": "USA-Hospitals-Database.xlsx"
  },
  "usa-insurance-database": {
    "rowCount": 55457,
    "columnCount": 13,
    "fileSize": 3315515,
    "fileName": "USA-Insurance-Database.xlsx"
  },
  "usa-investors-database": {
    "rowCount": 288006,
    "columnCount": 9,
    "fileSize": 13312705,
    "fileName": "USA-Investors-Database.xlsx"
  },
  "usa-loan-officers-database": {
    "rowCount": 110006,
    "columnCount": 9,
    "fileSize": 4888033,
    "fileName": "USA-Loan-Officers-Database.xlsx"
  },
  "usa-pharmaceutical-employees-database": {
    "rowCount": 39296,
    "columnCount": 4,
    "fileSize": 1322738,
    "fileName": "USA-Pharmaceutical-Employees-Database.xlsx"
  },
  "usa-realestate-investors-database": {
    "rowCount": 147647,
    "columnCount": 9,
    "fileSize": 7961551,
    "fileName": "USA-RealEstate-Investors-Database.xlsx"
  },
  "usa-restaurants-database": {
    "rowCount": 38462,
    "columnCount": 12,
    "fileSize": 2793894,
    "fileName": "USA-Restaurants-Database.xlsx"
  },
  "vietnam-consumer-database": {
    "rowCount": 6338,
    "columnCount": 6,
    "fileSize": 118233,
    "fileName": "Vietnam-Consumer-Database.xlsx"
  },
  "vietnam": {
    "rowCount": 303,
    "columnCount": 8,
    "fileSize": 32740,
    "fileName": "Vietnam.xlsx"
  },
  "yemen": {
    "rowCount": 280,
    "columnCount": 8,
    "fileSize": 30049,
    "fileName": "Yemen.xlsx"
  }
};

;
export { DATASET_META };

function slugFromFilename(fileName) {
  const withoutExt = fileName.replace(/\.[^/.]+$/, "");
  const cleaned = withoutExt
    .replace(/-sample$/i, "")
    .replace(/_sample$/i, "")
    .toLowerCase();
  return cleaned;
}

function titleFromSlug(slug) {
  return slug
    .split(/[-_]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function autoTagsFromSlugAndTitle(slug, title) {
  const tags = new Set();

  if (/usa|united-states|us\b/i.test(slug)) tags.add("USA");
  if (/uk|united-kingdom|britain|england/i.test(slug)) tags.add("UK");
  if (/uae|dubai|abu-dhabi/i.test(slug)) tags.add("UAE");
  if (/malaysia|kuala-lumpur/i.test(slug)) tags.add("Malaysia");
  if (/bangladesh|dhaka/i.test(slug)) tags.add("Bangladesh");
  if (/india|delhi|mumbai/i.test(slug)) tags.add("India");

  if (/email|lead|contact|list/i.test(slug + " " + title)) tags.add("B2B");
  if (/b2c/i.test(slug + " " + title)) tags.add("B2C");
  if (/saas/i.test(slug + " " + title)) tags.add("SaaS");
  if (/investor|fund|vc|angel/i.test(slug + " " + title)) {
    tags.add("Investors");
  }

  const firstWord = title.split(" ")[0];
  if (firstWord) tags.add(firstWord);

  return Array.from(tags);
}

export async function getDatasetFiles() {
  let files = [];
  try {
    files = await fs.promises.readdir(SAMPLE_DIR);
  } catch {
    return [];
  }

  const valid = files.filter((f) => /\.(xlsx?|csv)$/i.test(f));

  const items = await Promise.all(
    valid.map(async (fileName) => {
      const slug = slugFromFilename(fileName);
      const sampleUrl = `/uploads/sample/${encodeURIComponent(fileName)}`;

      let stats = null;
      try {
        stats = await fs.promises.stat(path.join(SAMPLE_DIR, fileName));
      } catch {
        // ignore
      }

      const autoTitle = titleFromSlug(slug);
      const meta = DATASET_META[slug] || {};

      const title = meta.title || autoTitle;
      const description = meta.description || "";
      const baseTags =
        Array.isArray(meta.tags) && meta.tags.length > 0
          ? meta.tags
          : autoTagsFromSlugAndTitle(slug, title);

      const fileExt = path.extname(fileName).replace(".", "").toUpperCase();
      const fileSize = stats?.size || null;
      const autoDescription =
        description ||
        `Campaign-ready contacts for ${title}. Cleaned, deduped, and delivered in ${fileExt || "XLSX"}.`;

      return {
        slug,
        fileName,
        sampleUrl,
        title,
        description: autoDescription,
        tags: baseTags,
        priceAmount: meta.priceAmount ?? null,
        currency: meta.currency || "USD",
        updatedAt: stats?.mtime || null,
        fileExt,
        fileSize,
      };
    })
  );

  // Newest files first by default
  items.sort((a, b) => {
    const ta = a.updatedAt ? a.updatedAt.getTime() : 0;
    const tb = b.updatedAt ? b.updatedAt.getTime() : 0;
    return tb - ta;
  });

  return items;
}
