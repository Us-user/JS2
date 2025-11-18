let main=document.createElement('div')
let div=document.createElement('div')
let inp1=document.createElement('input')
let inp2=document.createElement('input')
let btn=document.createElement('button')
let q=document.createElement('p')
let dd=document.createElement('div')

main.style.width="60%"
main.style.margin="auto"
div.style.display="flex"
inp1.placeholder="number"
inp2.placeholder="number"
inp1.type="number"
inp2.type="number"
div.style.gap="18px"
div.style.justifyContent="center"
btn.innerHTML="Check"
main.style.textAlign='center'
main.style.marginTop="60px"
main.style.paddingTop="60px"
inp1.style.padding="5px"
dd.style.display="flex"
dd.style.gap="16px"
dd.style.justifyContent="center"
q.style.fontSize='24px'

btn.onclick=()=>{
    let qq=Math.max(+(inp1.value),+(inp2.value))
    q.innerHTML=`The big number is: ${qq}`
    main.style.border="3px solid green"
}

document.body.append(main)
main.append(div)
div.append(inp1,inp2,btn)
main.append(dd)
dd.append(q)