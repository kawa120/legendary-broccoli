function fortun() {
    var array = ["大吉","中吉","中吉","小吉","小吉","吉","吉","凶"];

    // ランダムに 0〜配列長さ-1 の整数を取得
    var randomIndex = Math.floor(Math.random() * array.length);//0以上 8未満 の小数を切り捨てしてる。

    var message = array[randomIndex];

    var object = document.getElementById('uranai');

    if(message=="大吉"){
        object.innerHTML = '<h1 style= "color :gold;">'+message+'</h1>';
    }else if(message=="中吉"){
        object.innerHTML = '<h1 style= "color: silver;">'+message+'</h1>';
    }else if(message=="小吉"){
        object.innerHTML = '<h1 style=" color: brown;">'+message+'</h1>';
    }else if(message=="吉"){
        object.innerHTML = '<h1 style=" color: yellow;">'+message+'</h1>';
    }else if(message=="凶"){
        object.innerHTML = '<h1>'+message+'</h1>';
    }
    
}
