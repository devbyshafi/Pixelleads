import {ImageResponse} from "next/og";
import {getPublishedDatasetBySlug} from "@/server/catalog/service.mjs";
import {countryName} from "@/lib/market.mjs";
export async function GET(request,{params}) {
  const dataset=await getPublishedDatasetBySlug((await params).slug,{includePreview:false});
  if(!dataset)return new Response(null,{status:404});
  const title=dataset.title.slice(0,100);
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",backgroundColor:"#092e25",backgroundImage:"radial-gradient(circle at 100% 10%,#176853,#092e25)",padding:"68px 78px",color:"#f5fff9",fontFamily:"sans-serif"}}>
    <div style={{display:"flex",fontSize:42,letterSpacing:"-2px"}}>PixelLeads</div>
    <div style={{display:"flex",flexDirection:"column"}}>
      <div style={{fontSize:26,color:"#9aeacb",marginBottom:18}}>{[countryName(dataset.country),dataset.industry,dataset.audience].filter(Boolean).join("   /   ")||"Dataset catalog"}</div>
      <div style={{display:"flex",fontSize:title.length>50?61:84,letterSpacing:"-3px",lineHeight:1.08,fontWeight:700}}>{title}</div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",borderTop:"1px solid #639989",paddingTop:26,fontSize:29}}>
      <span>{dataset.hasPreview?"Masked sample available":"Explore the listing"}</span><span>pixelleads.store</span>
    </div>
  </div>,{width:1200,height:630,headers:{"Cache-Control":"public, max-age=600"}});
}
