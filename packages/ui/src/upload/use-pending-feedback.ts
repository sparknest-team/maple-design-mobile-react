"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useCallback,useRef,useState} from "react";

export function usePendingFeedback() {
  const generation=useRef<object>({});
  const active=useRef(true);
  const [count,setCount]=useState(0);
  useLayoutEffect(()=>{
    active.current=true;
    setCount(0);
    return ()=>{active.current=false;generation.current={};};
  },[]);
  const cancel=useCallback(()=>{
    generation.current={};
    if(active.current)setCount(0);
  },[]);
  const track=useCallback(<T,>(invoke:()=>T | PromiseLike<T>):T | Promise<T>=>{
    const ticket=generation.current;
    const value=invoke();
    if (!value || typeof (value as PromiseLike<T>).then!=="function") return value as T;
    const current=()=>active.current && generation.current===ticket;
    if(current()) setCount(n=>n+1);
    return Promise.resolve(value).finally(()=>{
      if(current()) setCount(n=>n-1);
    });
  },[]);
  return {pending:count>0,cancel,track};
}
