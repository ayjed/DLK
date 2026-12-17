import React from "react";
export default function Link({href, children, scroll, onNavigate, prefetch, replace, ...props}: any) {
  return <a href={href} {...props}>{children}</a>;
}
