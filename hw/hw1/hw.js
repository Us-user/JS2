let div=document.querySelector("#div")
let main=document.createElement("div")
let tab=document.createElement("div")
let h1=document.createElement("h1")
let h2=document.createElement("h4")
let table=document.createElement("table")
//первая строка
let tr1=document.createElement("tr")
let th1=document.createElement("th")
let th2=document.createElement("th")
let th3=document.createElement("th")
let check=document.createElement("input")
let th4=document.createElement("th")
let th4div=document.createElement("div")
let img1=document.createElement("img")
let p1=document.createElement("p")
let th5=document.createElement("th")
let th5div=document.createElement("div")
let th5div1=document.createElement("div")
let img3=document.createElement("img")
let p2=document.createElement("p")
let img2=document.createElement("img")
let th6=document.createElement("th")
let th6div1=document.createElement("div")
let th6div=document.createElement("div")
let img4=document.createElement("img")
let p3=document.createElement("p")
let img5=document.createElement("img")
let th7=document.createElement("th")
let th7div=document.createElement("div")
let img6=document.createElement("img")
let p4=document.createElement("p")
let img7=document.createElement("img")
let th7div1=document.createElement("div")
let th8=document.createElement("th")
let p5=document.createElement("p")
let img8=document.createElement("img")
let th8div=document.createElement("div")
let th9=document.createElement("th")

//вторая строка
let tr2=document.createElement("tr")
let td1=document.createElement("td")
let td1img1=document.createElement("img")
let td2=document.createElement("td")
let p6=document.createElement("p")
let td3=document.createElement("td")
let check1=document.createElement("input")
let td4=document.createElement("td")
let img9=document.createElement("img")
let td5=document.createElement("td")
let p7=document.createElement("p")
let td6=document.createElement("td")
let p8=document.createElement("td")
let td7=document.createElement("td")
let p9=document.createElement("td")
let td8=document.createElement("td")
let div1=document.createElement("div")
let p10=document.createElement("p")
let td9=document.createElement("td")
let q21=document.createElement('div')
let q22=document.createElement('div')
let q23=document.createElement('div')
let q24=document.createElement('div')

//третья строка
let tr3=document.createElement("tr")
let td31=document.createElement("td")
let img13=document.createElement("img")
let td32=document.createElement("td")
let p11=document.createElement("p")
let td33=document.createElement("td")
let check2=document.createElement("input")
let td34=document.createElement("td")
let img14=document.createElement('img')
let td35=document.createElement("td")
let p12=document.createElement("p")
let td36=document.createElement("td")
let p13=document.createElement("p")
let td37=document.createElement("td")
let p14=document.createElement("P")
let td38=document.createElement("td")
let div6=document.createElement("div")
let p15=document.createElement('p')

let td39=document.createElement("td")
let q31=document.createElement('div')
let q32=document.createElement('div')
let q33=document.createElement('div')
let q34=document.createElement('div')

//четвертая строка
let tr4=document.createElement('tr')

let td41=document.createElement('td')
let img18=document.createElement('img')
let td42=document.createElement('td')
let td43=document.createElement('td')
let check3=document.createElement('input')
let td44=document.createElement('td')
let img19=document.createElement('img')
let td45=document.createElement('td')
let td46=document.createElement('td')
let td47=document.createElement('td')
let td48=document.createElement('td')
let div11=document.createElement('div')
let p16=document.createElement('p')
let td49=document.createElement('td')
let q41=document.createElement('div')
let q42=document.createElement('div')
let q43=document.createElement('div')
let q44=document.createElement('div')


//пятая строка
let tr5=document.createElement('tr')
let td51=document.createElement('td')
let img20=document.createElement('img')
let td52=document.createElement('td')
let td53=document.createElement('td')
let check4=document.createElement('input')
let td54=document.createElement('td')
let img21=document.createElement('img')
let td55=document.createElement('td')
let td56=document.createElement('td')
let td57=document.createElement('td')
let td58=document.createElement('td')
let div12=document.createElement('div')
let p17=document.createElement('p')
let td59=document.createElement('td')
let q51=document.createElement('div')
let q52=document.createElement('div')
let q53=document.createElement('div')
let q54=document.createElement('div')

