let main=document.createElement('div')
let h1=document.createElement('h1')
let inp=document.createElement('input')
let btn=document.createElement('button')





main.style.textAlign="center"
main.style.width='25%'
main.style.margin="auto"
main.style.background='#00FFFF'
main.style.padding='10px'
h1.innerHTML='Factoril Calculator'
inp.type="number"
inp.placeholder="put number"
btn.innerHTML='solve'
inp.style.width='60%'
inp.style.padding='8px'
btn.style.width='65%'
btn.style.padding='8px'
btn.style.marginTop="20px"


btn.onclick=()=>{
    let q=inp.value
    let p=document.createElement('p')
    let sum=1
    for(let i=1;i<=q;i++){
        sum*=i
    }
    p.innerHTML=sum
    main.append(p)
}


document.body.append(main)
main.append(h1,inp,btn)