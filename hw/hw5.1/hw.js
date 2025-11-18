let main = document.querySelector('.main')
let add=document.querySelector('.add')
let ad=document.querySelector('.ad')
let ajob=document.querySelector('.ajob')
let aname=document.querySelector('.aname')
let aimg=document.querySelector('.aimg')
let dialog2=document.querySelector('#dialog2')

let eimg=document.querySelector('.eimg')
let ed=document.querySelector('.edit')
let ename=document.querySelector('.ename')
let ejob=document.querySelector('.ejob')
let dialog=document.querySelector('#dialog')



let list = JSON.parse(localStorage.getItem('data')) || []

function savee(){
    localStorage.setItem('data', JSON.stringify(list))
}

add.onclick=()=>{
    dialog2.showModal()
}


ad.onclick=()=>{
    let newUser={
        id:new Date().getTime(),
        img:aimg.value,
        name:aname.value,
        job:ajob.value,
    }
    list.push(newUser)
    savee()
    get()
    dialog2.close()
}

function del(el){
    list=list.filter((elem)=>{
        return elem.id!=el.id
    })
    savee()
    get()
}

let idx=0
function edi(el){
    dialog.showModal()
    eimg.value=el.img
    ename.value=el.name
    ejob.value=el.job
    idx=el.id
}

ed.onclick=()=>{
    list=list.map((elem)=>{
        if(elem.id==idx){
            return {
                ...elem,
                name:ename.value,
                job:ejob.value,
                img:eimg.value
            }
        }
        return elem
    })
    savee()
    get()
    dialog.close()
}

function check(el){
    list=list.map((elem)=>{
        if(elem.id==el.id){
            return {
                ...elem,
                status: !el.status
            }
        }
        return elem
    })
    savee();
    get()
}


function get() {
    main.innerHTML=''
    list.forEach((elem) => {
        let box = document.createElement('div')
        let img = document.createElement('img')
        let h2 = document.createElement('h2')
        let p = document.createElement('p')
        let btn=document.createElement('button')
        let btn2=document.createElement('button')
        let inp=document.createElement('input')
        let p2=document.createElement('p')

        img.src=elem.img
        h2.innerHTML=elem.name
        p.innerHTML=elem.job
        btn.innerHTML='Delete'
        btn2.innerHTML="Edit"
        inp.type='checkbox'
        img.classList.add('img')
        box.classList.add('box')
        inp.checked=true
        btn.classList.add('del')
        btn2.classList.add('edit')

        btn.onclick=()=>{
            del(elem)
        }
        btn2.onclick=()=>{
            edi(elem)
        }
        inp.onclick=()=>{
            check(elem)
        }
        
        inp.checked==true ? [p2.innerHTML='Activ', p2.style.backgroundColor='#0e9d1cff'] : [p2.innerHTML='Inactive', p2.style.backgroundColor='#990e0eff']

        box.append(img,h2,p,p2,btn,btn2,inp)
        main.append(box)

    })
}

get()