//шестая строка
let tr6=document.createElement("tr")
let td61=document.createElement('td')
let img22=document.createElement('img')
let td62=document.createElement('td')
let td63=document.createElement('td')
let check5=document.createElement('input')
let td64=document.createElement('td')
let img23=document.createElement('img')
let td65=document.createElement('td')
let td66=document.createElement('td')
let td67=document.createElement('td')
let td68=document.createElement('td')
let div13=document.createElement('div')
let p18=document.createElement('p')
let td69=document.createElement('td')
let q61=document.createElement('div')
let q62=document.createElement('div')
let q63=document.createElement('div')
let q64=document.createElement('div')

//седьмая строка
let tr7=document.createElement('tr')
let td71=document.createElement('td')
let img24=document.createElement('img')
let td72=document.createElement('td')
let td73=document.createElement('td')
let check6=document.createElement('input')
let td74=document.createElement('td')
let img25=document.createElement('img')
let td75=document.createElement('td')
let td76=document.createElement('td')
let td77=document.createElement('td')
let td78=document.createElement('td')
let div14=document.createElement('div')
let p19=document.createElement('p')
let td79=document.createElement('td')
let q71=document.createElement('div')
let q72=document.createElement('div')
let q73=document.createElement('div')
let q74=document.createElement('div')


main.style.background="#45BE87"
main.style.padding="10px"
main.style.borderRadius="30px"
main.style.fontSize="40px"
h1.innerHTML="Vuetable 2"
h1.style.marginTop="10px"
h1.style.marginBottom="20px"
h2.style.marginBottom="26px"
h1.style.color="white"
h1.style.textAlign="center"
h2.innerHTML="A datatable component for Vue.js"
h2.style.color="white"
h2.style.textAlign="center"
h2.style.color="#F1F1F1"
tab.style.width="94%"
tab.style.margin="auto"
tab.style.padding="18px"
tab.style.borderRadius="10px"
tab.style.backgroundColor="white"
th2.innerHTML="No."
th4div.style.display="flex"
th4div.style.gap="8px"
th4div.style.alignItems="center"
img1.style.width="32px"
img1.src='https://png.klev.club/uploads/posts/2024-04/png-klev-club-rxmn-p-menyu-ikonka-png-2.png'
p1.innerHTML="Detail"
table.style.fontSize="26px"
table.style.width="98%"
table.style.margin="auto"
check.type="checkbox"
img2.src='https://cdn-icons-png.flaticon.com/512/25/25223.png'
img2.style.width="32px"
th5div.style.display="flex"
th5div.style.alignItems="center"
p2.innerHTML="FullName"
img3.src='https://papik.pro/uploads/posts/2023-03/1678655092_papik-pro-p-bloknot-cherno-belii-risunok-37.jpg'
img3.style.width="32px"
th5div1.style.display="flex"
th9.innerHTML="Actions"
th5div1.style.alignItems="center"
th5div1.style.gap="7px"
th5div.style.gap="14px"
th6div.style.display="flex"
th6div1.style.display="flex"
img4.src='https://cdn-icons-png.flaticon.com/512/84/84139.png'
img4.style.width="28px"
p3.innerHTML="Email"
img5.src='https://cdn-icons-png.flaticon.com/512/60/60640.png'
img5.style.width="20px"
th6div1.style.alignItems="center"
th6div.style.alignItems="center"
th6div.style.gap="10px"
th6div1.style.gap="16px"
th7div1.style.display="flex"
th7div.style.display="flex"
img6.src='https://cdn-icons-png.flaticon.com/512/2773/2773213.png'
p4.innerHTML="Birthday"
img7.src='https://cdn-icons-png.flaticon.com/512/60/60640.png'
img6.style.width="28px"
img7.style.width="20px"
th7div1.style.alignItems="center"
th7div1.style.gap="12px"
th7div.style.gap="8px"
th7div.style.alignItems="center"
th8div.style.display="flex"
th8div.style.alignItems="center"
p5.innerHTML="Gender"
img8.src='https://cdn-icons-png.flaticon.com/512/60/60640.png'
img8.style.width="20px"
th8div.style.gap="12px"
check.style.width="20px"
check.style.height="20px"


//
tr2.style.textAlign="center"
td1img1.src='https://mywebicons.ru/i/jpg/8fb560e3a68507a40460cabefb0053bf.jpg'
td1img1.style.width="24px"
p6.innerHTML=1
check1.type="checkbox"
check1.style.width="18px"
check1.style.height="18px"
img9.src="https://cdn.vectorstock.com/i/1000v/21/21/arrow-icon-white-on-the-blue-background-vector-3452121.avif"
img9.style.width="20px"
p7.innerHTML="Adella Bednar"
td5.style.textAlign="start"
p8.innerHTML="adell@example.com"
td6.style.textAlign="start"
p9.innerHTML="18-May-1990"
div1.style.background="#FF1493"
p10.innerHTML="Female"
p10.style.color="white"
div1.style.borderRadius="10px"
div1.style.width="80%"
p10.style.padding="8px"
q21.style.display="flex"
q21.style.justifyContent="space-around"
q22.style.width="30px"
q22.style.height="30px"
q23.style.width="30px"
q23.style.height="30px"
q24.style.width="30px"
q24.style.height="30px"
q22.style.background="red"
q23.style.background="blue"
q24.style.background="green"


