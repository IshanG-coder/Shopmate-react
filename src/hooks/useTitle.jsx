import { useEffect } from "react";

export const useTitle = (title) => {

  useEffect(()=>{
       document.title=`${title} | IG Store`
  },[title]);

  return null;
}
