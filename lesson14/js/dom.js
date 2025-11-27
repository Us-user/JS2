import { addUser, deleteUser, edStatus } from "./api.js"

let box = document.querySelector('.box')
let form = document.querySelector('.form')

let q1 = document.querySelector('.q1')
let q2 = document.querySelector('.q2')
let qwq = document.querySelector('.qwq')

qwq.onclick = () => {
    q1.showModal()
    q2.target.ename.value =
}

form.onsubmit = (e) => {
    e.preventDefault()
    let newdata = new FormData()
    newdata.append('Name', e.target.name.value)
    newdata.append('Description', e.target.desc.value)
    for (let i = 0; i < e.target.imgs.files.length; i++) {
        newdata.append('Images', e.target.imgs.files[i])
    }
    addUser(newdata)
}

let idx = null
function getUser(data) {
    box.innerHTML = ''
    data.forEach((e) => {
        let div = document.createElement('div')
        let name = document.createElement('h1')
        let btnDelete = document.createElement('button')
        let divbox = document.createElement('div')
        let check = document.createElement('input')
        let btnEdit = document.createElement('button')
        name.innerHTML = e.name
        btnDelete.innerText = 'Delete'
        check.type = 'checkbox'
        check.checked = e.isCompleted
        check.onclick = () => {
            edStatus(e.id)
        }
        e.images.forEach((el) => {
            let img = document.createElement('img')
            img.src = `https://to-dos-api.softclub.tj/images/${el.imageName}`
            img.width = 200
            divbox.append(img)
        })
        btnDelete.onclick = () => {
            deleteUser(e.id)
        }
        btnEdit.onclick = () => {
            qwq.showModal()
            q2.target.ename.value =e.name
            q2.target.edesc.value=e.description
            idx=e.id


        }


        div.append(name, divbox, btnDelete, check)
        box.append(div)
    })
}
export default getUser
