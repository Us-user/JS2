let main = document.querySelector("#main")
let add = document.querySelector('#q2')
let add2 = document.querySelector('#jk')
let tit = document.querySelector('#p1')
let inn = document.querySelector('#p2')
let col = document.querySelector('#p3')
let n1 = document.querySelector('.n1')
let n2 = document.querySelector('.n2')
let n3 = document.querySelector('.n3')
let edit = document.querySelector('#jk1')


let task = [
    {
        id: 1,
        title: 'The first ',
        inf: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, sapiente.',
        sel: 'work'
    },
    {
        id: 2,
        title: 'The first tast title',
        inf: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, sapiente.',
        sel: 'study'
    },
    {
        id: 3,
        title: 'The first tast title',
        inf: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, sapiente.',
        sel: 'family'
    }
]



add.onclick = () => {
    modal.style.display = 'block'
}

var modal = document.getElementById("myModal");
var span = document.getElementsByClassName("close")[0];
span.onclick = function () {
    modal.style.display = "none";
}

add2.onclick = () => {
    let newUser = {
        id: new Date().getTime(),
        title: tit.value,
        inf: inn.value,
        sel: col.value
    }    
    task.push(newUser)
    list()
}

var l1 = document.getElementById("l1");
var span = document.getElementsByClassName("l4")[0];
span.onclick = function () {
    l1.style.display = "none";
}

let idx=0
function qwq(el){
    l1.style.display='block'    
    n1.value=el.title
    n2.value=el.inf
    n3.value=el.sel
    idx=el.id
}

edit.onclick=()=>{
    task=task.map((em)=>{
        if(idx==em.id){
            return {
                ...em,
                title:n1.value,
                inf:n2.value,
                // sel:n3.value
            }
        }
        return em
    })
    list()
    l1.style.display='none'
}

function del(id) {
    task = task.filter((elem) => elem.id != id)
    list()
}

function list() {
    main.innerHTML = ""
    task.forEach((elem) => {
        let box = document.createElement('div')
        let h1 = document.createElement('h1')
        let p = document.createElement('p')
        let div = document.createElement('div')
        let div3 = document.createElement('div')
        let inp = document.createElement('input')
        let p1 = document.createElement('p')
        let div2 = document.createElement('div')
        let img = document.createElement('img')
        let img2 = document.createElement('img')

        img.src = 'https://www.svgrepo.com/show/42233/pencil-edit-button.svg'
        img2.src = 'https://uxwing.com/wp-content/themes/uxwing/download/user-interface/red-trash-can-icon.png'
        h1.innerHTML = elem.title
        p.innerHTML = elem.inf
        p.style.overflowY='auto'
        p.style.minHeight='60px'
        box.style.background = elem.sel == 'work' ? 'blue' : elem.sel == 'study' ? 'purple' : elem.sel == 'entertainment' ? 'green' : 'aqua'
        box.style.width = '43%'
        box.style.color = 'white'
        box.style.padding = '10px 16px'
        box.style.borderRadius = '10px'
        box.style.marginTop = '20px'
        box.style.height = '240px'
        box.style.display = 'flex'
        box.style.justifyContent = 'space-between'
        box.style.flexDirection = 'column'
        div.style.display = 'flex'
        div.style.justifyContent = 'space-between'
        div.style.alignItems = 'center'
        div3.style.display = 'flex'
        div3.style.gap = '5px'
        div3.style.alignItems = 'center'
        inp.type = 'checkbox'
        p1.innerHTML = 'Done'
        img.style.width = '20px'
        img.style.height = '20px'
        img2.style.height = '20px'
        img2.style.width = '20px'
        div2.style.display = 'flex'
        div2.style.gap = '10px'

        inp.onclick = () => {
            h1.style.textDecoration = 'line-through'
        }

        img2.onclick = () => {
            del(elem.id)
        }

        img.onclick = () => {
            qwq(elem)
        }

        box.append(h1, p, div)
        div.append(div2, div3)
        div2.append(img, img2)
        div3.append(inp, p1)
        main.append(box)
    })
}
list()