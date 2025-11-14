     let count = 0;
     let head = document.querySelector('h1');
        let inc = document.querySelector('#inc');
        let dec = document.querySelector('#dec');
        function greenred(){
             if(count > 0){
            head.style.color = 'green';

        } else {
            head.style.color = 'red';
        }
        };
// increse no. by inc button
        inc.addEventListener('click' , function(){

            count++;
            greenred();
            head.innerHTML = count;

       
           
        });
// Decrease no. by dec button

        dec.addEventListener('click' , function(){

            count--;
             greenred();
            head.innerHTML = count;
        

        });

