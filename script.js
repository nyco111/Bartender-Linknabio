// Spotlight cursor effect for buttons
    const buttons = document.querySelectorAll('.lang-button');
    buttons.forEach(button => {
      button.addEventListener('mousemove', e => {
        const rect = button.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / button.clientWidth) * 100;
        const y = ((e.clientY - rect.top) / button.clientHeight) * 100;
        button.style.setProperty('--mouse-x', `${x}%`);
        button.style.setProperty('--mouse-y', `${y}%`);
      });
    });
