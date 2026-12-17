import React from "react";
export default function Image({src, alt, fill, preload, priority, sizes, style, ...props}: any) {
  return <img src={src} alt={alt} loading={preload || priority ? "eager" : "lazy"} decoding="async" style={fill ? {position:"absolute",width:"100%",height:"100%",inset:0,...style} : style} {...props} />;
}
