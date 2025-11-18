let main = document.querySelector('.main')
let add = document.querySelector('.q4')
let modal = document.querySelector('#dialog')
let modal2 = document.querySelector('#dialog2')
let modal3 = document.querySelector('#dialog3')
let modal4 = document.querySelector('#dialog4')
let modcl = document.querySelector('.q14')
let modcl2 = document.querySelector('.q16')
let adda = document.querySelector('#q15')
let img = document.querySelector('.img')
let nam = document.querySelector('.name')
let name2 = document.querySelector('.name2')
let email = document.querySelector('.email')
let state = document.querySelector('#status')
let city = document.querySelector('#city')
let number = document.querySelector('.number')
let table = document.querySelector('table')
let dark = document.querySelector('.qw1')
let white = document.querySelector('.qw2')
let padd = document.querySelector('.qw3')
let del = document.querySelector('.qw5')
let edit = document.querySelector('.qw6')
let save = document.querySelector('.qw9')
let cancel = document.querySelector('.qw10')
let profile = document.querySelector('.qw11')
// let p1=document.querySelector('.p1')

let edimg = document.querySelector('.edimg')
let edname = document.querySelector('.edname')
let edname2 = document.querySelector('.edname2')
let edemail = document.querySelector('.edemail')
let edstatus = document.querySelector('#edstatus')
let edcity = document.querySelector('#edcity')
let ednumber = document.querySelector('.ednumber')

let list = [
    {
        id: 1,
        image: 'https://www.w3schools.com/howto/img_avatar2.png',
        name: 'Umar',
        surname: "Sharipov",
        email: 'qwqwqw@example.com',
        status: "Active",
        city: "Dushanbe",
        phone: "918150099"
    },
    {
        id: 2,
        image: 'https://www.w3schools.com/howto/img_avatar2.png',
        name: 'Umar',
        surname: "Sharipov",
        email: 'qwqwqw@example.com',
        status: "Inactive",
        city: "Dushanbe",
        phone: "918150099"
    }
]


add.onclick = () => {
    modal.showModal()
}

modcl.onclick = () => {
    modal.close()
}
modcl2.onclick = () => {
    modal.close()
}

cancel.onclick = () => {
    modal3.close()
}
function info(el) {
    modal2.showModal()
    profile.onclick = () => {
        modal4.innerHTML = ""
        modal4.showModal()
        modal2.close()

        let imgpr = document.createElement('img')
        let namepr = document.createElement('h2')
        let emailpr = document.createElement('p')
        let div1 = document.createElement('div')
        let p1 = document.createElement('p')
        let p11 = document.createElement('p')
        let div2 = document.createElement('div')
        let p2 = document.createElement('p')
        let p22 = document.createElement('p')
        let div3 = document.createElement('div')
        let p3 = document.createElement('p')
        let p33 = document.createElement('p')
        let div = document.createElement('div')
        let img = document.createElement('img')
        let h2 = document.createElement('h2')
        let divmain=document.createElement('div')
        let del=document.createElement('button')
        let imged=document.createElement('img')
        let ped=document.createElement('p')
        let can=document.createElement('button')
        let imgcan=document.createElement('img')
        let pcan=document.createElement('p')


        imged.src='./img/Masked Icon.svg'
        ped.innerHTML='EDIT'
        can.classList.add('l2')
        pcan.innerHTML='DELETE'
        imgcan.src='./img/DeleteFilled.svg'
        del.classList.add('l1')
        imgpr.src = el.image
        namepr.innerHTML = el.name + " " + el.surname
        imgpr.classList.add('w1')
        emailpr.innerHTML = el.email
        p1.innerHTML = 'City'
        p11.innerHTML = el.city
        p2.innerHTML = 'Status'
        p22.innerHTML = el.status
        p3.innerHTML = 'Phone'
        p33.innerHTML = el.phone
        p22.style.color = 'white'
        p22.classList.add('q22')
        h2.innerHTML = 'User info'
        img.src = './img/clear.svg'
        img.classList.add('p1')
        div.classList.add('p2')
        el.status != 'Active' ? [p22.style.background = '#748998', p22.style.width = '49px'] : p22.style.background = '#259323'


        img.onclick = () => {
            modal4.close()
        }
        del.onclick=()=>{
            modal3.showModal()
            modal4.close()
        }   
        can.onclick=()=>{
            modal4.close()
            list=list.filter((elem)=>elem.id!=el.id)
            AllUser()
        }

        del.append(imged,ped)
        can.append(imgcan,pcan)
        divmain.append(del,can)
        div1.append(p1, p11)
        div2.append(p2, p22)
        div3.append(p3, p33)
        div.append(img, h2)
        modal4.append(div, imgpr, namepr, emailpr, div1, div2, div3,divmain)


    }

}

