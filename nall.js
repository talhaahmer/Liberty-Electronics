function details(pimg,pprice,pname,pdis1,pdis2,pdis3){
sessionStorage.setItem("p_image",pimg);
sessionStorage.setItem("p_name",pname);
sessionStorage.setItem("p_price",pprice);
sessionStorage.setItem("p_discription1",pdis1);
sessionStorage.setItem("p_discription2",pdis2);
sessionStorage.setItem("p_discription3",pdis3);
window.location.href="producttemplate.html";

  }