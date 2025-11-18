let main=document.createElement('div')
let h1=document.createElement('h1')
let p=document.createElement('p')
let div=document.createElement('div')
let inp=document.createElement('input')
let btn=document.createElement('button')


h1.innerHTML="JavaScript Validation"
p.innerHTML="Please input a number between 1 and 10:"
btn.innerHTML="Submit"
div.style.display="flex"
div.style.gap="10px"
document.body.style.textAlign="center"
div.style.justifyContent='center'
main.style.width='30%'
main.style.margin='auto'
main.style.padding="40px"


btn.onclick=()=>{
    let p1=document.createElement('p')
    inp.value<=10 && inp.value>=1 ? (p1.innerHTML="Wellcome",main.style.border="5px solid green")  : (p1.innerHTML="Good Bye", main.style.border="5px solid red")
    main.append(p1)
}

document.body.append(main)
main.append(h1,p,div)
div.append(inp,btn)