import test from "node:test";
import assert from "node:assert/strict";
import {datasetOffer} from "../src/lib/dataset-pricing.js";
import {countryIn,suggestMetadata,matches,searchTerms} from "../src/lib/market.mjs";
import {resultsQuery} from "../src/app/datasets/paths.js";

test("Country aliases and transposed search terms match by word",()=>{
  const hit=(input,title)=>matches(searchTerms(input),searchTerms(title));
  for(const query of ["USA Restaurants","restaurants us","United States restaurants"])assert.equal(hit(query,"USA-Restaurants-Database"),true);
  assert.equal(hit("UK","Ukraine-Business-Database"),false);
  assert.equal(hit("UK","United Kingdom"),true);
  assert.equal(hit("Viet Nam","Vietnam-02"),true);
  assert.equal(hit("real estate","USA-RealEstate-Investors-Database"),true);
  assert.equal(matches(searchTerms("fashoin"),searchTerms("USA Fashion"),true),true);
  assert.equal(countryIn("North-Korea-Business-Database"),"KP");
  assert.equal(countryIn("USA-Business-Database-GA"),"US");
  assert.equal(countryIn("Korea"),"");
});
test("Catalog label edits cannot reprice an assigned group",()=>{
  const dataset={title:"Finance B2B",tags:["crypto"],currentVersionId:"v",pricingGroup:"Standard",
    pricingTier:{group:"Standard",quantities:[25000,100000,250000],amountCents:[7500,30000,75000]}};
  assert.equal(datasetOffer(dataset).options[0].amount,75);
  assert.deepEqual(datasetOffer({...dataset,title:"A different name",tags:[]}),datasetOffer(dataset));
  const changed={...dataset,pricingTier:{...dataset.pricingTier,amountCents:[7550,30050,75050]}};
  assert.equal(datasetOffer(changed).options[1].amount,300.5);
});
test("Metadata only uses safe headings and never infers verification",()=>{
  const output=suggestMetadata({title:"USA-Business-Database-TX",sampleColumns:["City","Unknown label","example@fake.invalid"],currentVersion:{columnCount:3,sampleFileId:"v",rowCount:500}});
  assert.equal(output.displayName,"USA Business Database · Texas");
  assert.equal(output.audience,"B2B");
  assert.match(output.description,/500-row/);
  assert.doesNotMatch(output.description,/verified|unknown|fake|@/i);
});
test("Country and budget survive catalog round trips with unrelated parameters dropped",()=>{
  const p=new URLSearchParams(resultsQuery({country:"US",budget:"75",industry:"Fashion",format:"XLSX",sort:"name",page:2,key:"private"}));
  assert.deepEqual(Object.fromEntries(p),{country:"US",budget:"75",industry:"Fashion",format:"XLSX",sort:"name",page:"2"});
});