function modcl3(el) {
    modal2.showModal()
    del.onclick = () => {
        list = list.filter((elem) => elem.id != el.id)
        AllUser()
        modal2.close()
    }
}
let idx = 0
function edt(el) {
    modal2.showModal()
    edit.onclick = () => {
        modal3.showModal()
        edimg.value = el.image
        edname2.value = el.surname
        edname.value = el.name
        edemail.value = el.email
        edstatus.value = el.status
        edcity.value = el.city
        ednumber.value = el.phone
        idx = el.id
        modal2.close()
    }
}

save.onclick = () => {
    list = list.map((elem) => {
        if (elem.id == idx) {
            return {
                ...elem,
                image: edimg.value,
                name: edname.value,
                surname: edname2.value,
                email: edemail.value,
                status: edstatus.value,
                city: edcity.value,
                phone: ednumber.value
            }
        }
        return elem
    })
    AllUser()
    modal3.close()
}


dark.onclick = () => {
    document.body.style.background = '#2f2e2eff'
    document.body.style.color = 'white'
    table.style.color = '#2f2e2eff'
    modal.style.background = '#2f2e2eff'
    padd.style.color = 'white'
}

white.onclick = () => {
    document.body.style.background = 'white'
    document.body.style.color = 'black'
    table.style.color = 'default'
    modal.style.background = 'white'
}

adda.onclick = () => {
    let newUser = {
        id: new Date().getTime(),
        image: img.value,
        name: nam.value,
        surname: name2.value,
        email: email.value,
        status: state.value,
        city: city.value,
        phone: number.value
    }
    list.push(newUser)
    AllUser()
    modal.close()
}

function AllUser() {
    table.innerHTML = ''
    let tr1 = document.createElement('tr')
    let th1 = document.createElement('th')
    let th2 = document.createElement('th')
    let th3 = document.createElement('th')
    let th4 = document.createElement('th')
    let th5 = document.createElement('th')
    let div1 = document.createElement('div')
    let div2 = document.createElement('div')
    let div3 = document.createElement('div')
    let div4 = document.createElement('div')
    div1.classList.add('tr1')
    div2.classList.add('tr1')
    div3.classList.add('tr1')
    div4.classList.add('tr1')
    let img1 = document.createElement('img')
    let img2 = document.createElement('img')
    let img3 = document.createElement('img')
    let img4 = document.createElement('img')
    let img5 = document.createElement('img')
    let p1 = document.createElement('p')
    let p2 = document.createElement('p')
    let p3 = document.createElement('p')
    let p4 = document.createElement('p')

    p1.innerHTML = 'Name'
    p2.innerHTML = 'City'
    p3.innerHTML = 'Statys'
    p4.innerHTML = 'Phone'
    tr1.classList.add('trmain')
    img1.src = './img/user-icon.svg'
    img2.src = './img/Lock.svg'
    img3.src = './img/Timer.svg'
    img4.src = './img/tag.svg'
    img5.src = './img/Action-Section.svg'

    th1.append(div1)
    div1.append(img1, p1)
    th2.append(div2)
    div2.append(img2, p2)
    th3.append(div3)
    div3.append(img3, p3)
    th4.append(div4)
    div4.append(img4, p4)
    th5.append(img5)
    tr1.append(th1, th2, th3, th4, th5)
    table.append(tr1)

    list.forEach((elem) => {
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let img = document.createElement('img')
        let div2 = document.createElement('div')
        let h3 = document.createElement('h3')
        let p = document.createElement('p')
        let td2 = document.createElement('td')
        let td3 = document.createElement('td')
        let td4 = document.createElement('td')
        let p2 = document.createElement('p')
        let td5 = document.createElement('td')
        let img2 = document.createElement('img')

        img2.src = "./img/Action-Section.svg"
        h3.innerHTML = elem.name + " " + elem.surname
        p.innerHTML = elem.email
        td2.innerHTML = elem.city
        p2.innerHTML = elem.status
        p2.classList.add('q22')
        td3.classList.add('q21')
        td4.innerHTML = elem.phone
        td1.classList.add('q18')
        tr.classList.add('q20')
        div2.classList.add('q19')
        elem.status != 'Active' ? [p2.style.background = '#748998', p2.style.width = '49px'] : p2.style.background = '#259323'
        img.src = elem.image
        img.classList.add('q17')

        img2.onclick = () => {
            modcl3(elem)
            edt(elem)
            info(elem)
        }


        td1.append(img, div2)
        div2.append(h3, p)
        td3.append(p2)
        td5.append(img2)
        tr.append(td1, td2, td3, td4, td5)
        table.append(tr)
    })
}
AllUser()