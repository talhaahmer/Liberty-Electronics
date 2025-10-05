  document.getElementById("subscribeButton").onclick = function() {
this.style.backgroundColor = "gray";
this.innerHTML = "Subscribed";
this.style.cursor = "not-allowed";
this.disabled = true; // To prevent further clicks
};
    function data(){
     let fullname=document.form1.fname.value;
     let email=document.form1.emadd.value;
     let textarea=document.form1.txt1.value;

     let regname=/^[a-zA-Z]{3,16}$/;
     let regemail=/^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/;

     if(fullname==""){
      document.getElementById('fname').style.border="1px solid red";
      document.getElementById('fnameerror').innerHTML="Please enter empty field";
     }
     else if(!regname.test(fname)){
      document.getElementById('fname').style.border="1px solid red";
      document.getElementById('fnameerror').innerHTML="Invalid name";
     }

     if(email==""){
      document.getElementById('emadd').style.border="1px solid red";
      document.getElementById('emailerror').innerHTML="Please enter empty field";
     }
     else if(!regemail.test(email)){
      document.getElementById('emadd').style.border="1px solid red";
      document.getElementById('emailerror').innerHTML="Invalid email address";
     }
     
     
     if(textarea==""){
      document.getElementById('txt1').style.border="1px solid red";
      document.getElementById('txterror').innerHTML="Please enter empty field";
     }

    }

