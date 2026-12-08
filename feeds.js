const SOURCES = [
  ["RTBF","Belgique","https://rss.rtbf.be/article/rss/highlight_rtbf_info.xml?source=internal"],
  ["RTL Info","Belgique","https://feeds.feedburner.com/rtlinfo/belgique"],
  ["Le Soir","Belgique","https://www.lesoir.be/rss2/9/cible_principale"],
  ["La Libre","Belgique","https://www.lalibre.be/arc/outboundfeeds/rss/section/belgique/?outputType=xml"],
  ["DH","Belgique","https://www.dhnet.be/arc/outboundfeeds/rss/section/actu/?outputType=xml"],
  ["L'Echo","Belgique","https://www.lecho.be/rss/top_stories.xml"],
  ["Franceinfo","France","https://www.francetvinfo.fr/titres.rss"],
  ["Le Monde","France","https://www.lemonde.fr/rss/une.xml"],
  ["Le Figaro","France","https://www.lefigaro.fr/rss"],
  ["BFMTV","France","https://www.bfmtv.com/rss/news-24-7/"],
  ["Libération","France","https://www.liberation.fr/arc/outboundfeeds/rss-all/?outputType=xml"],
  ["20 Minutes","France","https://www.20minutes.fr/feeds/rss-une.xml"]
];
const decode = s => (s||"").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
const tag = (xml,name) => { const m=xml.match(new RegExp("<"+name+"(?:\\s[^>]*)?>([\\s\\S]*?)</"+name+">","i")); return m?decode(m[1]):""; };
function parse(xml){
 const entries=[...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)].map(m=>m[2]);
 return entries.slice(0,35).map(x=>{
   let link=tag(x,"link");
   if(!link){const lm=x.match(/<link[^>]+href=["']([^"']+)/i);link=lm?lm[1]:"";}
   const title=tag(x,"title");
   const description=tag(x,"description")||tag(x,"summary")||tag(x,"content");
   const pubDate=tag(x,"pubDate")||tag(x,"published")||tag(x,"updated")||tag(x,"dc:date");
   return {title,link,description,pubDate};
 }).filter(x=>x.title&&x.link);
}
exports.handler=async()=>{
 const results=await Promise.all(SOURCES.map(async([name,country,url])=>{
   try{
     const response=await fetch(url,{headers:{"user-agent":"LeKiosqueRSS/1.0 (+news reader)","accept":"application/rss+xml, application/atom+xml, application/xml, text/xml"}});
     if(!response.ok)throw new Error("HTTP "+response.status);
     const xml=await response.text();
     const items=parse(xml);
     if(!items.length)throw new Error("Flux vide ou format non reconnu");
     return {name,country,items};
   }catch(e){return {name,country,error:e.message,items:[]};}
 }));
 return {statusCode:200,headers:{"content-type":"application/json; charset=utf-8","cache-control":"public, max-age=300"},body:JSON.stringify({feeds:results})};
};