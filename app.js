
const tabs = ["home","smallcaps","scripts","admin"];

function showTab(id){
tabs.forEach(t=>{
document.getElementById(t).classList.remove("active");
});
document.getElementById(id).classList.add("active");
}

const map = {
a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ꜰ",g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",
k:"ᴋ",l:"ʟ",m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",s:"s",t:"ᴛ",
u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",y:"ʏ",z:"ᴢ",
A:"ᴀ",B:"ʙ",C:"ᴄ",D:"ᴅ",E:"ᴇ",F:"ꜰ",G:"ɢ",H:"ʜ",I:"ɪ",J:"ᴊ",
K:"ᴋ",L:"ʟ",M:"ᴍ",N:"ɴ",O:"ᴏ",P:"ᴘ",Q:"ǫ",R:"ʀ",S:"s",T:"ᴛ",
U:"ᴜ",V:"ᴠ",W:"ᴡ",X:"x",Y:"ʏ",Z:"ᴢ",
"ą":"ą","ć":"ć","ę":"ę","ł":"ł","ń":"ń","ó":"ó","ś":"ś","ż":"ż","ź":"ź"
};

function convert(){
let text=document.getElementById("inputText").value;
let out="";
for(let c of text){
out+=map[c]||c;
}
document.getElementById("output").innerText=out;
}

function addScript(){
let name=document.getElementById("scriptName").value;
let content=document.getElementById("scriptContent").value;
let div=document.createElement("div");
div.innerHTML="<h3>"+name+"</h3><pre>"+content+"</pre>";
document.getElementById("scriptList").appendChild(div);
}

// hidden admin (CTRL+SHIFT+A + password)
let adminPass="zyro123";

document.addEventListener("keydown",function(e){
if(e.ctrlKey && e.shiftKey && e.key==="A"){
let p=prompt("Admin password:");
if(p===adminPass){
showTab("admin");
}else{
alert("Nope");
}
}
});
