  function xyz(){
 var image=   sessionStorage.getItem("p_image");
 var namee=   sessionStorage.getItem("p_name");
  var price=  sessionStorage.getItem("p_price");
 var dis1=   sessionStorage.getItem("p_discription1");
 var dis2=    sessionStorage.getItem("p_discription2");
 var dis3=    sessionStorage.getItem("p_discription3");
 document.getElementById("img1").src=image;
 document.getElementById("name1").innerHTML=namee;
 document.getElementById("price1").innerHTML=price;
 document.getElementById("dis1").innerHTML=dis1;
 document.getElementById("dis2").innerHTML=dis2;

  }