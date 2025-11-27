import { addImg, addUser, deleteUser, delimg, edcheck, editUser } from "./api.js"

let api='https://to-dos-api.softclub.tj/api/to-dos'
let main = document.querySelector('.main')
let form = document.querySelector('.form')
let dialog = document.querySelector('.dialog')
let formDialog = document.querySelector('.formDialog')
let dialog2 = document.querySelector('.dialog2')
let qwq = document.querySelector('.qwq')

form.onsubmit = (e) => {
    e.preventDefault()
    let newData = new FormData()
    newData.append('Name', e.target.aname.value)
    newData.append('Description', e.target.adesc.value)
    for (let i = 0; i < e.target.imgs.files.length; i++) {
        newData.append('Images', e.target.imgs.files[i])
    }
    addUser(newData)
    dialog.close()
}
formDialog.onsubmit = (e) => {
    e.preventDefault()
    let newImg = new FormData()
    for (let i = 0; i < e.target.fil.files.length; i++) {
        newImg.append('Images', e.target.fil.files[i])
    }
    addImg(newImg)
}
qwq.onsubmit = async (e) => {
    e.preventDefault()
    let { data } = await axios.get(`${api}/${idx}`)
    let user = data.data
    let newUser = {
        ...user,
        name: e.target.ename.value,
        description: e.target.edesc.value,
        id: idx
    }
    editUser(newUser)
    dialog2.close()
}

let idx = null
function getUser(data) {
    main.innerHTML = ''
    data.forEach((elem) => {
        let box = document.createElement('div')
        let name = document.createElement('h1')
        let desc = document.createElement('p')
        let imgBox = document.createElement('div')
        let btnDelete = document.createElement('button')
        let btnEdit = document.createElement('button')
        let check = document.createElement('input')
        let addImg = document.createElement('button')

        name.innerHTML = elem.name
        desc.innerHTML = elem.description
        btnDelete.innerText = "Delete"
        btnEdit.innerText = "Edit"
        check.type = 'checkbox'
        check.checked = elem.isCompleted
        addImg.innerText = 'Add Image'

        elem.images.forEach((e) => {
            let img = document.createElement('img')
            let btn = document.createElement('button')
            img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
            img.width = 200
            img.height = 200
            btn.innerHTML = 'Delete'
            btn.onclick = () => {
                delimg(e.id)
            }
            imgBox.append(img, btn)
        })

        btnDelete.onclick = () => {
            deleteUser(elem.id)
        }
        check.onclick = () => {
            edcheck(elem.id)
        }
        addImg.onclick = () => {
            dialog.showModal()
            idx = elem.id
        }
        btnEdit.onclick = () => {
            dialog2.showModal()
            idx = elem.id
            qwq.target.ename.value=elem.name
            qwq.target.edesc.value=elem.description
        }


        box.append(imgBox, name, desc, btnDelete, btnEdit, addImg, check)
        main.append(box)
    })
}
export { getUser, idx }