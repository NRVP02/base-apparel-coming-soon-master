const form = document.querySelector('form');
const msgDeError = document.querySelector('.text-error');
const iconError = document.querySelector('.icon-error');


form.addEventListener('submit',(evento)=>{
    evento.preventDefault();

    const emailInput = evento.target[0];
    const valorDeEmail = emailInput.value;

    const emailExpRegular = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
   

    if ( !emailExpRegular.test(valorDeEmail)){
        emailInput.style.border = '1px solid red';
        msgDeError.classList.remove('invicible');
        iconError.classList.remove('invicible');
    }
    else{
       emailInput.style.border = null; 
       msgDeError.classList.add('invicible');
       iconError.classList.add('invicible');
    }
});
