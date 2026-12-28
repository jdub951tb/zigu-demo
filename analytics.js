/* ZIGU privacy-first click tracking.
   - No cookies, no localStorage, no fingerprinting, no personal data.
   - Honors Do Not Track / Global Privacy Control.
   - Active: Umami Cloud (free) Website ID configured below, Dec 27, 2026. */
window.PD_ANALYTICS = window.PD_ANALYTICS || { umamiWebsiteId: "70ee4e28-dbe9-4b2a-9987-0fa537c6c122", umamiScript: "https://cloud.umami.is/script.js" };
(function(){
  var cfg=window.PD_ANALYTICS;
  if(!cfg.umamiWebsiteId) return;
  if(navigator.doNotTrack==="1"||window.doNotTrack==="1"||navigator.globalPrivacyControl) return;
  var s=document.createElement("script");s.defer=true;s.src=cfg.umamiScript;
  s.setAttribute("data-website-id",cfg.umamiWebsiteId);
  s.setAttribute("data-do-not-track","true");
  document.head.appendChild(s);
  function lang(){var p=location.pathname;return p.indexOf("/zh-tw")>-1?"zh-tw":(p.indexOf("/zh")>-1?"zh":"en");}
  function place(a){
    if(a.closest(".sticky-bar,.mobile-bar,[class*=sticky]"))return "sticky_bar";
    if(a.closest("footer"))return "footer";
    if(a.closest("#order"))return "order_section";
    if(a.closest("#menu"))return "menu";
    if(a.closest("header,nav"))return "header";
    if(a.closest("#visit"))return "visit";
    return "page";
  }
  function classify(a){
    var h=(a.getAttribute("href")||"").toLowerCase(), app=a.getAttribute("data-app-link")||"";
    if(h.indexOf("tel:")===0)return ["call_click","phone"];
    if(app==="fantuan"||h.indexOf("fantuan")>-1)return ["order_click","fantuan"];
    if(app==="hungrypanda"||h.indexOf("hungrypanda")>-1||h.indexOf("apps.apple.com")>-1||h.indexOf("play.google.com")>-1)return ["order_click","hungrypanda"];
    if(h.indexOf("maps.google")>-1)return ["directions_click","google_maps"];
    if(h.indexOf("instagram.com")>-1)return ["social_click","instagram"];
    if(h.indexOf("tiktok.com")>-1)return ["social_click","tiktok"];
    if(h==="#menu"||h.indexOf("#cat-")===0)return ["menu_click",h.replace("#","")];
    if(h==="#order")return ["order_section_click","order"];
    if(a.hasAttribute("hreflang"))return ["language_switch",a.getAttribute("hreflang")];
    if(h.indexOf("http")===0)return ["outbound_click",new URL(a.href).hostname];
    return null;
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]"); if(!a)return;
    var c=classify(a); if(!c||!window.umami)return;
    /* Only coarse, non-personal properties: destination category, placement, language. */
    window.umami.track(c[0],{destination:c[1],placement:place(a),language:lang()});
  },{capture:true,passive:true});
})();
