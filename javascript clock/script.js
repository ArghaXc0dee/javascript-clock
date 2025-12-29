const time =document.getElementById('time');
const timeformat=document.getElementById('time-format');
document.addEventListener('DOMContentLoaded',()=>{
    setInterval(showTime,1000);
});
const showTime=()=>{
    let date=new Date();
    let hrs= date.getHours();
    let mins= date.getMinutes();
    let secs=date.getSeconds();
    console.log("hours"+hrs+"mins"+mins+"secs"+secs);
        timeformat.innerHTML=hrs>12?"PM":"AM";

    hrs=hrs>12?`${hrs-12}`:hrs;
    hrs=hrs<10?`0${hrs}`:hrs;
    mins=mins<10?`0${mins}`:mins;
    secs=secs<10?`0${secs}`:secs;


    time.innerHTML=`${hrs}:${mins}:${secs}`;
}