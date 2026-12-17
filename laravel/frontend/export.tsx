import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { Header } from "@/components/layout/Header";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart";
import { Hero } from "@/components/home/Hero";
import { CategoryStack } from "@/components/home/CategoryStack";
import { ManufacturingBanner } from "@/components/home/ManufacturingBanner";
import About from "@/app/about-us/page";
import Factory from "@/app/factory/page";
import Privacy from "@/app/privacy-policy/page";
import Terms from "@/app/term-conditions/page";
import Account from "@/app/my-account/page";
import Tracking from "@/app/order-tracking/page";
import { PUBLISHED_PRODUCTS } from "@/data/products";
import { CATEGORY_TREE } from "@/data/categories";
import { PRESS_POSTS } from "@/data/press";
import { COLLECTIONS } from "@/data/collections";
import { SITE_INFO, SUPPORT_CONTACTS } from "@/data/site";

async function run() {
  const target = process.cwd() + "/laravel/resources/views/generated";
  mkdirSync(target, {recursive: true});
  const write = (name: string, component: React.ReactNode) => writeFileSync(target + "/" + name + ".blade.php", renderToStaticMarkup(component));
  write("header", <><UtilityBar/><div id="dlk-header" style={{display:"contents"}}><CartProvider><Header/></CartProvider></div></>);
  write("footer", await Footer());
  write("home", <main><Hero/><div id="dlk-category-stack" style={{display:"contents"}}><CategoryStack/></div><ManufacturingBanner/></main>);
  write("about", <About/>);
  write("factory", <Factory/>);
  write("privacy", <Privacy/>);
  const privacyPath = target + "/privacy.blade.php";
  const privacy = readFileSync(privacyPath, "utf8").replace(
    "When you submit a website enquiry, our email delivery provider processes the details needed to deliver it.",
    "When you submit a website enquiry, DLK stores it for our staff to review. If email notifications are enabled, our mail service processes those details to deliver the notification."
  );
  writeFileSync(privacyPath, privacy);
  write("terms", <Terms/>);
  write("account", <Account/>);
  write("tracking", <Tracking/>);
  writeFileSync("laravel/database/seed-data/catalogue.json", JSON.stringify({products:PUBLISHED_PRODUCTS,categories:CATEGORY_TREE,posts:PRESS_POSTS,collections:COLLECTIONS,site:SITE_INFO,contacts:SUPPORT_CONTACTS},null,2));
}
run().catch(error => { console.error(error);process.exitCode=1; });
