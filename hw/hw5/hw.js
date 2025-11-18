let main=document.querySelector('.main')
let dialog=document.querySelector('.dialog')
let save=document.querySelector('.save')
const URL='https://6915d6e5465a9144626dca39.mockapi.io/1/list'
let ava=document.querySelector('.ava')
let nam=document.querySelector('.name')
let jobe=document.querySelector('.job')

async function get(){
    try{
        const response= await fetch('https://6915d6e5465a9144626dca39.mockapi.io/1/list')
        let data=await response.json()
        getuser(data)
    } 
    catch(error){
        console.error(error);
    }
}   

async function del(el){
    try{
        let idDel=`${URL}/${el.id}`
        let res=await fetch(idDel,{
            method: 'DELETE'
        })
        get()
        
    }
    catch(error){
        console.log(error);
        
    }
}

let idx=''
function ed(elem){
    dialog.showModal()
    ava.value=elem.avatar
    nam.value=elem.name
    jobe.value=elem.job
    idx=elem
}

save.onclick=()=>{
    edit(idx)
    dialog.close()
}

async function edit(el) {
    try{
        let idEdit=`${URL}/${el.id}`
        console.log(idEdit);
        
        let edit=await fetch(idEdit,{
            method:'PUT',
        })
        name:nam.value
        avatar:ava.value
        job:jobe.value
        get()
    }
    catch(error){
        console.log(error);
    }
}

function getuser(data){
    main.innerHTML=''
    data.forEach((elem)=>{
        let box=document.createElement('div')
        let img=document.createElement('img')
        let h2=document.createElement('h2')
        let p=document.createElement('p')
        let btn=document.createElement('button')
        let btn2=document.createElement('button')
        
        img.src=elem.avatar
        h2.innerHTML=elem.name
        p.innerHTML=elem.job
        img.style.width='250px'
        btn.innerHTML='Delete'
        btn.classList.add('del')
        btn2.innerHTML='Edit'
        btn2.classList.add('ed')

        btn.onclick=()=>{
            del(elem)
        }
        btn2.onclick=()=>{
            ed(elem)
        }

        box.append(img,h2,p,btn,btn2)
        main.append(box)
    })
}
get()