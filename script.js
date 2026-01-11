<script>
  const img = document.getElementById("main-img");
  const result = document.getElementById("zoom-result");

  result.style.backgroundImage = `url('${img.src}')`;

  img.addEventListener("mousemove", function(e) {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = (x / img.width) * 100;
    const yPercent = (y / img.height) * 100;

    result.style.display = "block";
    result.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
  });

  img.addEventListener("mouseleave", function() {
    result.style.display = "none";
  });
</script>
