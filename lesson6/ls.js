let box=document.querySelector('#box')
let add=document.querySelector('.add')
let search=document.querySelector('.search')
let sel=document.querySelector('#sel')
let eimg=document.querySelector('.eimg')
let ed=document.querySelector('.edit')
let ename=document.querySelector('.ename')
let ejob=document.querySelector('.ejob')
let dialog=document.querySelector('#dialog')


let ad=document.querySelector('.ad')
let ajob=document.querySelector('.ajob')
let aname=document.querySelector('.aname')
let aimg=document.querySelector('.aimg')
let dialog2=document.querySelector('#dialog2')


let user = JSON.parse(localStorage.getItem("data")) || [];
function saveLocalstorage() {
  localStorage.setItem("data", JSON.stringify(user));
}

// let user=[
//     {
//         id:1,
//         name:'Umar',
//         job:"developer",
//         avatar:'https://www.w3schools.com/howto/img_avatar.png',
//         status:true
//     },
//     {
//         id: 2,
//         name: 'Smith',
//         job: "bekor",
//         status: true,
//         avatar:'https://www.w3schools.com/howto/img_avatar.png'
//     },
//     {
//         id:3,
//         name:"John",
//         job:'devel',
//         status:false,
//         avatar:'https://www.w3schools.com/howto/img_avatar.png'
//     }
// ]

search.oninput=()=>get()
sel.onchange=()=>get()

function del(el){
    user=user.filter((elem)=>{
        return elem.id!=el.id
    })
    saveLocalstorage();
    get()
}

let idx=0
function edit(el){
    dialog.showModal()
    ename.value=el.name
    ejob.value=el.job
    eimg.value=el.avatar
    idx=el.id
}
ed.onclick=()=>{
    user=user.map((elem)=>{
        if(elem.id==idx){
            return {
                ...elem,
                name:ename.value,
                job:ejob.value,
                avatar:eimg.value
            }
        }
        return elem
    })
    dialog.close()
    saveLocalstorage();
    get()
}

add.onclick=()=>{
    dialog2.showModal()
}
ad.onclick=()=>{
    let newUser={
        id:new Date().getTime(),
        avatar:aimg.value,
        name:aname.value,
        job:ajob.value,
        status:true
    }
    user.push(newUser)
    dialog2.close()
    saveLocalstorage();
    get()
}

function check(el){
    user=user.map((elem)=>{
        if(elem.id==el.id){
            return {
                ...elem,
                status: !el.status
            }
        }
        return elem
    })
    saveLocalstorage();
    get()
}


function get(){
    let filteres=user.filter((elem)=>{
        let searc=elem.name.toLowerCase().includes(search.value.toLowerCase().trim())
        let select=
        sel.value==='all' ? true:
        sel.value==='active' ? elem.status===true:
        sel.value==='inactive' ? elem.status===false:
        true
        return select && searc
    })
    box.innerHTML=""
    filteres.forEach((elem)=>{
        let div=document.createElement('div')
        let img=document.createElement('img')
        let h2=document.createElement('h2')
        let p=document.createElement('p')
        let inp=document.createElement('input')
        let btn=document.createElement('button')
        let btn2=document.createElement('button')

        img.src=elem.avatar
        h2.innerHTML=elem.name
        p.innerHTML=elem.job
        inp.type='checkbox'
        btn.innerHTML='Delete'
        btn2.innerHTML='Edit'
        img.style.width='200px'
        inp.checked=elem.status
        btn.classList.add('deletee')
        btn2.classList.add('editee')
        div.classList.add('dd')
        img.style.borderRadius='50%'

        inp.onclick=()=>{
            check(elem)
        }
        if(!elem.status){
            h2.style.textDecoration='line-through'
        }

        btn.onclick=()=>{
            del(elem)
        }

        btn2.onclick=()=>{
            edit(elem)
        }


        div.append(img,h2,p,inp,btn,btn2)
        box.append(div)
    })
}
get()