let main=document.querySelector('.main')
let add=document.querySelector('.add')
let dialog=document.querySelector('.dialog')
let dialog2=document.querySelector('.dialog2')
let d2=document.querySelector('.d2')
let ed2=document.querySelector('.ed2')
let cansel=document.querySelector('.cansel')
let cansel2=document.querySelector('.cansel2')
let save=document.querySelector('.save')
let save2=document.querySelector('.save2')
let tit=document.querySelector('#tit')
let desc=document.querySelector('#desc')
let opt=document.querySelector('#opt')

let search=document.querySelector('.search')
let searchselect=document.querySelector('#searchselect')

let etit=document.querySelector('#etit')
let edesc=document.querySelector('#edesc')
let eopt=document.querySelector('#eopt')

let api='http://localhost:3000/data'

async function get() {
    try {
        let response=await fetch(`${api}`)
        let task=await response.json()
        getTask(task)
    } catch (error) {
        console.error(error);
    }
}
get()

async function deleteUser(id) {
    try {
        let response=await fetch(`${api}/${id}`,{
            method:"DELETE"
        })
        get()
        
    } catch (error) {
        console.log(error);
    }
    
}

add.onclick=()=>{
    dialog.showModal()
}
d2.onclick=()=>{
    dialog.close()
}
ed2.onclick=()=>{
    dialog2.close()
}
cansel.onclick=()=>{
    dialog.close()
}
cansel2.onclick=()=>{
    dialog2.close()
}
save.onclick=()=>{
    let newCard={
        title:tit.value,
        inp:desc.value,
        sel:opt.value,
        status:false
    }
    newTask(newCard)
    dialog.close()
}
save2.onclick=async()=>{
    let response=await fetch(`${api}/${idx}`)
    let us=await response.json()
    let editUs={
        title:etit.value,
        inp:edesc.value,
        sel:eopt.value,
        status:us.status
    }
    editUser(editUs)
}

async function editUser(edUs) {
    try {
        await fetch(`${api}/${idx}`,{
            method:'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(edUs)
        })
        get()
    } catch (error) {
        error
    }
    
}

async function newTask(newCard) {
    try {
        await fetch(`${api}`,{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newCard)
        })
        get()
    } catch (error) {
        console.log(error);
    }
}

async function checkUser(elem) {
    let newtelem={
        ...elem,
        status: !elem.status
    }
    try {
        await fetch(`${api}/${elem.id}`,{
            method:'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newtelem)
        })
    } catch (error) {
        console.log(error);   
    }
    
}

search.oninput=()=>sese()
searchselect.onchange=()=>sese()

async function sese(){
    try {
        let response=await fetch(`${api}`)
        let list=await response.json()
        let filter=list.filter((elem)=>{
            let filt=elem.title.toLowerCase().includes(search.value.toLowerCase().trim())
            let sel=
            searchselect.value=='all' ? true:
            searchselect.value=='active' ? elem.status==true:
            searchselect.value=='inactive' ? elem.status==false:
            true
            return filt && sel
        })
        getTask(filter)
    } catch (error) {
        console.log(error);
    }
}

let idx=null
function getTask(task){
    main.innerHTML=""
    task.forEach((elem)=>{
        let box=document.createElement('div')
        let h2=document.createElement('h2')
        let p=document.createElement('p')
        let box2=document.createElement('div')
        let box3=document.createElement('div')
        let box4=document.createElement('div')
        let ed=document.createElement('img')
        let del=document.createElement('img')
        let inp=document.createElement('input')
        let p2=document.createElement('p')

        h2.innerHTML=elem.title
        p.innerHTML=elem.inp
        ed.src='./img/Vector (1).png'
        del.src='./img/Vector (2).png'
        inp.type='checkbox'
        p2.innerHTML='done'
        inp.checked=elem.status

        elem.sel=='work' ? box.style.background='blue': elem.sel=='study' ? box.style.background='purple':elem.sel=='entertainment' ? box.style.background='#37d369':elem.sel=='family' ? box.style.background='aqua':box.style.background='#FFF9DE'

        box2.classList.add('box2')
        box3.classList.add('box3')
        box4.classList.add('box4')
        box.classList.add('box')

        del.onclick=()=>{
            deleteUser(elem.id)
        }

        if(inp.checked==true){
            box.style.background='#f8efc5ff'
            h2.style.textDecoration='line-through'
            p.style.textDecoration='line-through'
        }

        ed.onclick=()=>{
            dialog2.showModal()
            etit.value=elem.title
            eopt.value=elem.sel
            edesc.value=elem.inp
            idx=elem.id
        }

        inp.onclick=()=>{
            checkUser(elem)
        }

        box3.append(ed,del)
        box4.append(inp,p2)
        box2.append(box3,box4)
        box.append(h2,p,box2)
        main.append(box)

    })
}