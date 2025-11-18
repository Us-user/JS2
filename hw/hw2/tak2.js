let main=document.createElement('div')
let btn=document.createElement('button')
let inp=document.createElement('input')

main.style.display="flex"
main.style.justifyContent="center"
main.style.gap="14px"
inp.type="number"
btn.innerHTML="Нажми на меня"
inp.placeholder="Введите число!"
main.style.marginTop="50px"

btn.onclick=()=>{
    alert(inp.value*inp.value)
}

document.body.append(main)
main.append(btn,inp)