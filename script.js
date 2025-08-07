const footer = document.getElementById('footer');

window.addEventListener('scroll', () => {
  const windowBottom = window.scrollY + window.innerHeight; 
  const footerTop = footer.offsetTop; 
  const footerHeight = footer.offsetHeight;

  if (windowBottom >= footerTop) {
    const visiblePart = windowBottom - footerTop;
    const progress = Math.min(visiblePart / footerHeight, 1);

    const r = Math.round(98 - (98 - 40) * progress);
    const g = Math.round(185 - (185 - 132) * progress);
    const b = Math.round(175 - (175 - 121) * progress);

    footer.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
//98 185 175
    const scale = 1 + 0.3 * progress;
    footer.style.transform = `scale(${scale})`;
  } else {
    footer.style.backgroundColor = 'rgb(98, 185, 175)';
    footer.style.transform = 'scale(1)';
  }
});
