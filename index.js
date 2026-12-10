const process = document.querySelector('.process');

const process_observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { 
        entry.target.classList.toggle('process-step-animate', entry.isIntersecting);
        if (entry.isIntersecting)  {
            process_observer.unobserve(entry.target)
        }
        }
    )
    }, {
        threshold: 0.3
    }
);

process_observer.observe(process);

// process_steps.forEach((process_step) => {
//     process_observer.observe(process_step);
// })