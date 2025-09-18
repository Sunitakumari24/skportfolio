const resumeLists = document.querySelectorAll('.resume-list');
const resumeBoxs = document.querySelectorAll('.resume-box');

resumeLists.forEach((list, idx) => {
  list.addEventListener('click', () => {
    // sabse pehle sabse active class hatao
    resumeLists.forEach(l => l.classList.remove('active'));
    resumeBoxs.forEach(b => b.classList.remove('active'));

    // ab jispe click kiya usme add karo
    list.classList.add('active');
    resumeBoxs[idx].classList.add('active');
  });
});
