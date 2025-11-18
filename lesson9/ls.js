let main=document.querySelector('.main')
let addUser=document.querySelector('.addUser')
let dialog=document.querySelector('.dialog')
let dialog2=document.querySelector('.dialog2')
let add=document.querySelector('.add')
let img=document.querySelector('.imgg')
let namee=document.querySelector('.name')
let job=document.querySelector('.job')

let eimg=document.querySelector('.eimg')
let ename=document.querySelector('.ename')
let ejob=document.querySelector('.ejob')
let editUser=document.querySelector('.editUser')

let search=document.querySelector('.search')
let select=document.querySelector('#select')

let API=`http://localhost:3000/data`


async function  get() {
    try {
        let response= await fetch(`${API}`)
        let list=await response.json()
        getUser(list)
    } catch (error) {
        console.log(error);   
    }   
}
get()

async function deleteUser(id){
    try {
        let response= await fetch(`${API}/${id}`,{
            method:'DELETE'
        })
        get()
    } catch (error) {
        console.log(error);
        
    }
}

addUser.onclick=()=>{
    dialog.showModal()
}
add.onclick=()=>{
    addUs()
    dialog.close()
}

search.oninput=async ()=>{
    let searchval=search.value.trim()
    try {
        let response= await fetch(`${API}?q=${searchval}`)
        let list=await response.json()
        getUser(list)
    } catch (error) {
        console.log(error);
    }
}

async function addUs() {
    let ne={
            name:namee.value,
            avatar:img.value,
            job:job.value,
            status:false
        }
    try {
        let response=await fetch(`${API}`,{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(ne)
        })
        get()
        
    } catch (error) {
        console.log(error);
    }
}

async function edUser() {
    try {
        let edper={
            name:ename.value,
            avatar:eimg.value,
            job:ejob.value
        }
        await fetch(`${API}/${idx}`,{
            method:'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(edper)
        })
        get()
        
    } catch (error) {
        console.log(error);
    }
}
editUser.onclick=()=>{
    dialog2.close()
    edUser()
}

async function  se() {
    try {
        
    } catch (error) {
        console.log(error);
    }
    
}

let idx=null
function getUser(list){
    main.innerHTML=''
    list.forEach((elem)=>{
        let box=document.createElement('div')
        let img=document.createElement('img')
        let h2=document.createElement('h2')
        let p=document.createElement('p')
        let btn1=document.createElement('button')
        let btn2=document.createElement('button')
        let inp=document.createElement('input')
        let div=document.createElement('div')

        img.src=elem.avatar
        h2.innerHTML=elem.name
        p.innerHTML=elem.job
        box.style.textAlign='center'
        img.classList.add('img')
        btn1.innerHTML='Delete'
        btn2.innerHTML='Edit'
        inp.type='checkbox'
        div.classList.add('div')
        btn1.classList.add('delete')
        btn2.classList.add('edit')
        inp.checked=elem.status
        box.classList.add('box')

        btn1.onclick=()=>{
            deleteUser(elem.id)
        }
        btn2.onclick=()=>{
            dialog2.showModal()
            eimg.value=elem.avatar
            ename.value=elem.name
            ejob.value=elem.job
            idx=elem.id
        }



        div.append(btn1,btn2,inp)
        box.append(img,h2,p,div)
        main.append(box)
    })
}