let api='https://to-dos-api.softclub.tj/api/to-dos'
let main=document.querySelector('.main')
let add=document.querySelector('.button')
let dialog=document.querySelector('.dialog')
let form=document.querySelector('.form')
let clos=document.querySelector('.close')
let dialog2=document.querySelector('.dialog2')
let form2=document.querySelector('.form2')
let clos2=document.querySelector('.close2')
let dialog3=document.querySelector('.dialog3')
let dialog4=document.querySelector('.dialog4')
let form3=document.querySelector('.form3')

async function  get() {
    try {
        let {data}=await axios.get(api)
        getUser(data.data)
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

add.onclick=()=>{
    dialog.showModal()
}
form.onsubmit=(e)=>{
    e.preventDefault()
    dialog.close()
    let newUser=new FormData()
    newUser.append('Name',e.target.aname.value)
    newUser.append('Description',e.target.adesc.value)
    for(let i=0;i<e.target.imgs.files.length;i++){
        newUser.append('Images',e.target.imgs.files[i])
    }
    addNew(newUser)
}
async function addNew(newUser) {
    try {
        await axios.post(api,newUser)
        get()
    } catch (error) {
        console.log(error);
    }
}
clos.onclick=()=>{
    dialog.close()
}
clos2.onclick=()=>{
    dialog2.close()
}
form2.onsubmit=async(e)=>{
    e.preventDefault()
    dialog2.close()
    try {
        let {data}=await axios.get(`${api}/${idx}`)
        let user=data.data
        let newUser={
            ...user,
            name:e.target.ename.value,
            description:e.target.edesc.value,
            id:idx
        }
        await axios.put(api,newUser)
        get()
    } catch (error) {
        console.log(error);
    }
}
async function deleteImg(id){
    try {
        await axios.delete(`${api}/images/${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

async function check(id) {
    try {
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

async function infoUser(id) {
    dialog3.showModal()
    try {
        let {data}=await axios.get(`${api}/${id}`)
        let user=data.data
        let img=document.createElement('img')
        let name=document.createElement('h1')
        let desc=document.createElement('p')
        let btn=document.createElement('button')

        name.innerHTML=user.name
        desc.innerHTML=user.description
        btn.innerText='Close'
        img.src=`https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`

        btn.onclick=()=>{
            dialog3.close()
            dialog3.innerHTML=''
        }

        dialog3.append(img,name,desc,btn)
    } catch (error) {
        console.log(error);
    }
}

form3.onsubmit=(e)=>{
    e.preventDefault()
    let qwq=new FormData()
    for(let i=0;i<e.target.qwq.files.length;i++){
        qwq.append('Images',e.target.qwq.files[i])
    }
    aza(qwq)
}
async function aza(qwq) {
    try {
        await axios.post(`${api}/${idx}/images`,qwq)
        get()
        dialog4.close()
    } catch (error) {
        console.log(error);
    }
}
form3.notimg.onclick=()=>{
    dialog4.close()
}

let idx=null
function getUser(data){
    main.innerHTML=''
    data.forEach((elem)=>{
        let box=document.createElement('div')
        let name=document.createElement('h1')
        let desc=document.createElement('p')
        let imgBox=document.createElement('div')
        let btnDelete=document.createElement('div')
        let deldiv=document.createElement('div')
        let par=document.createElement('div')
        let btnEdit=document.createElement('button')
        let btnInfo=document.createElement('button')
        let btnAddImg=document.createElement('button')

        let c1=document.createElement('label')
        let c2=document.createElement('input')
        let c3=document.createElement('div')
        c1.append(c2,c3)
        c1.classList.add('container')
        c2.classList.add('checkbox')
        c3.classList.add('checkmark')
        c2.type='checkbox'
        c2.checked=!elem.isCompleted

        elem.images.forEach((e)=>{
            let img=document.createElement('img')
            let btn=document.createElement('button')
            let double=document.createElement('div')
            img.src=`https://to-dos-api.softclub.tj/images/${e.imageName}`
            img.width=200
            img.height=200
            img.style.borderRadius='30px'
            btn.innerText='Delete'
            imgBox.classList.add('imgBox')
            btn.onclick=()=>{
                deleteImg(e.id)
            }
            btn.classList.add('pop')
            double.append(img,btn)
            imgBox.append(double)
        })

        btnDelete.onclick=()=>{
            deleteUser(elem.id)
        }
        btnEdit.onclick=()=>{
            dialog2.showModal()
            form2.ename.value=elem.name
            form2.edesc.value=elem.description
            idx=elem.id
        }
        c2.onclick=()=>{
            check(elem.id)
        }
        btnInfo.onclick=()=>{
            infoUser(elem.id)
        }
        btnAddImg.onclick=()=>{
            idx=elem.id
            dialog4.showModal()
        }

        name.innerHTML=elem.name
        desc.innerHTML=elem.description
        box.classList.add('box')
        desc.classList.add('desc')
        deldiv.innerText='Delete'
        btnDelete.classList.add('del')
        par.classList.add('par')
        btnEdit.innerHTML=`Edit <svg class="svg" viewBox="0 0 512 512"> <path d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"></path></svg>`
        btnEdit.classList.add("Btn")
        btnInfo.innerText='About'
        btnInfo.classList.add('info')
        btnAddImg.innerText='Add Image'
        btnAddImg.classList.add('btnAddImg')
        
        box.append(imgBox,name,desc,par)
        par.append(btnDelete,btnEdit,btnInfo,btnAddImg,c1)
        btnDelete.append(deldiv)
        main.append(box)

    })
} 