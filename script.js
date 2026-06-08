// Basic form validation and success message handling
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('signup-form');
  const email = document.getElementById('email');
  const errorMsg = document.getElementById('error-msg');
  const successArea = document.getElementById('success-area');
  const signupArea = document.getElementById('signup-area');
  const userEmail = document.getElementById('user-email');
  const dismiss = document.getElementById('dismiss');
  const submitBtn = document.getElementById('submit-btn');
  const card = document.querySelector('.card');

  function validateEmail(value){
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value);
  }

  submitBtn.disabled = true;

  email.addEventListener('input', function(){
    if(email.value.trim().length > 0){
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
    if(email.classList.contains('invalid')){
      errorMsg.textContent = '';
      email.classList.remove('invalid');
    }
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const val = email.value.trim();
    if(!val){
      errorMsg.textContent = 'Email address is required';
      email.classList.add('invalid');
      return;
    }
    if(!validateEmail(val)){
      errorMsg.textContent = 'Valid email required';
      email.classList.add('invalid');
      return;
    }

    // success
    errorMsg.textContent = '';
    email.classList.remove('invalid');
    userEmail.textContent = val;
    signupArea.hidden = true;
    successArea.classList.add('show');
    card.classList.add('success-visible');
  });

  dismiss.addEventListener('click', function(){
    successArea.classList.remove('show');
    signupArea.hidden = false;
    card.classList.remove('success-visible');
    form.reset();
    submitBtn.disabled = true;
    email.focus();
  });
});
