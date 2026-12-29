const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),
http=require("node:http"),{
  chromium
}
=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/signature-fold-press-studio/",
known=new Set(fs.readdirSync(root,{
  recursive:true
}).filter(f=>fs.statSync(path.join(root,f)).isFile())),mime={
  ".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",
  ".xml":"application/xml",".txt":"text/plain"
};
const server=http.createServer((req,res)=>{
  let u=new URL(req.url,"http://localhost"),file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  let ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{
    "Content-Type":mime[path.extname(file)]||"text/plain"
  });
  res.end(fs.readFileSync(path.join(root,file)));
});
async function fit(page,width,motion){
  const f=await page.evaluate(()=>({
    ok:document.documentElement.scrollWidth<=innerWidth,viewport:innerWidth,
    scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll("body *")].filter(e=>{
      let r=e.getBoundingClientRect();
      return r.width>0&&r.height>0&&r.right>innerWidth+.5;
    }).slice(0,10).map(e=>({
      tag:e.tagName,id:e.id,cls:e.getAttribute("class"),right:Math.round(e.getBoundingClientRect().right)
    }))
  }));
  assert.equal(f.ok,true,"Viewport "+width+" "+motion+" "+JSON.stringify(f));
}
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({
    viewport:{
      width,height:850
    },hasTouch:width<=390,reducedMotion:motion
  }),page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  for(const route of ["","work.html","method.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);
    assert.equal(await page.locator("main h1").count(),1);
    await fit(page,width,motion);
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  const l=id=>page.locator("#"+id),read=id=>l(id).textContent();
  await page.locator("#rows tr").first().waitFor();
  async function pair(a,b){
    assert.equal(await l("left").getAttribute("data-page"),String(a));
    assert.equal(await l("right").getAttribute("data-page"),String(b));
    assert.equal(await read("left-number"),String(a));
    assert.equal(await read("right-number"),String(b));
  }
  await pair(12,1);
  assert.equal(await read("coverage"),"12 / 12");
  assert.equal(await page.locator("#rows tr").count(),3);
  await l("flip").click();
  await pair(2,11);
  await l("pair").selectOption({
    value:"3"
  });
  await pair(6,7);
  await l("lookup").selectOption({
    value:"12"
  });
  assert.ok((await read("location")).includes("sheet 1 / front / left"));
  await l("count").focus();
  await page.keyboard.press("Home");
  await pair(6,7);
  assert.equal(await read("pages"),"12");
  const apply=page.getByRole("button",{
    name:"Apply count"
  });
  if(width<=390)await apply.tap();
  else await apply.click();
  await pair(2,3);
  assert.equal(await read("pages"),"4");
  assert.equal(await read("coverage"),"4 / 4");
  assert.equal(await read("history"),"1");
  assert.equal(await l("pair").inputValue(),"1");
  assert.equal(await l("lookup").inputValue(),"4");
  await l("mode").selectOption({
    value:"reading"
  });
  await pair(1,2);
  assert.ok(await l("flip").isDisabled());
  await l("pair").selectOption({
    value:"2"
  });
  await pair(3,4);
  await l("undo").click();
  assert.equal(await l("count").inputValue(),"12");
  await pair(3,4);
  assert.equal(await read("coverage"),"12 / 12");
  await l("reset").click();
  await pair(12,1);
  assert.equal(await read("history"),"0");
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"work.html")).status(),200);
  await page.getByRole("link",{
    name:"Explore twenty-four-page study ↗"
  }).click();
  await page.waitForURL("**/bench.html#twentyfour");
  await page.locator('#left[data-page="24"]').waitFor();
  await pair(24,1);
  assert.equal(await page.locator("#rows tr").count(),6);
  assert.equal(await read("coverage"),"24 / 24");
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH,headless:true,args:["--no-sandbox"]
  });
  try{
    for(let width of [1280,768,390,320])for(let motion of ["reduce","no-preference"])await journey(browser,
    "http://127.0.0.1:"+server.address().port+prefix,width,motion);
  }
  finally{
    await browser.close();
    server.close();
  }
})().catch(e=>{
  console.error(e);
  server.close();
  process.exitCode=1;
});
