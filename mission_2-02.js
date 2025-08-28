var text = prompt('表示するメッセージ', '初期値（省略可能）');//アラートみたいにできて、入力ができる。

var object = document.getElementById('greeting');
object.innerHTML=text;//innerHTMLは、要素の取得と、変更をすることができる。