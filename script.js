function build(){
  var g=function(id){var e=document.getElementById(id);return e?e.value.trim():"";};
  var part=g("part"), msg=document.getElementById("msg");
  if(!part){ msg.textContent="Enter a part number or description first."; document.getElementById("part").focus(); return null; }
  msg.textContent="";
  var prod=document.body.getAttribute("data-product");
  var head=prod?("Parts request\nProduct: "+prod+"\nBrand: "+g("brand")):("Parts request\nFor: "+g("brand"));
  return head+"\nMachine: "+g("model")+"\nPart: "+part+"\nQuantity: "+g("qty");
}
var wa=document.getElementById("wa"), ml=document.getElementById("mail");
if(wa) wa.addEventListener("click",function(){var t=build();if(!t)return;window.open("https://wa.me/"+SHOP_PHONE+"?text="+encodeURIComponent(t),"_blank","noopener");});
if(ml) ml.addEventListener("click",function(){var t=build();if(!t)return;window.location.href="mailto:"+SHOP_EMAIL+"?subject="+encodeURIComponent("Parts request")+"&body="+encodeURIComponent(t);});
