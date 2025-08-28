function datatimeshow(){
    var datatime= new Date;

    var year= datatime.getFullYear();
    var month = datatime.getMonth();
    var day = datatime.getMonth();
    var hour = datatime.getHours();
    var minute = datatime.getMinutes();
    var second = datatime.getSeconds();

    var datatimeview= year +"年" + month + "月" + day + "日" + hour + "時" + minute + "分" + second +"秒";

    var object = document.getElementById("datatime");

    object.innerHTML = datatimeview;

};

for (let i = 0; i < 30; i++) {
    if(i%3==0 && i%5==0){
        console.log('FizzBuzz');
    }else if(i%3==0){
        console.log('Fizz');
    }else if(i%5==0){
        console.log('Buzz');
    }else{
        console.log(i);
    }
}

