const api = "https://to-dos-api.softclub.tj/api/categories"

let main = document.querySelector('.main')
let add = document.querySelector('.add')
let form = document.querySelector('.form')
let dialog = document.querySelector('.dialog')
let editname = document.querySelector('.editname')
let save = document.querySelector('.save')

let dialog2=document.querySelector('.dialog2')
let inf=document.querySelector('.inf')
let info=document.querySelector('.info')
let cansel=document.querySelector('.cansel')



async function getData() {
    try {
        let { data } = await axios.get(api)
        get(data.data)
    } catch (error) {
        console.log(error);

    }
}
getData()

async function deleteUser(id) {
    try {
        await axios.delete(`${api}?id=${id}`)
        getData()
    } catch (error) {
        console.log(error);

    }
}

form.onsubmit = (event) => {
    event.preventDefault()
    let newUser = {
        name: form["addName"].value
    }
    addUser(newUser)
}
async function addUser(newUser) {
    try {
        await axios.post(`${api}`, newUser)
        getData()
        form.reset()
    } catch (error) {
        console.log(error);
    }
}

save.onclick = async () => {
    let newUser={
        name:editname.value,
        id:idx
    }
    editUser(newUser)
    dialog.close()
}

async function editUser(newUser) {
    try {
        await axios.put(`${api}`,newUser)
        getData()

    } catch (error) {
        console.log(error);
    }
}

cansel.onclick=()=>{
    dialog2.close()
}

let idx=null
function get(data) {
    main.innerHTML = ''
    data.forEach((elem) => {
        let cont = document.createElement('div')
        let name = document.createElement('h1')
        let id = document.createElement('p')
        let btnDelete = document.createElement('button')
        let btnEdit = document.createElement('button')
        let btnInfo=document.createElement('button')

        name.innerHTML = elem.name
        id.innerHTML = elem.id
        btnDelete.innerText = 'Delete'
        btnEdit.innerText = 'Edit'
        btnInfo.innerText='Info'

        btnDelete.onclick = () => {
            deleteUser(elem.id)
        }
        btnEdit.onclick = () => {
            dialog.showModal()
            editname.value = elem.name
            idx=elem.id
        }
        btnInfo.onclick=()=>{
            idx=elem.id
            inf.innerHTML=elem.name
            info.innerHTML=elem.id
            dialog2.showModal()
        }

        cont.append(name, id, btnDelete,btnEdit,btnInfo)
        main.append(cont)
    })

}