
//size button
//check for hold + vars
let isHeld = false;
btn = document.querySelector("#sidenavSize");

//detectors
btn.addEventListener("pointerdown", () => isHeld = true);
btn.addEventListener("pointerup", () => isHeld = false);
btn.addEventListener("pointerleave", () => isHeld = false);

//checking for mouse movement while held
let lastX = null;
let navSize = 160;

document.addEventListener('mousemove', (event) => {
    if (isHeld) {
        console.log(navSize);
        if (lastX !== null) {
            var sidenav = document.querySelector(".sidenav");
            if (event.clientX > lastX) {
                if (navSize <= 400) {
                    navSize += (event.clientX - lastX);
                    sidenav.style = {{width: navSize + "px"}};       
                }
            } else if (event.clientX < lastX) {
                if (navSize >= 60) {
                    navSize -= (lastX - event.clientX);
                    sidenav.style = {{width: navSize + "px"}};
                }
            }   
        }
        lastX = event.clientX;
    }
});