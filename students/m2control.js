window.addEventListener('scroll', function(){
    let y = window.scrollY;
    var toop = document.querySelector('.top');
  if (y >= 800){
    toop.style.display = 'flex';
  }else{
    toop.style.display = 'none';
  }
  })
  
  var buttontop = document.getElementById('top');
  buttontop.addEventListener('click', function(){
    window.scrollTo({
      top:'0',
      left:'0',
       behavior:'smooth'});
  })
  
  var loogo = document.getElementById('mainlogo');
      loogo.addEventListener('click', function() {
        window.location.href = '../index.html';
      });
  
  let menu = document.getElementById('menu');
  
    window.addEventListener('scroll', function(){
      if(this.innerWidth<= 700){
        if(this.scrollY >= 40){
          if(this.scrollY<= 7042){
            menu.style.position = 'fixed';
            menu.style.width = '100%';
            menu.style.top = '0px';
            menu.style.transform = 'translate(0%,-16px)';
            menu.style.borderBottom = 'solid 3px #f4bb33';
            menu.style.zIndex = '10';
            }
            else{
              menu.style.transform= '';
              menu.style.position = '';
              menu.style.width = 'auto';
              menu.style.borderBottom = 'solid 2px darkblue';
            }
        }
        else{
          menu.style.transform= '';
          menu.style.position = '';
          menu.style.width = 'auto';
          menu.style.borderBottom = 'solid 2px darkblue';
        }
      }
      else{
        menu.style.transform= '';
          menu.style.position = '';
          menu.style.width = 'auto';
          menu.style.borderBottom = 'solid 2px darkblue';
      }})
  
      let betta = document.getElementById('beta');
    if(sessionStorage.getItem('beta')=='done'){
      betta.style.display = 'none';
    }
    let betabutton = document.getElementById('buttonbeta');
    betabutton.addEventListener('click', function(){
      let beta = document.getElementById('beta');
      beta.style.display = 'none';
      sessionStorage.setItem('beta', 'done');
    })
  
  
      let s1 = document.getElementById('s1');
      let s1select = document.getElementById('s1choose');
      let s2select = document.getElementById('s2choose');
      let s2 = document.getElementById('s2');
      
      s1.style.display = 'none';
      s1select.addEventListener('click',function(){
        if((s1.style.display) === 'none'){
          s1.style.display = '';
          invalid.style.display = '';
          if(s2.style.display != 'none'){
            s2.style.display = 'none';
          }
        }
        else{
          s1.style.display = 'none';
          invalid.style.display = 'none'
        }
      })
  
      s2select.addEventListener('click', function(){
        if(s2.style.display === 'none'){
          s2.style.display = 'block';
          invalid.style.display = '';
          if(s1.style.display != 'none'){
            s1.style.display = 'none';
          }
        }
        else{
          s2.style.display = 'none';
          invalid.style.opacity = '0';
        }
      })
  
  
  
  
  // ATTACHING LINKS TO THE MENU LIST ITEMS
  var Home = document.getElementById('home');
  var News = document.getElementById('news');
  var Students = document.getElementById('students');
  var Contact = document.getElementById('contact');
  var About = document.getElementById('about');
  
  Home.addEventListener('click', function(){
    window.location.href = '../index.html';
  })
  
  Students.addEventListener('click', function(){
    window.location.href = 'students.html';
  })
  
  News.addEventListener('click', function(){
    window.location.href = '../error.html';
  })
  
  Contact.addEventListener('click', function(){
    window.location.href = '../contact/contact.html';
  })
  
  About.addEventListener('click', function(){
    window.location.href = '../about/about.html';
  })
  
  
  let searchbar = document.getElementById('searchnew');
  if(window.innerWidth>= 700 && window.innerWidth<= 1000){
    let srchbtn = document.getElementById('sbtn');
    srchbtn.addEventListener('click', function(){
      if(searchbar.style.display === 'flex'){
        searchbar.style.display ='none';
        searchbar.style.animation = 'disappear 1s forwards';
      }else{
        searchbar.style.display ='flex';
        searchbar.style.animation = 'appear 1s forwards';
      }
    })
  }
  
  
  
  // GRADE CALCULATOR FOR S1
  
  var ls2control = document.getElementById('ls2c');
  var ls2exam = document.getElementById('ls2e');
  var ls2avg = document.getElementById('ls2avg');
  var ls2coeff = document.getElementById('ls2coeff');
  var emcontrol = document.getElementById('emc');
  var emexam = document.getElementById('eme');
  var emavg = document.getElementById('emavg');
  var emcoeff = document.getElementById('emcoeff');
  var robcontrol = document.getElementById('robc');
  var robexam = document.getElementById('robe');
  var robavg = document.getElementById('robavg');
  var robcoeff = document.getElementById('robcoeff');
  var cacontrol = document.getElementById('cac');
  var caexam = document.getElementById('cae');
  var caavg = document.getElementById('caavg');
  var cacoeff = document.getElementById('cacoeff');
  var netlabcontrol = document.getElementById('netlab');
  var netlabavg = document.getElementById('netlabavg');
  var netlabcoeff = document.getElementById('netlabcoeff');
  var pecontrol = document.getElementById('pec');
  var peexam = document.getElementById('pee');
  var peavg = document.getElementById('peavg');
  var pecoeff = document.getElementById('pecoeff');
  var startupexam = document.getElementById('startups');
  var startupavg = document.getElementById('startupsavg');
  var startupcoeff = document.getElementById('startupscoeff');
  var pelab = document.getElementById('pelab');
  var pelabavg = document.getElementById('pelabavg');
  var pelabcoeff = document.getElementById('pelabcoeff');
  var commexam = document.getElementById('com');
  var commavg = document.getElementById('comavg');
  var commcoeff = document.getElementById('comcoeff');
  var roblabcontrol = document.getElementById('roblab');
  var roblabavg = document.getElementById('roblabavg');
  var roblabcoeff = document.getElementById('roblabcoeff');
  var s1average = document.getElementById('s1avg');
  
  if (isNaN(Number(s1average.innerText)) || s1average.innerText ==''){
  s1average.innerHTML = '0.00';
  }
  
  
  let invalid = document.getElementById('invalid');
  
  
  let s1coeffs = parseInt(Number(ls2coeff.innerText) + Number(emcoeff.innerText) + Number(robcoeff.innerText) + Number(cacoeff.innerText) + Number(pecoeff.innerText) + Number(pelabcoeff.innerText) + Number(roblabcoeff.innerText) + Number(netlabcoeff.innerText) + Number(startupcoeff.innerText) + Number(commcoeff.innerText));
  let s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText) +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText) );
  ls2control.addEventListener('input', function(){
  
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  if(Number(ls2control.value) < 0 || Number(ls2control.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
  s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  ls2exam.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  
  if(Number(ls2exam.value) < 0 || Number(ls2exam.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
  s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
   s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })

  robcontrol.addEventListener('input', function(){
    robavg.innerHTML = Number(calcAvg(robcontrol.value,robexam.value));

    s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));

    if(Number(robcontrol.value) < 0 || Number(robcontrol.value)>20){
      invalid.style.opacity = '1';
    }
    else{
      invalid.style.opacity = '0';
    }

    if(Number(avg(s1sum,s1coeffs))<10){
      s1average.style.color = 'red';
    }
    if(Number(avg(s1sum,s1coeffs))>=10){
      s1average.style.color = 'green';
    }
    if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
      s1average.style.color = 'black';
    }

    s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  })

  robexam.addEventListener('input', function(){
    robavg.innerHTML = Number(calcAvg(robcontrol.value,robexam.value));

    s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));

    if(Number(robexam.value) < 0 || Number(robexam.value)>20){
      invalid.style.opacity = '1';
    }
    else{
      invalid.style.opacity = '0';
    }

    if(Number(avg(s1sum,s1coeffs))<10){
      s1average.style.color = 'red';
    }
    if(Number(avg(s1sum,s1coeffs))>=10){
      s1average.style.color = 'green';
    }
    if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
      s1average.style.color = 'black';
    }

    s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  })
  
  emcontrol.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(emcontrol.value) < 0 || Number(emcontrol.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
   
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  
  })
  
  emexam.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(emexam.value) < 0 || Number(emexam.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  cacontrol.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(cacontrol.value) < 0 || Number(cacontrol.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  caexam.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(caexam.value) < 0 || Number(caexam.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  pecontrol.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(pecontrol.value) < 0 || Number(pecontrol.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  peexam.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(peexam.value) < 0 || Number(peexam.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  
  commexam.addEventListener('input', function(){
    commavg.innerHTML = Number(commexam.value);

    s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));

    if(Number(commexam.value) < 0 || Number(commexam.value)>20){
      invalid.style.opacity = '1';
    }
    else{
      invalid.style.opacity = '0';
    }

    if(Number(avg(s1sum,s1coeffs))<10){
      s1average.style.color = 'red';
    }
    if(Number(avg(s1sum,s1coeffs))>=10){
      s1average.style.color = 'green';
    }
    if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
      s1average.style.color = 'black';
    }

    s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  })
  
  startupexam.addEventListener('input', function(){
    startupavg.innerHTML = Number(startupexam.value);

    s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));

    
    if(Number(avg(s1sum,s1coeffs))<10){
      s1average.style.color = 'red';
    }
    if(Number(avg(s1sum,s1coeffs))>=10){
      s1average.style.color = 'green';
    }
    if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
      s1average.style.color = 'black';
    }

    if(Number(startupexam.value) < 0 || Number(startupexam.value)>20){
      invalid.style.opacity = '1';
    }
    else{
      invalid.style.opacity = '0';
    }

    s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  })

  pelab.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(pelab.value) < 0 || Number(pelab.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  roblabcontrol.addEventListener('input', function(){
  ls2avg.innerHTML = Number(calcAvg(ls2control.value,ls2exam.value));
  emavg.innerHTML = Number(calcAvg(emcontrol.value,emexam.value));
  caavg.innerHTML = Number(calcAvg(cacontrol.value,caexam.value));
  peavg.innerHTML = Number(calcAvg(pecontrol.value,peexam.value));
  
  
  roblabavg.innerHTML = Number(roblabcontrol.value);
  pelabavg.innerHTML = Number(pelab.value);
  
  
  if(Number(roblabcontrol.value) < 0 || Number(roblabcontrol.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }
  
s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));
  
  
  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }
  
  s1average.innerHTML = Number(avg(s1sum,s1coeffs));
  
  })
  
  netlab.addEventListener('input', function(){
  netlabavg.innerHTML = Number(netlab.value);
  s1sum = Number(Number(ls2avg.innerText * ls2coeff.innerText) + Number(emavg.innerText * emcoeff.innerText) + Number(caavg.innerText * cacoeff.innerText) + Number(peavg.innerText * pecoeff.innerText)  +  Number(pelabavg.innerText * pelabcoeff.innerText) + Number(robavg.innerText * robcoeff.innerText) + Number(roblabavg.innerText * roblabcoeff.innerText) + Number(netlabavg.innerText * netlabcoeff.innerText) + Number(startupavg.innerText * startupcoeff.innerText) + Number(commavg.innerText * commcoeff.innerText));

  if(Number(netlab.value) < 0 || Number(netlab.value)>20){
    invalid.style.opacity = '1';
  }
  else{
    invalid.style.opacity = '0';
  }

  if(Number(avg(s1sum,s1coeffs))<10){
    s1average.style.color = 'red';
  }
  if(Number(avg(s1sum,s1coeffs))>=10){
    s1average.style.color = 'green';
  }
  if(Number(avg(s1sum,s1coeffs))>20 || Number(avg(s1sum,s1coeffs))<=0){
    s1average.style.color = 'black';
  }

  s1average.innerHTML = Number(avg(s1sum,s1coeffs));

  })
  
  
  // S2 Grade Calculator

  var finalproject = document.getElementById('finalproject');
  var finalprojectavg = document.getElementById('finalprojectavg');
  var finalprojectcoeff = document.getElementById('finalprojectcoeff');
  var s2average = document.getElementById('s2avg');

  finalproject.addEventListener('input', function(){
    finalprojectavg.innerHTML = Number(finalproject.value);

    if(Number(finalproject.value) < 0 || Number(finalproject.value)>20){
      invalid.style.opacity = '1';
    }
    else{
      invalid.style.opacity = '0';
    }
    s2average.innerHTML = Number(finalprojectavg.innerText);
  })
  
  
  
  // functions
  
  function calcAvg(control,exam){
    result = parseFloat(control*0.4 + exam*0.6);
    return result.toFixed(2);
  }
  function avg(a,b){
    average = a/b;
    return Number(average.toFixed(2));
  }