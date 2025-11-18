let div=document.querySelector("#div")

let d1=document.createElement("div")
let img=document.createElement("img")
let h1=document.createElement("h1")
let p1=document.createElement("p")
let p2=document.createElement("p")
let p3=document.createElement("p")
let p4=document.createElement("p")
let p5=document.createElement("p")
let dd=document.createElement("div")
let a1=document.createElement("a")
let a2=document.createElement("a")
let a3=document.createElement("a")


img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmXEIs96zluCxRCWlDad1d9G75WlcQiaw_sg&s"
h1.innerHTML="Name: Prasuna Smith"
p1.innerHTML="Job Title: Marketing"
p2.innerHTML="Department: Design"
p3.innerHTML="Office Phone: +0987654321"
p4.innerHTML="Mobile: +0987654321"
p5.innerHTML="Email: leana@example.com"
dd.style.display="flex"
dd.style.gap="18px"
a1.innerHTML="LinKedin"
a2.innerHTML="Instagram"
a3.innerHTML="TikTok"
a1.href=""
a2.href=""
a3.href=""
d1.style.background="gray"
d1.style.width="400px"
d1.style.borderRadius="40px"
d1.style.display="flex"
d1.style.flexDirection="column"
d1.style.padding="30px"
d1.style.alignItems="center"
img.style.borderRadius="50%"


div.append(d1)
dd.append(a1,a2,a3)
d1.append(img,h1,p1,p2,p3,p4,p5,dd)