// Geographic aliases are whole tokens. In particular "uk" must never match "Ukraine".
const iso = "AF AL DZ AO AR AU AT AZ BH BD BE BO BW BR BN BG CM CA CL CN CO CR HR CY CZ DK DO EC EG EE ET FI FR GE DE GH GR GT HT HK HU IS IN ID IR IE IL IT JM JP JO KZ KW LB LY LT LU MO MY MV MT MU MX MD MA NA NL NZ NG KP NO OM PK PA PE PH PL PT PR QA RU SA RS SG SI ZA KR ES LK SE CH SY TW TH TN TR TM AE GB US UA UY VN YE PS KE NE NP DO SK TZ UG ES IT BA BY UZ MM PK LR LK LT KW".split(" ");
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
export const countries = Object.fromEntries([...new Set(iso)].map(code=>[code,({HK:"Hong Kong",MO:"Macao",PS:"Palestine",TR:"Turkey"})[code] || regionNames.of(code)]));
export const countryName = code => Object.hasOwn(countries,code) ? countries[code] : "";
export function slugOf(text) { return words(text).replaceAll(" ","-"); }
export function words(s) { return String(s || "").normalize("NFD").replace(/\p{Mark}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(); }
const aliases = { "united states of america":"US","new york":"US",usa:"US",us:"US","u s a":"US","u s":"US",uk:"GB","u k":"GB",britain:"GB","great britain":"GB",uae:"AE","viet nam":"VN","czech republic":"CZ",turkey:"TR", "dubailand":"AE", "saudiarab":"SA", "austraila":"AU", "camerun":"CM", belgio:"BE", brasile:"BR", indoneshia:"ID",jamaika:"JM",netherland:"NL",paesibassi:"NL",macao:"MO",palestine:"PS" };
const names = Object.entries({...Object.fromEntries(Object.entries(countries).map(([code,name])=>[words(name),code])),...aliases}).sort((a,b)=>b[0].length-a[0].length);
export function countryIn(text) {
  const q = " "+words(text)+" ";
  return names.find(([name])=>q.includes(" "+name+" "))?.[1] || "";
}
const sectors = [
  [/bank|banking/,"Banking"],[/crypto|coinbase|bitcoin/,"Cryptocurrency"],[/real estate|dubailand/,"Real estate"],
  [/fashion/,"Fashion"],[/restaurant/,"Restaurants"],[/doctor|medicare|dentist|hospital|pharma/,"Healthcare"],
  [/mobile|icloud/,"Technology"],[/architect|construction/,"Construction"],[/insurance/,"Insurance"],
  [/finance|financial|investor|loan|payday|debt/,"Finance"],[/dealership/,"Automotive"],
  [/churches/,"Religion"],[/executive/,"Executives"],[/business|\bb2b\b/,"Business"],[/consumer|\bb2c\b/,"Consumer"]
];
const states = Object.fromEntries("AK:Alaska|AL:Alabama|AR:Arkansas|AZ:Arizona|CA:California|CO:Colorado|CT:Connecticut|DC:Washington DC|DE:Delaware|FL:Florida|GA:Georgia|HI:Hawaii|IA:Iowa|ID:Idaho|IL:Illinois|IN:Indiana|KS:Kansas|KY:Kentucky|LA:Louisiana|MA:Massachusetts|MD:Maryland|ME:Maine|MI:Michigan|MN:Minnesota|MO:Missouri|MS:Mississippi|MT:Montana|NC:North Carolina|ND:North Dakota|NE:Nebraska|NH:New Hampshire|NJ:New Jersey|NM:New Mexico|NV:Nevada|NY:New York|OH:Ohio|OK:Oklahoma|OR:Oregon|PA:Pennsylvania|RI:Rhode Island|SC:South Carolina|SD:South Dakota|TN:Tennessee|TX:Texas|UT:Utah|VA:Virginia|VT:Vermont|WA:Washington|WI:Wisconsin|WV:West Virginia|WY:Wyoming".split("|").map(s=>s.split(":")));
function cleanTitle(value) {
  return String(value).replace(/USA-Business-Database-([A-Z]{2})/,(_,state)=>"USA Business Database · "+(states[state] || state))
    .replace(/T-Mobile/gi,"T‑Mobile").replace(/-(?!\d{2}$)/g," ").replace(/RealEstate/g,"Real Estate")
    .replace(/(\S)\(/g,"$1 (").replace(/\s+/g," ").trim().replace(/^palestine$/i,"Palestine");
}
export function suggestMetadata(dataset) {
  const title=String(dataset.title || "").trim();
  const displayName=dataset.displayName || cleanTitle(title);
  const country=dataset.country || countryIn(title);
  const text=words(displayName);
  const industry=dataset.industry || sectors.find(([test])=>test.test(text))?.[1] || "";
  const audience=dataset.audience || (/\b(b2b|business|restaurants|hospitals|dealership|executives)\b/.test(text) ? "B2B" : /\b(b2c|consumer)\b/.test(text) ? "B2C" : "");
  const version=dataset.currentVersion || dataset.version;
  const count=version?.columnCount || dataset.fields;
  const headings=(dataset.sampleColumns || []).filter(k=>/^(country|city|state|region|job title|company|postal code|industry|name|website|email|phone|category|language|address|province|department|occupation|gender|sector)$/i.test(k)).slice(0,4);
  const columns=headings.length ? ", including "+headings.join(", ") : "";
  const summary=count ? "The sample has "+count+(count===1?" field":" fields")+columns+"." : "Check the available fields before ordering.";
  const description=displayName+". "+summary+" "+(version?.sampleFileId && version.rowCount ? "Preview the structure of the "+Number(version.rowCount).toLocaleString("en-US")+"-row sample, then choose your order quantity." : "Choose a record quantity to see the full price.");
  return { displayName,country,industry,audience,description };
}
export function searchTerms(value){
  let q=" "+words(String(value || "").replace(/realestate/ig,"real estate"))+" ";
  for(const [name,code] of names) if(q.includes(" "+name+" ")) q=q.replaceAll(" "+name+" "," geo"+code.toLowerCase()+" ");
  return [...new Set(q.trim().split(/\s+/).filter(Boolean))];
}
function oneEdit(a,b){
  if (a.length < 5 || Math.abs(a.length-b.length)>1 || a.startsWith("geo")) return false;
  let i=0,j=0,d=0;
  while(i<a.length && j<b.length){
    if(a[i]===b[j]){i++;j++;continue;}
    if(++d>1) return false;
    if(a.length===b.length && a[i]===b[j+1] && a[i+1]===b[j]){i+=2;j+=2;continue;}
    if(a.length>=b.length)i++;
    if(b.length>=a.length)j++;
  }
  return d+a.length-i+b.length-j<=1;
}
export function matches(terms,tokens,loose=false) {
  return terms.every(term=>tokens.some(s=>s===term || (term.length>2 && !term.startsWith("geo") && s.startsWith(term)) || (loose && oneEdit(term,s))));
}
