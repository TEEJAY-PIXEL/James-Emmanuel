import type { Metadata } from "next";
import about from "@/data/about.json";
export const base = "https://www.jamesemmanuel.site";
export const personId = base + "/#person";
export const websiteId = base + "/#website";
export const name = "James Emmanuel";
export const jobTitle = "Google Ecosystem Specialist & eCommerce Consultant";
export const description = "James Emmanuel is a Google Ecosystem Specialist and eCommerce Consultant helping businesses resolve Google Merchant Center suspensions, optimize Google Ads and improve online visibility.";
export const profiles = [
 {name:"LinkedIn",url:"https://www.linkedin.com/in/tee-jay-342g5"},
 {name:"Upwork",url:"https://www.upwork.com/freelancers/~01df1fa08cbbe1786f"},
 {name:"Instagram",url:"https://www.instagram.com/jamesemmanuel4.453/"},
 {name:"Fiverr",url:"https://www.fiverr.com/layinka_james/"}
];
export const expertise = ["Google Merchant Center recovery","Misrepresentation and suspension resolution","Google Ads","Google Analytics 4","Google Tag Manager","Google Business Profile","Google Search Console","Shopify","eCommerce development"];
export const person = {"@type":"Person","@id":personId,name,jobTitle,url:base+"/about",image:about.photo,description,homeLocation:{"@type":"Place",name:"Lagos, Nigeria"},knowsAbout:expertise,sameAs:profiles.map(p=>p.url)};
export const website = {"@type":"WebSite","@id":websiteId,url:base+"/",name, publisher:{"@id":personId}};
export function pageSchema(path:string,title:string,profile=false){return {"@type":profile?"ProfilePage":"WebPage","@id":base+path+"#webpage",url:base+path,name:title,isPartOf:{"@id":websiteId},about:{"@id":personId},...(profile?{mainEntity:{"@id":personId}}:{})};}
export function breadcrumbs(items:{name:string,path:string}[]){return {"@type":"BreadcrumbList",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,item:base+item.path}))};}
export function pageMetadata(path:string,title:string,desc:string):Metadata{return {title:{absolute:title},description:desc,alternates:{canonical:base+path},openGraph:{type:"website",siteName:name,url:base+path,title,description:desc,images:[{url:about.photo,alt:about.photoAlt}]},twitter:{card:"summary_large_image",title,description:desc,images:[about.photo]}};}
