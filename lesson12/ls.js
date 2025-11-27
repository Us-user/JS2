let main=document.querySelector('.main')
let form=document.querySelector('.form')
let dialog=document.querySelector('.dialog')
let dialog2=document.querySelector('.dialog2')
let save=document.querySelector('.save')
let ename=document.querySelector('.ename')

const api='https://to-dos-api.softclub.tj/api/categories'


async function get() {
    try {
        let {data}=await axios.get(`${api}`)
        getData(data.data)
    } catch (error) {
        console.log(error);
        
    }
}
get()

form.onsubmit=(e)=>{
    e.preventDefault()
    let newUser={
        name: form["nam"].value
    }
    addUser(newUser)
}

async function addUser(newUser) {
    try {
        await axios.post(api,newUser)
        get()
        form.reset()
    } catch (error) {
        console.log(error);
        
    }
}

async function deleteUser(id) {
    try {
        await axios.delete(`${api}?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
        
    }
}

save.onclick=()=>{
    let edUser={
        name:ename.value,
        id:idx
    }
    EditerUser(edUser)
}


async function EditerUser(edUser) {
    try {
        await axios.put(`${api}`, edUser)
        get()
        dialog.close()
    } catch (error) {
        console.log(error);
        
    }
}

async function getInfo(id) {
    try {
        dialog2.showModal()
        let {data}=await axios.get(`${api}/`+id)
        man(data.data)
    } catch (error) {
        console.log(error);
    }
}

function man(elem){
    let nam=document.createElement('h1')
    let clos=document.createElement('button')
    clos.innerText='Close'
    nam.innerHTML=elem.name
    clos.onclick=()=>{
        dialog2.close()
        dialog2.innerHTML=''
    }
    dialog2.append(nam,clos)
}

// clos.onclick=()=>{
//     dialog2.close()
//     dialog2.innerHTML=''
// }

let idx=null
function getData(data){
    main.innerHTML=''
    data.forEach((elem)=>{
        let box=document.createElement('div')
        let name=document.createElement('h1')
        let id=document.createElement('h3')
        let btnDelete=document.createElement('button')
        let btnEdit=document.createElement('button')
        let btnInfo=document.createElement('button')

        name.innerHTML=elem.name
        id.innerHTML=elem.id
        btnDelete.innerText='Delete'
        btnEdit.innerText='Edit'
        btnInfo.innerHTML='Info'
        btnDelete.onclick=()=>{
            deleteUser(elem.id)
        }
        btnEdit.onclick=()=>{
            dialog.showModal()
            ename.value=elem.name
            idx=elem.id
        }
        btnInfo.onclick=()=>{
            getInfo(elem.id)
        }

        box.append(name,id,btnDelete,btnEdit,btnInfo)
        main.append(box)
    })

}