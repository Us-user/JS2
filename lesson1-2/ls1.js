//task1
// function qq(arr){
//     let cnt=0
//     let arr2=[]
//     arr.forEach((elem)=>{
//         for(let i of arr){
//             if(elem==i){
//                 cnt++
//             }
//         }
//         if(cnt==1){
//             arr2.push(elem)
//         }
//         cnt=0
//     })
//     return arr2.reduce((a,b)=>{
//         return a+b
//     },0)
// }
// console.log(qq([1,2,2,3,4,5,5]));


//task2
// function qq(arr){
//     let cnt=0
//     for(let i of arr){
//         let q=0
//         for(let e=2;e<i;e++){
//             if(i%e==0){
//                 q++
//             }
//         }
//         if(q==0){
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(qq([2,3,4,5,8,11]));


//part2
//task1
// function qq(obj,a){
//     let q=Object.keys(obj)
//     return q.includes(a)
// }
// console.log(qq({a:1,b:2},"b"));


//task2
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         q[obj[i]]=i
//     }
//     return q
// }
// console.log(qq({a: 1, b: 2}));


//task3
// function qq(obj,arr){{
//     let qq={}
//     for(let i of arr){
//         qq[i]=obj[i]
//     }
//     return qq
// }
// }
// console.log(qq({a: 1, b: 2, c: 3}, ["a", "c"]));


//task4
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         q[i]=obj[i]*2
//     }
//     return q
// }
// console.log(qq({a: 1, b: 2}));


//task5
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         if(obj[i]!=0 && obj[i]!=undefined && obj[i]!=null && obj[i]!=false){
//             q[i]=obj[i]

//         }
//     }
//     return q
// }
// console.log(qq({a: 1, b: 0, c: false, d: "hello"}));


//task6
// function qq(obj,func){
//     let q={}
//     for(let i in obj){
//         q[i]=func(obj[i])
//     }
//     return q
// }
// console.log(qq({a: 1, b: 2}, (x)=>x * 2));


//task7
// function qq(obj){
    // return Object.fromEntries(Object.entries(obj).filter((elem)=> [elem[0], typeof elem[1]=="string"]))
//     let q={}
//     for(let i in obj){
//         if(typeof obj[i]=="string"){
//             q[i]=obj[i]
//         }
//     }
//     return q
// }
// console.log(qq({a: 1, b: "hello", c: true, d: "world"}));


//task8
// function qq(obj,a){
//     return Object.fromEntries(Object.entries(obj).filter((elem)=>elem[1]>a))
// }
// console.log(qq({a: 1, b: 2, c: 3, d: 4}, 2));


//task9
// function qq(obj){
//     let q=0
//     let w=""
//     for(let i in obj){
//         if(obj[i].length>q){
//             q=obj[i].length
//             w=obj[i]
//         }
//     }
//     return w
// }
// console.log(qq({a: "short", b: "longjjer", c: "longest"}));


//task10
// function qq(obj,a){
//     let q=[]
//     for(let i in obj){
//         if(obj[i]==a){
//             q.push(i)
//         }
//     }
//     return q
// }
// console.log(qq({a: 1, b: 2, c: 1, d: 4}, 1));


//task11
// function qq(obj,a){
//     delete obj[a]
//     return obj
// }
// console.log(qq({a: 1, b: 2, c: 3}, "b"));


//task12
// function qq(obj){
//     let cnt=0
//     for(let i in obj){
//         if(typeof obj[i]=="number"){
//             cnt+=obj[i]
//         }
//     }
//     return cnt
// }
// console.log(qq({a: 1, b: 2, c: 3}));


//task13
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         if(typeof obj[i]!="string"){
//             q[i]=obj[i].toString()
//         }
//         else{
//             q[i]=obj[i]
//         }
//     }
//     return q
// }
// console.log(qq({a: 1, b: 2, c: 3}));


//task14
// function qq(obj){
//     return Object.fromEntries(Object.entries(obj).toReversed())
// }
// console.log(qq({a: 1, b: 2, c: 3}));


//task15
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         q[obj[i]]=i
//     }
//     let qw={}
//     for(let i in q){
//         qw[q[i]]=i
//     }
//     return qw
// }
// console.log(qq({a: 3, b: 1, c: 2}));


//task1
// function qq(obj){
//     return Object.fromEntries(Object.entries(obj).filter((q,w)=>w%2!=0))
// }
// console.log(qq({a: 1, b: 2, c: 3, d: 4}));


//task2
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         if(typeof obj[i]=="object"){
//             q[i]=obj[i]
//         }
//     }
//     return q
// }
// console.log(qq({a: 1, b: {inner: "object"}, c: 3, d: {another: "object"}}));


//tssk3
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         if(typeof obj[i]=="boolean"){
//             q[i]=obj[i]
//         }
//     }
//     return q
// }
// console.log(qq({a: true, b: false, c: 3, d: "hello"}));


//task4
// function qq(obj,a,b){
//     obj[a]=b
//     return obj
// }
// console.log(qq({a: 1, b: 2},"c", 3));


//task5
// function qq(obj){
//     let q={}
//     for(let i in obj){
//         q[i.toLowerCase()]=obj[i]
//     }
//     return q
// }
// console.log(qq({A: 1, B: 2, C: 3}));


//task6
// function qq(obj,a){
//     return Object.fromEntries(Object.entries(obj).map((elem)=>[elem[0],elem[1]*a]))
// }
// console.log(qq({a: 1, b: 2, c: 3}, 2));


//task7
// function qq(obj,a){
//     return Object.fromEntries(Object.entries(obj).map((elem)=>[elem[0],elem[1]/a]))
// }
// console.log(qq({a: 4, b: 6, c: 8}, 2));


//task8
// function qq(obj,a){
//     return Object.fromEntries(Object.entries(obj).map((elem)=>[elem[0],elem[1]=elem[1]+a]))
// }
// console.log(qq({a: "hello", b: "world", c: "foo"}, "!"));


//task9
// function qq(obj){
//     return Object.fromEntries(Object.entries(obj).map((elem)=>[elem[0],elem[1]<0 ? elem[1]*-1:elem[1]]))
// }
// console.log(qq({a: -1, b: 2, c: -3}));


//task10
// function qq(obj){
//     return Object.fromEntries(Object.entries(obj).map((elem)=>[elem[0],elem[1].split("").reverse().join("")]))
// }
// console.log(qq({a: "hello", b: "world", c: "foo"}));