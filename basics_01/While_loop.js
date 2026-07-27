/*let a=0;
while (a<=10){
    console.log(a);
    a++;
}

let i=0;
while (i<=20){
    i++;
    if (i===5){
        continue;
    }
    if(i===15){
        break;
    }
    console.log(i);
}*/

let i=1
while(i<=3){
    let j=1;
    while(j<=10){
        console.log(i+"X"+j+"="+(i*j))
        j++;
    }
    i++;
}