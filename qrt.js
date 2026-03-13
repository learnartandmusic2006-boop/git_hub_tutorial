import qr from 'qrcode';
import ck from 'chalk';
const data = "This is Manoj";
qr.toString(data,{type :'terminal'},function(err,q){
    if(err) return console.error(err);
    console.log(q,ck.bgMagenta("Scan this in your device to see surprise"));
});
/*const data = "https://chatgpt.com/c/698f4ef1-98f8-83a5-b77c-46890433327a";
qr.toFile("qr.jpg",data,function(err){
    if(err) throw err;
    console.log(ck.bgMagentaBright("For more infromation scan qr code"));
});*/
