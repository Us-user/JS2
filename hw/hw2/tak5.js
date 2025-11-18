let main=document.createElement('div')
let img=document.createElement('img')
let btn=document.createElement('button')
let cnt=1

img.src='https://www.w3schools.com/js/pic_bulboff.gif'
btn.innerHTML="On/Off"
img.style.display="block"
main.style.textAlign='center'
img.style.margin='auto'
main.style.marginTop='100px'
btn.style.marginTop='20px'
btn.style.padding='6px 20px'
btn.style.background='#d72929ff'
btn.style.color='white'
btn.style.border='none'
btn.style.borderRadius='28px'


btn.onclick=()=>{
    cnt++
    cnt%2==0 ? [img.src='https://www.w3schools.com/js/pic_bulbon.gif', btn.style.background='#519b2eff'] : [img.src='https://www.w3schools.com/js/pic_bulboff.gif', btn.style.background='#d72929ff']
}

document.body.append(main)
main.append(img,btn)