tr3.style.textAlign="center"
img13.src='https://mywebicons.ru/i/jpg/8fb560e3a68507a40460cabefb0053bf.jpg'
img13.style.width="24px"
p11.innerHTML="2"
check2.type="checkbox"
check2.style.width="18px"
check2.style.height="18px"
img14.src="https://cdn.vectorstock.com/i/1000v/21/21/arrow-icon-white-on-the-blue-background-vector-3452121.avif"
img14.style.width="20px"
p12.innerHTML="Ahmad Odella"
td35.style.textAlign="start"
p13.innerHTML="ikulas@example.com"
td36.style.textAlign="start"
p14.innerHTML="12-Sep-1992"
td37.style.textAlign="start"
p15.innerHTML="Male"
div6.style.background="blue"
p15.style.color="white"
div6.style.borderRadius="10px"
div6.style.width="80%"
p15.style.padding="8px"
q31.style.display="flex"
q31.style.justifyContent="space-around"
q32.style.width="30px"
q32.style.height="30px"
q33.style.width="30px"
q33.style.height="30px"
q34.style.width="30px"
q34.style.height="30px"
q32.style.background="red"
q33.style.background="blue"
q34.style.background="green"


tr4.style.textAlign="center"
img18.src='https://mywebicons.ru/i/jpg/8fb560e3a68507a40460cabefb0053bf.jpg'
img18.style.width="24px"
td42.innerHTML=3
check3.type="checkbox"
check3.style.width="18px"
check3.style.height='18px'
img19.src='https://cdn.vectorstock.com/i/1000v/21/21/arrow-icon-white-on-the-blue-background-vector-3452121.avif'
img19.style.width='20px'
td45.innerHTML="Alexane Bruen"
td46.innerHTML="green32@example.com"
td45.style.textAlign="start"
td47.style.textAlign="start"
td46.style.textAlign="start"
td47.innerHTML="10-Oct-1991"
p16.innerHTML="Male"
div11.style.background="blue"
div11.style.borderRadius="10px"
p16.style.padding="8px"
div11.style.width="80%"
p16.style.color="white"
q41.style.display="flex"
q41.style.justifyContent="space-around"
q42.style.width="30px"
q42.style.height="30px"
q43.style.width="30px"
q43.style.height="30px"
q44.style.width="30px"
q44.style.height="30px"
q42.style.background="red"
q43.style.background="blue"
q44.style.background="green"

tr5.style.textAlign="center"
img20.src='https://mywebicons.ru/i/jpg/8fb560e3a68507a40460cabefb0053bf.jpg'
img20.style.width="24px"
td52.innerHTML=4
check4.type="checkbox"
check4.style.width="18px"
check4.style.height="18px"
img21.src='https://cdn.vectorstock.com/i/1000v/21/21/arrow-icon-white-on-the-blue-background-vector-3452121.avif'
img21.style.width='20px'
td55.innerHTML='Alfonzo Datchz'
td55.style.textAlign='start'
td56.innerText='alfondatch@example.com'
td56.style.textAlign="start"
td57.innerHTML="24-Apr-1979"
td57.style.textAlign='start'
p17.innerHTML="Male"
div12.style.background="blue"
p17.style.padding="8px"
div12.style.width='80%'
p17.style.color='white'
div12.style.borderRadius='10px'
q51.style.display="flex"
q51.style.justifyContent="space-around"
q52.style.width="30px"
q52.style.height="30px"
q53.style.width="30px"
q53.style.height="30px"
q54.style.width="30px"
q54.style.height="30px"
q52.style.background="red"
q53.style.background="blue"
q54.style.background="green"

