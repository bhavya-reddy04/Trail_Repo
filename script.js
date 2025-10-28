function showTime(){
    Document,etElementBId('currentTime').innerHTML=new Date().toString();
}
showTime();
    setInterval(function(){
        showTime();
    },1000); 