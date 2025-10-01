
const text = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
</body>
</html>`;
    const speed = 100; // typing speed
    const pause = 1500; // pause before deleting
    let i = 0;
    let isDeleting = false;

    function typeLoop() {
      const target = document.getElementById("typewriter");

      if (!isDeleting) {
        target.textContent = text.substring(0, i + 1);
        i++;
        if (i === text.length) {
          isDeleting = true;
          setTimeout(typeLoop, pause);
          return;
        }
      } else {
        target.textContent = text.substring(0, i - 1);
        i--;
        if (i === 0) {
          isDeleting = false;
        }
      }

      setTimeout(typeLoop, speed);
    }

    typeLoop();
