"use client";
import { useEffect } from "react";
export function ServiceWorker(){useEffect(()=>{if("serviceWorker" in navigator&&process.env.NODE_ENV==="production"){navigator.serviceWorker.register("/service-worker.js").catch(()=>undefined);}},[]);return null;}