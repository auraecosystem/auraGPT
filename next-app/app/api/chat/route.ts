import { NextRequest } from "next/server";
import { isValidMessages } from "@/lib/validation";
export const runtime="nodejs"; export const maxDuration=60;
export async function POST(request:NextRequest){
 if(process.env.NODE_ENV==="production"){const expected=process.env.CHAT_ACCESS_TOKEN;const supplied=request.headers.get("authorization")?.replace(/^Bearer\s+/i,"");if(!expected||!supplied||supplied!==expected)return Response.json({error:"Chat access is not configured or authorized."},{status:401});}
 const apiKey=process.env.OPENAI_API_KEY;if(!apiKey)return Response.json({error:"The AI provider is not configured on the server."},{status:503});
 let body:unknown;try{body=await request.json();}catch{return Response.json({error:"Request body must be valid JSON."},{status:400});}
 const messages=(body as {messages?:unknown})?.messages;if(!isValidMessages(messages))return Response.json({error:"Provide 1–20 valid user/assistant messages (maximum 12,000 characters each)."},{status:400});
 try{const upstream=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-5-mini",instructions:"You are GPT-5 mini, a helpful, clear and thoughtful AI assistant. Be accurate, explain uncertainty, and never claim actions you have not performed.",input:messages.map(message=>({role:message.role,content:[{type:"input_text",text:message.content}]})),stream:true}),signal:request.signal,cache:"no-store"});
 if(!upstream.ok){const detail=await upstream.json().catch(()=>({}));console.error("OpenAI Responses API error",upstream.status,detail?.error?.type||"unknown");return Response.json({error:"The AI provider rejected the request. Check provider configuration and usage limits."},{status:upstream.status>=500?502:upstream.status});}
 return new Response(upstream.body,{status:200,headers:{"Content-Type":"text/event-stream; charset=utf-8","Cache-Control":"no-cache, no-transform","X-Accel-Buffering":"no"}});
 }catch(error){if(error instanceof Error&&error.name==="AbortError")return new Response(null,{status:499});console.error("Chat route failed",error instanceof Error?error.name:"unknown");return Response.json({error:"Unable to connect to the AI provider."},{status:502});}
}