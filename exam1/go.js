let table = document.querySelector('#table')
let add = document.querySelector('.add')
let dialog = document.querySelector('.dialog')
let dialog2 = document.querySelector('.dialog2')
let aname = document.querySelector('.name')
let aage = document.querySelector('.age')
let ajob = document.querySelector('.job')
let save = document.querySelector('.save')
let se = document.querySelector('.se')
let se2 = document.querySelector('.se2')
let ename = document.querySelector('.ename')
let eage = document.querySelector('.eage')
let ejob = document.querySelector('.ejob')
let sas = document.querySelector('.sas')
let popo=document.querySelector('.popo')
let qqq=document.querySelector('#name')

let User = [
    {
        id: 1,
        name: 'Smith',
        age: 22,
        job: "bekor",
        status: true
    },
    {
        id:2,
        name:"John",
        age:33,
        job:'devel',
        status:false
    }
]
let Usercopy=[...User]
qqq.value=="Active" ? qqq="true" : qqq.value=="Inactive" ? qqq="false" : 'truefalse'
popo.onclick=()=>{
    User=Usercopy.filter((elem)=>elem.status.toString().includes(qqq))===true
    getUser()
}

se.onclick = () => {
    User = Usercopy.filter((elem) => elem.name.toLowerCase().includes(se2.value.toLowerCase()))
    getUser()
}
let idk = 0
function edit(el) {
    dialog2.showModal()
    ename.value = el.name
    eage.value = el.age
    ejob.value = el.job
    idk = el.id
}
sas.onclick = () => {
    jj(idk)
}

function jj(idk) {
    User = User.map((elem) => {
        if (elem.id == idk) {
            return {
                ...elem,
                name: ename.value,
                age: eage.value,
                job: ejob.value
            }
        }
        return elem
    })
    getUser()
    dialog2.close()
}

function delet(el) {
    User = User.filter((elem) => elem.id != el.id)
    getUser()
}
add.onclick = () => {
    dialog.showModal()
}
save.onclick = () => {
    let newUser = {
        id: new Date().getTime(),
        name: aname.value,
        age: aage.value,
        job: ajob.value,
        status: true
    }
    User.push(newUser)
    getUser()
    dialog.close()
}
function edde(el){
    User=User.map((elem)=>{
        if(elem.id==el.id){
            return {
                ...elem,
                status: !elem.status
            }
        }
        return elem
    })
    getUser()
}

function getUser() {
    table.innerHTML = ''
    let trmain = document.createElement('tr')
    let th1 = document.createElement('th')
    let th2 = document.createElement('th')
    let th3 = document.createElement('th')
    let th4 = document.createElement('th')
    th1.innerHTML = "Name"
    th2.innerHTML = "Age"
    th3.innerHTML = 'Job'
    th4.innerHTML = 'Status'
    trmain.append(th1, th2, th3, th4)
    trmain.classList.add('tr1')
    table.append(trmain)
    User.forEach((elem) => {
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')
        let td3 = document.createElement('td')
        let td4 = document.createElement('td')
        let div = document.createElement('div')
        let p = document.createElement('p')
        let inp = document.createElement('input')
        let btn = document.createElement('button')
        let divmain = document.createElement('div')
        let ed = document.createElement('button')

        td1.innerHTML = elem.name
        td2.innerHTML = elem.age
        td3.innerHTML = elem.job
        p.classList.add('st')
        div.classList.add('stdiv')
        inp.type = 'checkbox'
        inp.checked = elem.status
        inp.checked == true ? [p.style.background = '#1f7d15ff', p.innerHTML = 'Active'] : [p.style.background = "#7b0b0bff", p.innerHTML = 'Inactive']
        tr.style.alignItems = 'center'
        tr.classList.add('trd')
        btn.innerHTML = 'Delete'
        btn.classList.add('btn')
        divmain.classList.add('dm')
        ed.innerHTML = 'Edit'
        ed.classList.add('ed')


        btn.onclick = () => {
            delet(elem)
        }
        ed.onclick = () => {
            edit(elem)
        }
        inp.onclick=()=>{
            edde(elem)
        }

        div.append(p, inp)
        divmain.append(div, btn, ed)
        td4.append(divmain)
        tr.append(td1, td2, td3, td4)
        table.append(tr)

    })
}
getUser()