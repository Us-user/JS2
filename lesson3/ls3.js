
let hh1=document.createElement('h1')
let div=document.createElement("div")
let main=document.createElement('div')
let div1=document.createElement('button')
let div2=document.createElement('button')
let div3=document.createElement('button')
let p=document.createElement('p')

cnt=0


document.body.style.textAlign="center"
hh1.style.textAlign="center"
div.style.display="flex"
div.style.gap="28px"
div1.innerHTML='+'
div1.style.background="green"
div1.style.color="white"
div2.innerHTML='reset'
div2.style.background="black"
div2.style.color="white"
div3.innerHTML='-'
div3.style.background="red"
div3.style.color="white"
div1.style.padding="10px"
div2.style.padding="10px"
div3.style.padding="10px"
div1.style.paddingLeft="28px"
div1.style.paddingRight="28px"
div2.style.paddingLeft="28px"
div2.style.paddingRight="28px"
div3.style.paddingLeft="28px"
div3.style.paddingRight="28px"
div1.style.fontSize="30px"
div2.style.fontSize="30px"
div3.style.fontSize="30px"
div.style.justifyContent="center"
p.style.fontSize="30px"
main.style.border="5px solid white"


div1.onclick=()=>{
    cnt++
    if(cnt>0){
        main.style.border="5px solid green"
    }
    else if(cnt<0){
        main.style.border="5px solid red"
    }
    else{
        document.body.style.border="5px solid white"
    }
    p.innerHTML=cnt
}
div2.onclick=()=>{
    cnt=0
    if(cnt>0){
        document.body.style.border="5px solid green"
    }
    else if(cnt<0){
        document.body.style.border="5px solid red"
    }
    else{
        document.body.style.border="5px solid white"
    }
    p.innerHTML=cnt
}
div3.onclick=()=>{
    cnt--
    if(cnt>0){
        document.body.style.border="5px solid green"
    }
    else if(cnt<0){
        document.body.style.border="5px solid red"
    }
    else{
        document.body.style.border="5px solid white"
    }
    p.innerHTML=cnt
}



document.body.append(hh1)
document.body.append(main)
main.append(div)
div.append(div1,div2,div3)
document.body.append(p)





