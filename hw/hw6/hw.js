let main = document.querySelector('.main')
let dialog = document.querySelector('.dialog')
let form = document.querySelector('.form')
let form2 = document.querySelector('.form2')
let search=document.querySelector('.search')
let select=document.querySelector('#select')
let API=`https://6915d6e5465a9144626dca39.mockapi.io/1/users`


search.oninput=()=>get()
select.onchange=()=>get()
async function get() {
    try {
        let response = await fetch('https://6915d6e5465a9144626dca39.mockapi.io/1/users')
        let data = await response.json()
        getUser(data)

    } catch (error) {
        console.log(error);
    }
}
get()

async function deleteUser(id) {
    try {
        let response = await fetch(`${API}/${id}`, {
            method: 'DELETE',
        })
        get()
    } catch (error) {
        console.log(error);
    }
}

form2.onsubmit= async(event)=>{
    event.preventDefault()
    try {
        let newUser = {
            avatar: form2.img.value,
            name: form2.name.value,
            job: form2.job.value
        }
        let response=await fetch(`${API}`,{
            method:"POST",
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(newUser)
        })
        get()
        form2.reset()
        
    } catch (error) {
        console.log(error);
    }
}

form.onsubmit = async (event) => {
    event.preventDefault();
    try {
        let newUser = {
            avatar: form.img.value,
            name: form.name.value,
            job: form.job.value
        }
        let response = await fetch(`${API}/${idx}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        get()
        dialog.close()

    } catch (error) {
        console.log(error);
    }
}

async function staUser(el){
    let newUser={
        ...el,
        status: !el.status
    }
    try {
        let response=await fetch(`${API}/${el.id}`,{
            method:'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        get()
        
    } catch (error) {
        console.log(error);
    }
}

let idx = 0
function getUser(data) {
    let mainlist=data.filter((elem)=>{
        let sear=elem.name.toLowerCase().includes(search.value.toLowerCase())
        let sel=
        select.value=='all'?true:
        select.value=='active'? elem.status==true:
        select.value=='inactive'?elem.status==false:
        true
        return sear && sel
    })
    main.innerHTML = ''
    mainlist.forEach((elem) => {
        let box = document.createElement('div')
        let img = document.createElement('img')
        let h2 = document.createElement('h2')
        let p = document.createElement('p')
        let p2=document.createElement('p')
        let btn1 = document.createElement('button')
        let btn2 = document.createElement('button')
        let inp = document.createElement('input')

        inp.type = 'checkbox'
        img.src = elem.avatar
        h2.innerHTML = elem.name
        p.innerHTML = elem.job
        btn1.innerHTML = 'Delete'
        btn2.innerHTML = 'Edit'
        img.classList.add('img')
        inp.checked=elem.status
        box.style.textAlign='center'
        box.classList.add('box')
        btn1.classList.add('btn1')
        btn2.classList.add('btn2')
        p2.classList.add('p2')

        if(inp.checked==false){
            h2.style.color='red'
            h2.style.textDecoration='line-through'
            p2.innerHTML='Inactive'
            p2.style.backgroundColor='#fc0c0c'
        } 
        else{
            p2.innerHTML='Active'
            p2.style.backgroundColor='#0cfc14'
            h2.style.color='green'
        }

        btn1.onclick = () => {
            deleteUser(elem.id)
        }
        btn2.onclick = () => {
            form.name.value = elem.name
            form.img.value = elem.avatar
            form.job.value = elem.job
            dialog.showModal()
            idx = elem.id
        }
        inp.onclick=()=>{
            staUser(elem)
        }

        box.append(img, h2, p, p2,btn1, btn2, inp)
        main.append(box)
    })
}