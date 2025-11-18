let box = document.querySelector('#box')

let person = [
    {
        id:1,
        name: 'Joun Doe',
        job: 'Developer',
        avatar: 'https://www.w3schools.com/howto/img_avatar.png',
        background:'blue'
    },
    {
        id:2,
        name: 'Natasha',
        job: 'Designer',
        avatar: 'https://www.w3schools.com/howto/img_avatar2.png',
        background:'green'
    }
]

box.style.display="flex"
box.style.gap='20px'

function qwq(id){
    person=person.filter((elem)=>elem.id!=id)
    qq()
}

function qq(){
    box.innerHTML=""
    person.forEach((elem) => {
    let main=document.createElement('div')
    let div = document.createElement('div')
    let img = document.createElement('img')
    let h2 = document.createElement('h2')
    let p = document.createElement('p')
    let btn=document.createElement('button')
    img.src = elem.avatar
    img.alt = elem.avatar
    h2.innerHTML = elem.name
    p.innerHTML = elem.job
    img.width = '200'
    main.style.textAlign='center'
    main.style.background=elem.background
    main.style.color='white'
    main.style.borderRadius='10%'
    img.style.borderRadius='10%'
    btn.innerHTML='Delete'
    btn.onclick=()=>{
        qwq(elem.id)
    }
    div.append(h2, p, btn)
    main.append(img, div)
    box.append(main)
})
}


qq()

