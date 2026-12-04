import WakppopNews, {newsMetadata} from "@/components/WakppopNews";
import {wakppopNews} from "@/lib/wakppop-news";
import {notFound} from "next/navigation";
export const dynamicParams=false;
export function generateStaticParams(){return wakppopNews.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!wakppopNews.some(p=>p.slug===slug))notFound();return newsMetadata("ja",slug);}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!wakppopNews.some(p=>p.slug===slug))notFound();return <WakppopNews locale="ja" slug={slug}/>;}