tr6.style.textAlign="center"
img22.src='https://mywebicons.ru/i/jpg/8fb560e3a68507a40460cabefb0053bf.jpg'
img22.style.width='24px'
td62.innerHTML='5'
check5.type='checkbox'
check5.style.width="18px"
check5.style.height="18px"
img23.src='https://cdn.vectorstock.com/i/1000v/21/21/arrow-icon-white-on-the-blue-background-vector-3452121.avif'
img23.style.width='20px'
td65.innerHTML='Abdres Smith'
td65.style.textAlign="start"
td66.innerHTML='maruek13@example.com'
td66.style.textAlign='start'
td67.innerHTML='24-Dec-1984'
td67.style.textAlign='start'
p18.innerHTML="Male"
div13.style.background="blue"
p18.style.padding="8px"
div13.style.width='80%'
p18.style.color='white'
div13.style.borderRadius='10px'
q61.style.display="flex"
q61.style.justifyContent="space-around"
q62.style.width="30px"
q62.style.height="30px"
q63.style.width="30px"
q63.style.height="30px"
q64.style.width="30px"
q64.style.height="30px"
q62.style.background="red"
q63.style.background="blue"
q64.style.background="green"

tr7.style.textAlign="center"
img24.src='https://mywebicons.ru/i/jpg/8fb560e3a68507a40460cabefb0053bf.jpg'
img24.style.width='24px'
td72.innerHTML='6'
check6.type='checkbox'
check6.style.width="18px"
check6.style.height="18px"
img25.src='https://cdn.vectorstock.com/i/1000v/21/21/arrow-icon-white-on-the-blue-background-vector-3452121.avif'
img25.style.width='20px'
td75.innerHTML='Arnold Scwarthiger'
td75.style.textAlign="start"
td76.innerHTML='arnold78@example.com'
td76.style.textAlign='start'
td77.innerHTML='03-Oct-1964'
td77.style.textAlign='start'
p19.innerHTML="Male"
div14.style.background="blue"
p19.style.padding="8px"
div14.style.width='80%'
p19.style.color='white'
div14.style.borderRadius='10px'
q71.style.display="flex"
q71.style.justifyContent="space-around"
q72.style.width="30px"
q72.style.height="30px"
q73.style.width="30px"
q73.style.height="30px"
q74.style.width="30px"
q74.style.height="30px"
q72.style.background="red"
q73.style.background="blue"
q74.style.background="green"




div.append(main)
main.append(h1,h2,tab)
tab.append(table)
table.append(tr1,tr2,tr3,tr4,tr5,tr6,tr7)
tr1.append(th1,th2,th3,th4,th5,th6,th7,th8,th9)
th3.append(check)
th4.append(th4div)
th4div.append(img1,p1)
th5.append(th5div)
th5div.append(th5div1,img2)
th5div1.append(img3,p2)
th6.append(th6div1)
th6div1.append(th6div,img5)
th6div.append(img4,p3)
th7.append(th7div1)
th7div1.append(th7div,img7)
th7div.append(img6,p4)
th8.append(th8div)
th8div.append(p5,img8)

tr2.append(td1,td2,td3,td4,td5,td6,td7,td8,td9)
td1.append(td1img1)
td2.append(p6)
td3.append(check1)
td4.append(img9)
td5.append(p7)
td6.append(p8)
td7.append(p9)
td8.append(div1)
div1.append(p10)
td9.append(q21)
q21.append(q22,q23,q24)

tr3.append(td31,td32,td33,td34,td35,td36,td37,td38,td39)
td31.append(img13)
td32.append(p11)
td33.append(check2)
td34.append(img14)
td35.append(p12)
td36.append(p13)
td37.append(p14)
td38.append(div6)
div6.append(p15)
td39.append(q31)
q31.append(q32,q33,q34)


tr4.append(td41,td42,td43,td44,td45,td46,td47,td48,td49)
td41.append(img18)
td43.append(check3)
td44.append(img19)
td48.append(div11)
div11.append(p16)
td49.append(q41)
q41.append(q42,q43,q44)

tr5.append(td51,td52,td53,td54,td55,td56,td57,td58,td59)
td51.append(img20)
td53.append(check4)
td54.append(img21)
td58.append(div12)
div12.append(p17)
td59.append(q51)
q51.append(q52,q53,q54)

tr6.append(td61,td62,td63,td64,td65,td66,td67,td68,td69)
td61.append(img22)
td63.append(check5)
td64.append(img23)
td68.append(div13)
div13.append(p18)
td69.append(q61)
q61.append(q62,q63,q64)

tr7.append(td71,td72,td73,td74,td75,td76,td77,td78,td79)
td71.append(img24)
td73.append(check6)
td74.append(img25)
td78.append(div14)
div14.append(p19)
td79.append(q71)
q71.append(q72,q73,q74)
