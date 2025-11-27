const api='https://to-dos-api.softclub.tj/api/categories'

let main=document.querySelector('.main')
let form=document.querySelector('.form')
let dialog=document.querySelector('.dialog')
let dialog2=document.querySelector('.dialog2')
let ename=document.querySelector('.ename')
let edUser=document.querySelector('.edUser')
let cns=document.querySelector('.cns')
let inf=document.querySelector('.inf')
let inf2=document.querySelector('.inf2')


cns.onclick=()=>{
    dialog2.close()
}

async function get() {
    try {
        let {data}=await axios.get(api)
        getData(data.data)
    } catch (error) {
        console.log(error);
    }
}
get()

async function deleteUser(id) {
    try {
        await axios.delete(`${api}?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}
form.onsubmit=(e)=>{
    e.preventDefault()
    let newUser={
        name: form["name"].value
    }
    addUser(newUser)
}
async function addUser(newUser) {
    try {
        await axios.post(`${api}`,newUser)
        get()
        form.reset()
    } catch (error) {
        console.log(error);
    }
}

edUser.onclick=async()=>{
    try {
        let Useredit={
            name:ename.value,
            id:idx
        }
        await axios.put(`${api}`,Useredit)
        get()
        dialog.close()
    } catch (error) {
        console.log(error);
    }
}

async function getId(id) {
    try {
        let {data}=await axios.get(`${api}/${id}`)
        let q=data.data
        inf.innerHTML=q.name
        inf2.innerHTML=q.id
    } catch (error) {
        console.log(error);
    }
}

let idx=null
function getData(data){
    main.innerHTML=''
    data.forEach((elem)=>{
        let box=document.createElement('div')
        let name=document.createElement('h1')
        let id=document.createElement('p')
        let btnDelete=document.createElement('button')
        let btnEdit=document.createElement('button')
        let info=document.createElement('button')

        name.innerHTML=elem.name
        id.innerHTML=elem.id
        btnDelete.innerText='Delete'
        btnEdit.innerHTML='Edit'
        box.classList.add('box')
        btnDelete.classList.add('delete')
        btnEdit.classList.add('edit')
        info.innerText='Info'
        info.classList.add('info')

        btnDelete.onclick=()=>{
            deleteUser(elem.id)
        }
        btnEdit.onclick=()=>{
            dialog.showModal()
            ename.value=elem.name
            idx=elem.id
        }
        info.onclick=()=>{
            dialog2.showModal()
            getId(elem.id)
        }

        box.append(name,id,btnDelete,btnEdit,info)
        main.append(box)
    })
}