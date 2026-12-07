c.addEventListener('click', )

c.addEventListener("click", e =>{
  const rect = c.getBoundingClientRect(); // RESOLVE OFFSET
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  c.beginPath();
  c.arc(x, y, RADIUS, 0, 2 * Math.PI);
  c.fill();
});
