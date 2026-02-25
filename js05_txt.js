"use strict";
/*    JavaScript 7th Edition
      Chapter 5
      Chapter Case


      Application to generate a slide show
      Author: jamey
      Date:2/23/2026  


      Filename: js05.js
*/
window.addEventListener("load", createLightbox)
window.addEventListener("load", setupGallery);
function createLightbox() {
   let Lightbox = document.getElementById("lightbox")


   let lbTitle = document.createElement("h1")
   let lbCounter = document.createElement("div")
   let lbPrev = document.createElement("div")
   let lbNext = document.createElement("div")
   let lbPlay = document.createElement("div")
   let lbImages = document.createElement("div")


   Lightbox.appendChild(lbTitle)
   lbTitle.id = "lbTitle"
   Lightbox.appendChild(lbCounter)
   lbCounter.id = "lbCounter"
   let currentImg = 1;
   lbCounter.textContent = currentImg + " / " + imgCount;
   Lightbox.appendChild(lbPrev)
   lbPrev.id = "lbPrev"
   lbPrev.innerHTML = "&#9664;"
   lbPrev.onclick = showPrev
   Lightbox.appendChild(lbNext)
   lbNext.id = "lbNext"
   lbNext.onclick = showNext
   lbNext.innerHTML = "&#9654;"
   Lightbox.appendChild(lbPlay)
   lbPlay.id = "lbPlay"
   lbPlay.innerHTML = "&#9199;"
   let timeID;
   lbPlay.onclick = function() {
      if (timeID){
         window.clearInterval(timeID);
         timeID = undefined;
      } else {
      showNext();
      timeID = window.setInterval(showNext, 1500)
      }
   }
   Lightbox.appendChild(lbImages)
   lbImages.id = "lbImages"


   for (let i = 0; i < imgCount; i++) {
      let image = document.createElement("img")
      image.src = imgFiles[i]
      image.alt = imgCaptions[i]
      image.onclick =createOverlay
      lbImages.appendChild(image)
   }
   function showNext() {
      lbImages.appendChild(lbImages.firstElementChild)
      currentImg = (currentImg < imgCount) ? currentImg + 1 : 1;
      // (currentImg < imgCount) ? currentImg++ : currentImg = 1;
      lbCounter.textContent = currentImg + " / " + imgCount
   }
   function showPrev() {
      lbImages.insertBefore(lbImages.lastElementChild, lbImages.firstElementChild)
      currentImg = (currentImg > 1) ? currentImg - 1 : imgCount;
      // (currentImg > 1) ? currentImg-- : currentImg = imgCount;
      lbCounter.textContent = currentImg + " / " + imgCount
   }
   function createOverlay() {
      let overlay = document.createElement("div")
      overlay.id = "lbOverlay"
      let figureBox = document.createElement("figure")
      overlay.appendChild(figureBox)
      let overlayImage = this.cloneNode("true")
      figureBox.appendChild(overlayImage)
      let overlayCaption = document.createElement("figcaption")
      overlayCaption.textContent = this.alt
      figureBox.appendChild(overlayCaption)
      let closeBox = document.createElement("div")
      closeBox.id = "lbOverlayClose"
      closeBox.innerHTML = "&times"
      closeBox.onclick = function() {
         document.body.removeChild(overlay)
      }
      overlay.appendChild(closeBox)
      document.body.appendChild(overlay)
   }
}

