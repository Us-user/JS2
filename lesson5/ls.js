let box=document.querySelector('#box')
let modal=document.querySelector('.modal')
let open=document.querySelector('.add')
let plus=document.querySelector('.addmain')
let imgadd=document.querySelector('.imgadd')
let nameadd=document.querySelector('.nameadd')
let jobadd=document.querySelector('.jobadd')

let data=[
     {
        id:1,
        name: 'Joun Doe',
        job: 'Developer',
        avatar: 'https://www.w3schools.com/howto/img_avatar.png',
        status:false
    },
    {
        id:2,
        name: 'Natasha',
        job: 'Designer',
        avatar: 'https://www.w3schools.com/howto/img_avatar2.png',
        background:'green',
        status:false
    }
]

function del(id){
    data=data.filter((elem)=>elem.id!=id)
    qq()
}

open.onclick=()=>{
    modal.showModal()
}

plus.onclick=()=>{
    let newUser={
        id: new Date().getTime(),
        name:nameadd.value,
        job:jobadd.value,
        avatar:imgadd.value
    }
    data.push(newUser)
    qq()
    modal.close()
}

function chec(el){
    data=data.map((e)=>{
        if(e.id==el.id){
            console.log(e.status);
            return{
                ...e,
                status: !e.status
            }
        }
        return e
    })
    qq()
}



function qq(){
    box.innerHTML=""
    data.forEach((elem)=>{
        let qw=document.createElement('div')
        let ava=document.createElement('img')
        let name=document.createElement('h1')
        let job=document.createElement('p')
        let btn=document.createElement('button')
        let check=document.createElement('input')

        ava.src=elem.avatar
        ava.alt=elem.avatar
        check.type='checkbox'        
        name.innerHTML=elem.name
        job.innerHTML=elem.job
        qw.style.display='flex'
        qw.style.flexDirection='column'
        btn.innerHTML='delete'
        qw.style.width='240px'
        check.checked=elem.status

        if(elem.status){
            name.style.textDecoration='line-through'
        }
        check.onclick=()=>{
            chec(elem)
        }

        btn.onclick=()=>{
            del(elem.id)
        }
        qw.append(ava,name,job,check,btn)
        box.append(qw)
    })
}
qq()
