// Изначальнаіе ріли
const reels = [
  [ 1, 2, 3, 4, 5, ],
  [ 1, 2, 3, 4, 5, ],
  [ 1, 1, 2, 2, 2, ],
  [ 1, 1, 2, 2, 2, ],
  [ 1, 1, 2, 2, 2, ],
]

console.log('reels: ', reels);

let width = 100;
let height = 100;

// Na click spin
addEventListener("click", spin)

// Array of images with position {x, y, img}
let images = []
for (let ryad = 0; ryad < 5; ryad++) {
  images[ryad] = []
  for (let stolb = 0; stolb < 5; stolb++
  ) {console.log("любой текст")
    // Create image with width=100 height=100
    let img = new Image(100, 100);
    img.src = `img/pes${stolb + 1}.jpg`;
    images[ryad].push({
      x: stolb * width,
      y: ryad * height,
      image: img,   
});

    // add image to the document
    document.body.append(img)
    // set image position
    let item = images[ryad][stolb];
    item.image.style.left = item.x;
    item.image.style.top = item.y;
  console.log("любой текст")}
}

console.log('images: ', images);

// Функция которая віполнаяесят каждій ФПС: 60 раз в секунду
function step() {
  console.log("любой текст")
  for (let ryad = 0; ryad < 5; ryad++) {
    for (let stolb = 0; stolb < 5; stolb++) {
      let item = images[ryad][stolb];
      // increase item y
      item.y += 1;
      // set image position
      item.image.style.left = item.x;
      item.image.style.top = item.y;
    }
  }
}

function spin(
) {
  console.log("любой текст")
  setInterval(step, 1000/60)
}
