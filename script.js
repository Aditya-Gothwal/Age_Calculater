function calculateAge(){

let d=parseInt(document.getElementById("bd").value);
let m=parseInt(document.getElementById("bm").value);
let y=parseInt(document.getElementById("by").value);

let D=parseInt(document.getElementById("cd").value);
let M=parseInt(document.getElementById("cm").value);
let Y=parseInt(document.getElementById("cy").value);

let date=[31,28,31,30,31,30,31,31,30,31,30,31];

if((Y%400==0)||(Y%4==0 && Y%100!=0)){
    date[1]=29;
}

let ty=Y-y;
let tm=M-m;
let td=D-d;

let ay=ty-1;
let am=12+tm-1;
let ad;

if(M==1){
    ad=31+td;
}
else{
    ad=date[M-2]+td;
}


if(M==1){
    if(ad>=31){
        am++;
        ad-=31;
    }
}
else{
    if(ad>=date[M-2]){
        am++;
        ad-=date[M-2];
    }
}
if(am>=12){
    ay++;
    am-=12;
}

document.getElementById("answer").innerHTML=
`You are <span>${ay}</span> years,
<span>${am}</span> months,
<span>${ad}</span> days old.`;

}