let main=document.createElement('div')
let table=document.createElement('table')
let tr1=document.createElement('tr')
let th11=document.createElement("th")
let th12=document.createElement("th")
let th13=document.createElement("th")
let th14=document.createElement("th")

let tr2=document.createElement('tr')
let td21=document.createElement('td')
let td22=document.createElement('td')
let td23=document.createElement('td')
let td24=document.createElement('td')

let tr3=document.createElement('tr')
let td31=document.createElement('td')
let td32=document.createElement('th')
let td33=document.createElement('th')
let td34=document.createElement('th')

let tr4=document.createElement('tr')
let td41=document.createElement('td')
let td42=document.createElement('td')
let td43=document.createElement('td')
let td44=document.createElement('td')


tr1.style.background='#009879'
tr1.style.color='white'
th11.innerHTML='Rank'
th12.innerHTML='Name'
th13.innerHTML='Points'
th14.innerHTML='Team'
table.style.border="#009879"
table.style.borderRadius='10px'
td21.innerHTML=1
td22.innerHTML="Domenic"
td23.innerHTML="88,110"
td24.innerHTML='dcode'
td31.innerHTML=2
td32.innerHTML="Sally"
td33.innerHTML="72,400"
td34.innerHTML='Students'
td41.innerHTML=3
td42.innerHTML="Nick"
td43.innerHTML="52,300"
td44.innerHTML='dcode'
tr3.style.color='#009879'
tr3.style.background='#e1dedeff'

let q=[th11,th12,th13,th14,td21,td22,td23,td24,td31,td32,td33,td34,td41,td42,td43,td44]
q.forEach((elem)=>{
    elem.style.padding='16px'
})
let qw=[td22,td32,td42]
qw.forEach((elem)=>{
    elem.style.textAlign='center'
})

document.body.append(main)
main.append(table)
table.append(tr1,tr2,tr3,tr4)
tr1.append(th11,th12,th13,th14)
tr2.append(td21,td22,td23,td24)
tr3.append(td31,td32,td33,td34)
tr4.append(td41,td42,td43,td44)
