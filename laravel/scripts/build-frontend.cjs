const esbuild = require("esbuild");
const path = require("node:path");
const fs = require("node:fs");
const root = path.resolve(__dirname, "../..");
process.chdir(root);
const alias = {
  "next/link": path.join(root,"laravel/frontend/link.tsx"),
  "next/image": path.join(root,"laravel/frontend/image.tsx"),
  "next/navigation": path.join(root,"laravel/frontend/navigation.ts")
};
(async () => {
  const build = await esbuild.build({entryPoints:["laravel/frontend/export.tsx"],bundle:true,platform:"node",format:"cjs",jsx:"automatic",packages:"external",alias,write:false,tsconfig:"tsconfig.json"});
  const Module = require("node:module");
  const mod = new Module(path.join(root,"laravel/frontend/export.cjs"),module);
  mod.filename = path.join(root,"laravel/frontend/export.cjs");
  mod.paths = Module._nodeModulePaths(root);
  mod._compile(build.outputFiles[0].text,mod.filename);
  await esbuild.build({entryPoints:["laravel/frontend/app.tsx"],bundle:true,platform:"browser",jsx:"automatic",alias:{...alias,"@/lib/product-service":path.join(root,"laravel/frontend/search.ts")},define:{"process.env.NODE_ENV":'"production"',"process.env.NEXT_PUBLIC_CONTACT_EMAIL":'"dlkcs.info@gmail.com"'},minify:true,outfile:"laravel/public/assets/site.js",tsconfig:"tsconfig.json"});
  fs.cpSync("public/images","laravel/public/images",{recursive:true});
  const { compile, optimize } = require("@tailwindcss/node");
  const { Scanner } = require("@tailwindcss/oxide");
  const css = await compile(fs.readFileSync("src/app/globals.css","utf8"),{base:root,from:path.join(root,"src/app/globals.css"),onDependency() {}});
  const scanner = new Scanner({sources:[{base:root,pattern:"src/**/*.{ts,tsx}",negated:false},{base:root,pattern:"laravel/resources/views/**/*.blade.php",negated:false}]});
  const output = fs.readFileSync("laravel/frontend/fonts.css","utf8") + css.build(scanner.scan()) + fs.readFileSync("laravel/frontend/site-extra.css","utf8");
  fs.writeFileSync("laravel/public/assets/site.css",optimize(output,{minify:true}).code);
})().catch(error => { console.error(error);process.exitCode=1; });
