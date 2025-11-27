let main = document.querySelector('.main')
let form = document.querySelector('.form')

let editDialog = document.querySelector('.editDialog')
let ename = document.querySelector('.ename')
let edesc = document.querySelector('.edesc')
let save = document.querySelector('.save')
let cansel = document.querySelector('.cansel')

let dialogInfo = document.querySelector('.dialogInfo')
let q2=document.querySelector('.q2')
let q1=document.querySelector('.q1')
let qwq=document.querySelector('.qwq') 

let api = 'https://to-dos-api.softclub.tj/api/to-dos'

async function get() {
    try {
        let { data } = await axios.get(api)
        getList(data.data)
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

form.onsubmit = (e) => {
    e.preventDefault()
    let newData = new FormData()
    newData.append('Name', e.target.name.value)
    newData.append('Description', e.target.desc.value)
    for (let i = 0; i < e.target.file.files.length; i++) {
        newData.append('Images', e.target.file.files[i])
    }
    addUser(newData)
    form.reset()
}

async function addUser(newData) {
    try {
        await axios.post(api, newData)
        get()
    } catch (error) {
        console.log(error);
    }
}

save.onclick = async () => {
    let { data } = await axios.get(`${api}/${idx}`)
    let us=data.data
    let newUser = {
        ...us,
        name: ename.value,
        description: edesc.value,
        id: idx
    }
    editUser(newUser)
}

async function editUser(newUser) {
    try {
        await axios.put(api, newUser)
        get()
        editDialog.close()
    } catch (error) {
        console.log(error);
    }
}

cansel.onclick = () => {
    editDialog.close()
}

async function userInfo(id) {
    dialogInfo.showModal()
    try {
        let { data } = await axios.get(`${api}/${id}`)
        let user = data.data
        let img = document.createElement('img')
        let h1name = document.createElement('h1')
        let pdesc = document.createElement('p')
        let close = document.createElement('button')

        h1name.innerHTML = user.name
        pdesc.innerHTML = user.description
        close.innerText = 'Close'
        img.width = 150
        img.height = 150
        img.src = `https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`
        close.onclick = () => {
            dialogInfo.innerHTML = ''
            dialogInfo.close()
        }
        dialogInfo.append(img, h1name, pdesc, close)

    } catch (error) {
        console.log(error);
    }
}

async function deleteImg(id) {
    try {
        await axios.delete(`${api}/images/${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

q1.onsubmit=(e)=>{
    e.preventDefault()
    let imad=new FormData()
    for(let i=0;i<e.target.img.files.length;i++){
        imad.append('images',e.target.img.files[i]) 
    }
    add(imad)
    q1.reset()
}

async function add(imad) {
    try {
        await axios.post(`${api}/${idx}/images`, imad)
        get()
        q2.close()
    } catch (error) {
        console.log(error);
    }
}
qwq.onclick=()=>{
    q2.close()
}

async function check(id) {
    try {
        // let {data}=await axios.get(`${api}/${id}`)
        // let us=data.data
        // let chus={
        //     ...us,
        //     isCompleted: !us.isCompleted,
        //     id:us.id
        // }
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

let idx = null
function getList(list) {
    main.innerHTML = ''
    list.forEach((elem) => {
        let box = document.createElement('div')
        let general = document.createElement('div')
        let general2 = document.createElement('div')

        let name = document.createElement('h1')
        let desc = document.createElement('p')
        let btnDelete = document.createElement('button')
        let btnEdit = document.createElement('button')
        let btnInfo = document.createElement('button')
        let imgBox = document.createElement('div')
        let addImg=document.createElement('button')
        let inp=document.createElement('input')

        elem.images.forEach((e) => {
            let card = document.createElement('div')
            let img = document.createElement('img')
            let btnDelImg = document.createElement('button')
            img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
            img.width = 200
            img.height = 180
            img.style.borderRadius='30px'
            img.style.marginTop = '16px'
            btnDelImg.innerText = 'Delete'
            btnDelImg.classList.add('btnDelImg')

            btnDelImg.onclick = () => {
                deleteImg(e.id)
            }
            card.append(btnDelImg, img)
            imgBox.append(card)
        })

        name.innerHTML = elem.name
        desc.innerHTML = elem.description
        inp.type='checkbox'
        inp.checked=elem.isCompleted
        btnDelete.innerText = 'Delete'
        btnEdit.innerText = 'Edit'
        btnInfo.innerText = 'Info'

        btnDelete.classList.add('btnDelete')
        btnEdit.classList.add('btnEdit')
        btnInfo.classList.add('btnInfo')
        addImg.classList.add('addImg')


        box.classList.add('box')
        general.classList.add('general')
        general2.classList.add('general2')
        imgBox.classList.add('imgBox')
        addImg.innerText='AddImg'
        desc.classList.add('desc')

        btnDelete.onclick = () => {
            deleteUser(elem.id)
        }
        btnEdit.onclick = () => {
            editDialog.showModal()
            ename.value = elem.name
            edesc.value = elem.description
            idx = elem.id
        }
        btnInfo.onclick = () => {
            userInfo(elem.id)
        }
        addImg.onclick=()=>{
            q2.showModal()
            idx=elem.id
        }

        let genbtn=document.createElement('div')
        genbtn.classList.add('genbtn')
        genbtn.append(btnDelete,btnEdit,btnInfo,addImg,inp)

        if(elem.isCompleted==true){
            name.style.textDecoration='line-through'
            name.style.color='red'
        }

        inp.onclick=()=>{
            check(elem.id)
        }


        general2.append(name, desc, genbtn)
        general.append(imgBox)
        box.append(general, general2)
        main.append(box)
    })
}