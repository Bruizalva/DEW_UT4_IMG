
// Función IIFE
(function(){
    // Lista de imágenes que se mostrarán de forma dinámica ... y que deben estar en el directorio img
    // Puedes cambiar los nombres y el número de imágenes
    let listaImagenes='["serj.jpg","daron.jpg","john.jpg","shavo.jpg","soad.jpg"]';
    let images = JSON.parse(listaImagenes);

    imgList = document.createElement("div");
    imgList.setAttribute("class","lista-imagenes");
    document.body.appendChild(imgList);
    
    images.forEach(function(image)
    {
        imgDiv = document.createElement("div");
        imgDiv.setAttribute("class","imagen");
        imgList.appendChild(imgDiv);
        img = document.createElement("img");
        img.setAttribute("src","./img/" + image);
        imgDiv.appendChild(img);
    });


})()